"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Phone mode (« comme Kahoot », ADR-016): participants scan a QR code and answer
 * from their phone. Everything goes through SQL functions (supabase/live-schema.sql)
 * that check secrets and score answers server side; the browser only holds the
 * public key. Disabled (room mode only) when the environment is not configured.
 */

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

export function isLiveConfigured() {
  return Boolean(URL && KEY);
}

export function getLiveClient() {
  if (!URL || !KEY) return null;
  client ??= createClient(URL, KEY, { auth: { persistSession: false } });
  return client;
}

function requireClient() {
  const supabase = getLiveClient();
  if (!supabase) throw new Error("Mode téléphone non configuré");
  return supabase;
}

async function rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await requireClient().rpc(name, args);
  if (error) throw new Error(error.message);
  return data as T;
}

/** Public base URL used in QR codes (phones cannot open "localhost"). */
export function siteOrigin() {
  return (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/$/, "");
}

export function joinUrl(code: string) {
  return `${siteOrigin()}/jouer?code=${code}`;
}

// ---------- trainer ----------

export type LiveSession = { id: string; code: string; secret: string };
export type ActivityKind = "words" | "poll" | "quiz";

export type ActivitySpec = {
  id: string;
  kind: ActivityKind;
  options?: string[];
  prompt?: string;
  /** Quiz only: index of the right answer, kept server side */
  correct?: number;
  /** Quiz only: seconds to answer */
  duration?: number;
};

export type LiveResults = {
  players: number;
  answered: number;
  choices: Record<string, number>;
  words: { text: string; count: number }[];
};

export const EMPTY_RESULTS: LiveResults = { players: 0, answered: 0, choices: {}, words: [] };

/** `deck` identifies the presentation (e.g. "ia-generative-v2"): sessions of different decks never mix. */
export async function createLiveSession(deck = "default"): Promise<LiveSession> {
  const rows = await rpc<{ session_id: string; code: string; host_secret: string }[]>("live_create_session", {
    p_deck: deck,
  });
  const row = rows[0];
  if (!row) throw new Error("Création de la séance impossible");
  return { id: row.session_id, code: row.code, secret: row.host_secret };
}

export function openActivity(session: LiveSession, activity: ActivitySpec) {
  return rpc<void>("live_host_open", {
    p_session: session.id,
    p_secret: session.secret,
    p_activity: activity.id,
    p_kind: activity.kind,
    p_options: activity.options ?? [],
    p_prompt: activity.prompt ?? null,
    p_correct: activity.correct ?? null,
    p_duration: activity.duration ?? 20,
  });
}

export function revealActivity(session: LiveSession, activityId: string) {
  return rpc<void>("live_host_reveal", { p_session: session.id, p_secret: session.secret, p_activity: activityId });
}

export function idleSession(session: LiveSession) {
  return rpc<void>("live_host_idle", { p_session: session.id, p_secret: session.secret });
}

export function fetchResults(session: LiveSession, activityId: string) {
  return rpc<LiveResults>("live_host_results", {
    p_session: session.id,
    p_secret: session.secret,
    p_activity: activityId,
  });
}

export function fetchLeaderboard(session: LiveSession) {
  return rpc<{ name: string; score: number }[]>("live_host_leaderboard", {
    p_session: session.id,
    p_secret: session.secret,
  });
}

export function deleteLiveSession(session: LiveSession) {
  return rpc<void>("live_host_delete", { p_session: session.id, p_secret: session.secret });
}

// ---------- participant ----------

export type LivePlayer = { id: string; secret: string; sessionId: string; name: string; code: string };

export type SessionState = {
  id: string;
  code: string;
  activity_id: string | null;
  activity_kind: ActivityKind | null;
  options: string[];
  prompt: string | null;
  started_at: string | null;
  duration: number;
  accepting: boolean;
  revealed: boolean;
};

export async function joinSession(code: string, name: string): Promise<LivePlayer> {
  const rows = await rpc<{ player_id: string; player_secret: string; session_id: string }[]>("live_join", {
    p_code: code,
    p_name: name,
  });
  const row = rows[0];
  if (!row) throw new Error("Impossible de rejoindre");
  return { id: row.player_id, secret: row.player_secret, sessionId: row.session_id, name, code };
}

export async function fetchSessionState(sessionId: string): Promise<SessionState | null> {
  const { data, error } = await requireClient()
    .from("live_sessions")
    .select("id, code, activity_id, activity_kind, options, prompt, started_at, duration, accepting, revealed")
    .eq("id", sessionId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as SessionState | null;
}

export function sendAnswer(player: LivePlayer, activityId: string, answer: { value?: string; choice?: number }) {
  return rpc<{ accepted: boolean; reason?: string }>("live_answer", {
    p_player: player.id,
    p_secret: player.secret,
    p_activity: activityId,
    p_value: answer.value ?? null,
    p_choice: answer.choice ?? null,
  });
}

export type MyResult =
  | { ready: false }
  | { ready: true; answered: boolean; correct: boolean; points: number; score: number; rank: number; total: number; right: number };

export function fetchMyResult(player: LivePlayer) {
  return rpc<MyResult>("live_my_result", { p_player: player.id, p_secret: player.secret });
}

export async function serverClockOffset() {
  const before = Date.now();
  const now = await rpc<string>("live_server_now", {});
  const after = Date.now();
  return new Date(now).getTime() - (before + after) / 2;
}
