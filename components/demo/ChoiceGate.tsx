"use client";

import type { ReactNode } from "react";
import { useSession } from "@/components/presenter/SessionContext";
import { useDeckStore } from "@/components/presenter/useDeckStore";

const EMPTY: string[] = [];

/** Shows its slides only if the demo was picked in the vote. No choice yet = everything shows. */
export function ChoiceGate({ vote, fiche, children }: { vote: string; fiche: string; children: ReactNode }) {
  const { deckId } = useSession();
  const [chosen] = useDeckStore<string[]>(deckId, `demo-choice:${vote}`, EMPTY);
  if (chosen.length > 0 && !chosen.includes(fiche)) return null;
  return <>{children}</>;
}
