"use client";

import { Minus, Plus } from "lucide-react";
import { useRef, type RefObject } from "react";
import { LiveJoin, useLiveActivity } from "@/components/live/LiveHost";
import { useSession } from "@/components/presenter/SessionContext";
import { useDeckStore } from "@/components/presenter/useDeckStore";
import type { LiveResults } from "@/lib/live";

type PollProps = {
  /** Storage id, unique in the course (also the phone activity id) */
  id: string;
  options: string[];
  /** Id of an earlier poll with the same options, shown as "début" markers */
  compareTo?: string;
  /** Question shown on the phones (phone mode) */
  prompt?: string;
};

type Counts = Record<string, number>;
const EMPTY: Counts = {};

/** Show-of-hands counts (by option label) plus phone votes (by option index). */
function combine(options: string[], local: Counts, live: LiveResults | null) {
  const counts: Counts = {};
  options.forEach((option, index) => {
    counts[option] = (local[option] ?? 0) + (live?.choices[String(index)] ?? 0);
  });
  return counts;
}

function percentages(options: string[], counts: Counts) {
  const total = options.reduce((sum, option) => sum + (counts[option] ?? 0), 0);
  return {
    total,
    share: (option: string) => (total ? Math.round(((counts[option] ?? 0) / total) * 100) : 0),
  };
}

/** Read-only counts of a poll (hands + phones), e.g. to pick the leader (ADR-021). */
export function usePollResults(ref: RefObject<HTMLElement | null>, id: string, options: string[]) {
  const { deckId } = useSession();
  const [local] = useDeckStore<Counts>(deckId, `poll:${id}`, EMPTY);
  const { enabled, results } = useLiveActivity(ref, { id, kind: "poll", options }, { open: false });
  const counts = combine(options, local, enabled ? results : null);
  const total = options.reduce((sum, option) => sum + (counts[option] ?? 0), 0);
  const top = Math.max(0, ...options.map((option) => counts[option] ?? 0));
  const leaders = top > 0 ? options.filter((option) => (counts[option] ?? 0) === top) : [];
  return { counts, total, leaders };
}

/**
 * Barometer. Room mode: the trainer enters the show of hands with + / −.
 * Phone mode: a QR code next to the bars, votes arrive live (hands can still be added).
 */
export function Poll({ id, options, compareTo, prompt }: PollProps) {
  const { deckId } = useSession();
  const ref = useRef<HTMLDivElement>(null);
  const [local, setCounts] = useDeckStore<Counts>(deckId, `poll:${id}`, EMPTY);
  const [previousLocal] = useDeckStore<Counts>(deckId, `poll:${compareTo ?? id}`, EMPTY);
  const { enabled, results } = useLiveActivity(ref, { id, kind: "poll", options, prompt });
  const previousLive = useLiveActivity(ref, { id: compareTo ?? id, kind: "poll", options }, { open: false });

  const counts = combine(options, local, enabled ? results : null);
  const previous = combine(options, previousLocal, enabled && compareTo ? previousLive.results : null);
  const now = percentages(options, counts);
  const before = percentages(options, previous);

  const change = (option: string, delta: number) =>
    setCounts((value) => ({ ...value, [option]: Math.max(0, (value[option] ?? 0) + delta) }));

  const bars = (
    <div className="poll">
      {options.map((option) => (
        <div key={option} className="poll-row">
          <span className="poll-label">{option}</span>
          <div className="poll-track">
            <span className="poll-bar" style={{ width: `${now.share(option)}%` }} />
            {compareTo && before.total > 0 && (
              <span className="poll-before" style={{ left: `${before.share(option)}%` }}>
                <span className="poll-before-label">début : {before.share(option)} %</span>
              </span>
            )}
          </div>
          <span className="poll-value">
            {now.share(option)} %<span className="poll-count"> ({counts[option] ?? 0})</span>
          </span>
          <span className="poll-controls">
            <button type="button" aria-label={`Retirer une voix à ${option}`} onClick={() => change(option, -1)}>
              <Minus size={14} aria-hidden="true" />
            </button>
            <button type="button" aria-label={`Ajouter une voix à ${option}`} onClick={() => change(option, 1)}>
              <Plus size={14} aria-hidden="true" />
            </button>
          </span>
        </div>
      ))}
      {!enabled && (
        <p className="s-small">
          {now.total === 0 ? "Comptez les mains levées et saisissez les voix avec + / −." : `${now.total} réponses`}
        </p>
      )}
    </div>
  );

  if (!enabled) return <div ref={ref}>{bars}</div>;

  return (
    <div ref={ref} className="live-poll" data-live-open="">
      <LiveJoin answered={results.answered} players={results.players} />
      {bars}
    </div>
  );
}
