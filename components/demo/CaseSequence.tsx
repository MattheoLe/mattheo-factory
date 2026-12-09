"use client";

import type { ReactNode } from "react";
import { useSession } from "@/components/presenter/SessionContext";
import { Slide } from "@/components/presenter/Slide";
import { Notes } from "@/components/presenter/Notes";
import { DEFAULT_CASES, DELEGATION_LABEL, casesMinutes, cleanCases, getCase, pauseAfter } from "@/lib/cases";

/**
 * Plays only the cases picked in the configurator, in the chosen order. Each case sits in a
 * wrapper carrying `data-case`, which the deck reads to build the « Cas » jump menu.
 */
export function CaseSequence({ cases, pause }: { cases: Record<string, ReactNode>; pause: ReactNode }) {
  const { config } = useSession();
  const ids = cleanCases(config.cases ?? DEFAULT_CASES);
  const pauseIndex = pauseAfter(ids);

  if (ids.length === 0) return null;

  return (
    <>
      <Slide layout="section" kicker="Les cas du jour">
        <h2 className="s-title">Vos cas</h2>
        <ol className="case-list">
          {ids.map((id) => {
            const item = getCase(id)!;
            return (
              <li key={id}>
                <span className="case-list-title">{item.title}</span>
                <span className="case-list-meta">
                  {DELEGATION_LABEL[item.delegation]} · {item.minutes} min
                </span>
              </li>
            );
          })}
        </ol>
        <Notes>
          <p>
            {ids.length} cas choisis avant la séance, soit {casesMinutes(ids)} minutes. Touche C (ou le bouton « Cas »)
            pour aller directement à l&apos;un d&apos;eux, sans parcourir les autres.
          </p>
        </Notes>
      </Slide>
      {ids.map((id, index) => (
        <div key={id} className="deck-module" data-case={id} data-case-title={getCase(id)!.title}>
          {cases[id]}
          {index === pauseIndex && pause}
        </div>
      ))}
    </>
  );
}
