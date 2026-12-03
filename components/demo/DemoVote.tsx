import { getFiche } from "@/lib/content";
import { DemoVoteClient } from "./DemoVoteClient";

/**
 * The room votes for the demos to play (ADR-021). The vote is advisory: the trainer picks.
 * Place it just before the <ChoiceGate> slides.
 */
export function DemoVote({
  id,
  fiches,
  pick = 1,
  prompt = "Quel cas voulez-vous voir ?",
  formation = "elus-socle",
}: {
  id: string;
  fiches: string[];
  /** Number of demos to play */
  pick?: number;
  prompt?: string;
  formation?: string;
}) {
  const options = fiches.map((ficheId) => {
    const fiche = getFiche(formation, ficheId);
    if (!fiche) throw new Error(`Fiche de démo introuvable : ${formation}/${ficheId}`);
    return { id: fiche.id, title: fiche.title };
  });
  return <DemoVoteClient id={id} options={options} pick={pick} prompt={prompt} />;
}
