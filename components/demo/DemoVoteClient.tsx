"use client";

import { Dices } from "lucide-react";
import { useRef } from "react";
import { Poll, usePollResults } from "@/components/pedagogy/Poll";
import { useSession } from "@/components/presenter/SessionContext";
import { useDeckStore } from "@/components/presenter/useDeckStore";

type Option = { id: string; title: string };

const EMPTY: string[] = [];

export function DemoVoteClient({ id, options, pick, prompt }: { id: string; options: Option[]; pick: number; prompt: string }) {
  const { deckId } = useSession();
  const ref = useRef<HTMLDivElement>(null);
  const titles = options.map((option) => option.title);
  const { total, leaders } = usePollResults(ref, id, titles);
  const [chosen, setChosen] = useDeckStore<string[]>(deckId, `demo-choice:${id}`, EMPTY);

  const toggle = (optionId: string) =>
    setChosen((value) =>
      value.includes(optionId) ? value.filter((item) => item !== optionId) : [...value, optionId].slice(-pick),
    );
  const draw = () => {
    const pool = options.filter((option) => leaders.includes(option.title));
    const winner = pool[Math.floor(Math.random() * pool.length)];
    if (winner) setChosen([winner.id]);
  };

  return (
    <div ref={ref} className="demo-vote">
      <Poll id={id} options={titles} prompt={prompt} />
      <div className="demo-vote-decision">
        <p className="s-small">
          {total === 0
            ? "Pas encore de vote : sans choix, tous les cas seront joués."
            : leaders.length === 1
              ? `En tête : ${leaders[0]}`
              : `Égalité : ${leaders.join(", ")}`}
          {pick > 1 ? ` · ${pick} cas à jouer` : ""}
        </p>
        <div className="demo-vote-buttons" role="group" aria-label="Cas à jouer">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className="demo-chip"
              aria-pressed={chosen.includes(option.id)}
              data-leader={leaders.includes(option.title) || undefined}
              onClick={() => toggle(option.id)}
            >
              {option.title}
            </button>
          ))}
          {leaders.length > 1 && (
            <button type="button" className="demo-chip" onClick={draw}>
              <Dices size={14} aria-hidden="true" /> Tirer au sort
            </button>
          )}
          {chosen.length > 0 && (
            <button type="button" className="demo-chip" onClick={() => setChosen([])}>
              Tout jouer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
