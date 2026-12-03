"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { SignalDot } from "@/components/brand";
import { useSession } from "@/components/presenter/SessionContext";
import { useDeckStore } from "@/components/presenter/useDeckStore";
import {
  EMPTY_RESULTS,
  createLiveSession,
  deleteLiveSession,
  fetchLeaderboard,
  fetchResults,
  isLiveConfigured,
  joinUrl,
  openActivity,
  revealActivity,
  type ActivitySpec,
  type LiveResults,
  type LiveSession,
} from "@/lib/live";
import { qrPath } from "@/lib/qr";

/* ------------------------------------------------------------------------- */
/* Context                                                                    */
/* ------------------------------------------------------------------------- */

type LiveHostValue = {
  /** Phone mode requested for this session and Supabase configured */
  on: boolean;
  session: LiveSession | null;
  error: string | null;
  renew: () => Promise<void>;
};

const LiveContext = createContext<LiveHostValue>({ on: false, session: null, error: null, renew: async () => {} });

export function useLiveHost() {
  return useContext(LiveContext);
}

/**
 * Owns the live session of a deck (code + trainer secret), shared by the audience
 * and presenter windows through the deck store. Only the projected window creates it.
 */
export function LiveHostProvider({
  deckId,
  requested,
  view,
  children,
}: {
  deckId: string;
  requested: boolean;
  view: "audience" | "presenter";
  children: ReactNode;
}) {
  const on = requested && isLiveConfigured();
  const [session, setSession] = useDeckStore<LiveSession | null>(deckId, "live", null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!on || session || view !== "audience") return;
    let cancelled = false;
    createLiveSession(deckId)
      .then((created) => {
        if (!cancelled) setSession(created);
      })
      .catch((reason: Error) => setError(reason.message));
    return () => {
      cancelled = true;
    };
  }, [on, session, view, setSession, deckId]);

  const renew = useCallback(async () => {
    if (session) await deleteLiveSession(session).catch(() => {});
    setSession(null);
  }, [session, setSession]);

  return <LiveContext.Provider value={{ on, session, error, renew }}>{children}</LiveContext.Provider>;
}

/* ------------------------------------------------------------------------- */
/* Slide awareness                                                            */
/* ------------------------------------------------------------------------- */

function subscribeAttribute(element: Element | null | undefined, attribute: string, onChange: () => void) {
  if (!element) return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(element, { attributes: true, attributeFilter: [attribute] });
  return () => observer.disconnect();
}

/** True while the slide containing `ref` is the one on screen. */
export function useSlideActive(ref: RefObject<HTMLElement | null>) {
  const subscribe = useCallback(
    (onChange: () => void) => subscribeAttribute(ref.current?.closest("[data-slide]"), "data-state", onChange),
    [ref],
  );
  return useSyncExternalStore(
    subscribe,
    () => ref.current?.closest("[data-slide]")?.getAttribute("data-state") === "active",
    () => false,
  );
}

/** True once the element matched by `selector` (inside `ref`) has been revealed by a step. */
export function useStepShown(ref: RefObject<HTMLElement | null>, selector: string) {
  const subscribe = useCallback(
    (onChange: () => void) => subscribeAttribute(ref.current?.querySelector(selector), "data-shown", onChange),
    [ref, selector],
  );
  return useSyncExternalStore(
    subscribe,
    () => Boolean(ref.current?.querySelector(selector)?.hasAttribute("data-shown")),
    () => false,
  );
}

/* ------------------------------------------------------------------------- */
/* Activities                                                                 */
/* ------------------------------------------------------------------------- */

const POLL_MS = 1500;

/**
 * Opens a phone activity when its slide is on screen (projected window only) and
 * polls its results while visible. `open: false` only reads results (e.g. the
 * word cloud shown on the slide after the question).
 */
export function useLiveActivity(
  ref: RefObject<HTMLElement | null>,
  spec: ActivitySpec,
  { open = true, revealed = false }: { open?: boolean; revealed?: boolean } = {},
) {
  const { on, session } = useLiveHost();
  const { view } = useSession();
  const active = useSlideActive(ref);
  const [results, setResults] = useState<LiveResults>(EMPTY_RESULTS);
  const enabled = on && session !== null;
  const specKey = JSON.stringify(spec);

  useEffect(() => {
    if (!enabled || !active || !open || view !== "audience" || !session) return;
    openActivity(session, JSON.parse(specKey) as ActivitySpec).catch(() => {});
  }, [enabled, active, open, view, session, specKey]);

  useEffect(() => {
    if (!enabled || !active || !revealed || view !== "audience" || !session) return;
    revealActivity(session, spec.id).catch(() => {});
  }, [enabled, active, revealed, view, session, spec.id]);

  useEffect(() => {
    if (!enabled || !active || !session) return;
    let cancelled = false;
    const load = () =>
      fetchResults(session, spec.id)
        .then((value) => {
          if (!cancelled) setResults(value);
        })
        .catch(() => {});
    load();
    const timer = window.setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [enabled, active, session, spec.id]);

  return { enabled, results };
}

/* ------------------------------------------------------------------------- */
/* Display                                                                    */
/* ------------------------------------------------------------------------- */

/** Content shown only in phone mode (`off`: only in room mode). */
export function Live({ off = false, children }: { off?: boolean; children: ReactNode }) {
  const { on } = useLiveHost();
  return on !== off ? <>{children}</> : null;
}

/** QR code + short code to join, with the number of answers. */
export function LiveJoin({ answered, players, size = "md" }: { answered?: number; players?: number; size?: "md" | "lg" }) {
  const { session, error } = useLiveHost();
  if (error) return <p className="s-small live-error">Mode téléphone indisponible : {error}</p>;
  if (!session) return <p className="s-small">Connexion au mode téléphone…</p>;

  const url = joinUrl(session.code);
  const { path, size: qrSize } = qrPath(url);
  return (
    <figure className="live-join" data-size={size}>
      <div className="qr" data-theme="light">
        <svg viewBox={`-2 -2 ${qrSize + 4} ${qrSize + 4}`} role="img" aria-label={`QR code pour répondre : ${url}`}>
          <path d={path} style={{ fill: "var(--text)" }} />
        </svg>
      </div>
      <figcaption>
        <span className="live-join-url">{url.replace(/^https?:\/\/|\?code=.*$/g, "")}</span>
        <span className="live-join-code">{session.code}</span>
        {answered !== undefined && (
          <span className="live-join-count">
            <SignalDot size="sm" /> {answered} {answered > 1 ? "réponses" : "réponse"}
            {players !== undefined && players > 0 ? ` · ${players} connectés` : ""}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/** Quiz leaderboard: top 3 on a podium, then the rest (phone mode only). */
export function Leaderboard() {
  const { on, session } = useLiveHost();
  const [rows, setRows] = useState<{ name: string; score: number }[]>([]);

  useEffect(() => {
    if (!on || !session) return;
    let cancelled = false;
    const load = () =>
      fetchLeaderboard(session)
        .then((value) => {
          if (!cancelled) setRows(value);
        })
        .catch(() => {});
    load();
    const timer = window.setInterval(load, 3000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [on, session]);

  if (!on) return null;
  if (rows.length === 0) return <p className="s-lead">Le classement apparaîtra ici.</p>;

  // Revealed third, second, then first (document order); CSS places them 2-1-3.
  const podium = [3, 2, 1].map((place) => ({ place, row: rows[place - 1] }));
  return (
    <div className="leaderboard">
      <ol className="podium" aria-label="Podium">
        {podium.map(({ place, row }) =>
          row ? (
            <li key={row.name} className="podium-step" data-place={place} data-step="">
              <span className="podium-name">{row.name}</span>
              <span className="podium-score">{row.score} pts</span>
              <span className="podium-block">{place}</span>
            </li>
          ) : (
            <li key={`empty-${place}`} className="podium-step" data-place={place} aria-hidden="true" />
          ),
        )}
      </ol>
      {rows.length > 3 && (
        <ol className="leaderboard-rest" start={4}>
          {rows.slice(3, 8).map((row) => (
            <li key={row.name}>
              <span>{row.name}</span>
              <span>{row.score} pts</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
