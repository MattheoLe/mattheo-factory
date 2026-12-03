"use client";

import { X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { LiveJoin, useLiveActivity } from "@/components/live/LiveHost";
import { useSession } from "@/components/presenter/SessionContext";
import { useDeckStore } from "@/components/presenter/useDeckStore";

type WordCollectProps = {
  /** Storage id, unique in the course (also the phone activity id) */
  id: string;
  /** Read-only display of an earlier collection (results slide, mirror effect) */
  readOnly?: boolean;
  placeholder?: string;
  /** Question shown on the phones (phone mode) */
  prompt?: string;
};

type Word = { text: string; count: number };
const EMPTY: Word[] = [];

/** Words typed by the trainer (room mode) and sent from phones (phone mode), merged. */
function merge(local: Word[], live: Word[]) {
  const byKey = new Map<string, Word>();
  for (const word of [...local, ...live]) {
    const key = word.text.toLowerCase();
    const existing = byKey.get(key);
    byKey.set(key, existing ? { ...existing, count: existing.count + word.count } : { ...word });
  }
  return [...byKey.values()];
}

/**
 * Words said by the room, shown as a growing cloud.
 * Room mode: the trainer types them. Phone mode: the collecting slide shows a QR code
 * and the number of answers; the cloud goes on a results slide (`readOnly`).
 */
export function WordCollect({ id, readOnly = false, placeholder = "Un mot de la salle…", prompt }: WordCollectProps) {
  const { deckId } = useSession();
  const ref = useRef<HTMLDivElement>(null);
  const [local, setWords] = useDeckStore<Word[]>(deckId, `words:${id}`, EMPTY);
  const [draft, setDraft] = useState("");
  const { enabled, results } = useLiveActivity(ref, { id, kind: "words", prompt }, { open: !readOnly });
  const words = enabled ? merge(local, results.words) : local;
  const max = Math.max(1, ...words.map((word) => word.count));
  const collecting = enabled && !readOnly;

  function add(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setWords((list) => {
      const existing = list.find((word) => word.text.toLowerCase() === text.toLowerCase());
      return existing
        ? list.map((word) => (word === existing ? { ...word, count: word.count + 1 } : word))
        : [...list, { text, count: 1 }];
    });
    setDraft("");
  }

  const form = !readOnly && (
    <form className="words-form" onSubmit={add}>
      <label className="sr-only" htmlFor={`words-${id}`}>
        Ajouter un mot
      </label>
      <input
        id={`words-${id}`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
      <button type="submit">Ajouter</button>
    </form>
  );

  if (collecting) {
    return (
      <div ref={ref} className="words live-collect" data-live-open="">
        <LiveJoin answered={results.words.reduce((sum, word) => sum + word.count, 0)} players={results.players} size="lg" />
        <div className="live-collect-side">
          <p className="s-lead">Scannez, puis envoyez jusqu&apos;à 3 mots.</p>
          <p className="s-small">Les mots s&apos;afficheront sur la slide suivante.</p>
          {form}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="words">
      <ul className="words-cloud" aria-label="Mots de la salle">
        {words.length === 0 && (
          <li className="words-empty">{readOnly ? "En attente des premiers mots…" : "Les mots apparaîtront ici."}</li>
        )}
        {words.map((word, index) => (
          <li
            key={word.text}
            className="words-item"
            data-tone={index % 3}
            style={{ fontSize: `${2 + (word.count / max) * 2.4}cqw` }}
          >
            {word.text}
            {!readOnly && (
              <button
                type="button"
                className="words-remove"
                aria-label={`Retirer ${word.text}`}
                onClick={() => setWords((list) => list.filter((item) => item.text !== word.text))}
              >
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>
      {form}
    </div>
  );
}
