import { del, list, put } from "@vercel/blob";
import { NextResponse } from "next/server";

/**
 * Shared review comments (ADR-017). One JSON blob per comment in Vercel Blob
 * (`feedback/<timestamp>-<id>.json`): no database, no write conflicts.
 * Protected by a shared passcode (FEEDBACK_KEY) sent in `x-feedback-key`.
 * Disabled (404) when the passcode or the Blob token is not configured, except
 * in development where the overlay falls back to localStorage.
 */

const PREFIX = "feedback/";
const MAX_TEXT = 4000;

function configured() {
  return Boolean(process.env.FEEDBACK_KEY && process.env.BLOB_READ_WRITE_TOKEN);
}

function authorized(request: Request) {
  return request.headers.get("x-feedback-key") === process.env.FEEDBACK_KEY;
}

function guard(request: Request): NextResponse | null {
  if (!configured()) return new NextResponse(null, { status: 404 });
  if (!authorized(request))
    return NextResponse.json(
      { error: "Code d'accès invalide" },
      { status: 401 },
    );
  return null;
}

export async function GET(request: Request) {
  const denied = guard(request);
  if (denied) return denied;
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  const items = await Promise.all(
    blobs.map(async (blob) => {
      try {
        const response = await fetch(blob.url, { cache: "no-store" });
        return response.ok ? await response.json() : null;
      } catch {
        return null;
      }
    }),
  );
  const valid = items.filter((item) => item && typeof item.id === "string");
  valid.sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
  return NextResponse.json(valid, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const denied = guard(request);
  if (denied) return denied;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }
  const id =
    typeof body.id === "string" && /^[\w-]{8,64}$/.test(body.id)
      ? body.id
      : null;
  const text =
    typeof body.text === "string" ? body.text.trim().slice(0, MAX_TEXT) : "";
  if (!id || !text)
    return NextResponse.json(
      { error: "Commentaire invalide" },
      { status: 400 },
    );
  const createdAt =
    typeof body.createdAt === "number" ? body.createdAt : Date.now();
  const item = { ...body, id, text, createdAt };
  await put(`${PREFIX}${createdAt}-${id}.json`, JSON.stringify(item), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: true,
  });
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(request: Request) {
  const denied = guard(request);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get("id");
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  const targets = id
    ? blobs.filter((blob) => blob.pathname.includes(`-${id}`))
    : blobs;
  if (targets.length) await del(targets.map((blob) => blob.url));
  return NextResponse.json({ deleted: targets.length });
}
