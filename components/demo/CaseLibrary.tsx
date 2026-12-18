import type { ReactNode } from "react";
import { Notes } from "@/components/presenter/Notes";
import { Slide } from "@/components/presenter/Slide";
import { Points } from "@/components/pedagogy/Layout";
import { CASES } from "@/lib/cases";
import { AgentStage } from "./AgentStage";
import { DemoSheet } from "./DemoSheet";
import { CaseSequence } from "./CaseSequence";

/** Slides of each case (server-rendered); the client component picks and orders them. */
const BODY: Record<string, ReactNode> = {
  conseil: (
    <>
      <Slide layout="section" kicker="Histoire en 3 épisodes">
        <h2 className="s-title">Du conseil à la décision</h2>
        <Notes>
          <p>
            Fil rouge : la commune de Valmont-sur-Aure décide d&apos;acheter un minibus. Trois épisodes : résumer la
            réunion, trier les tâches, écrire le courriel. Tout est fictif.
          </p>
          <p>
            Brief à lire à voix haute : Karim Benali, directeur général des services, sort d&apos;une réunion de 40
            minutes où l&apos;on a décidé d&apos;acheter un minibus. Il n&apos;a pas le temps de tout relire.
          </p>
        </Notes>
      </Slide>
      <DemoSheet id="conseil-resume" resources="conseil" />
      <DemoSheet id="conseil-taches" />
      <DemoSheet id="conseil-mail" />
      <AgentStage scene="conseil-enregistre" />
    </>
  ),
  vehicule: <DemoSheet id="vehicule-criteres" resources="vehicule" />,
  voeux: <DemoSheet id="voeux" />,
  finances: <DemoSheet id="finances" resources="finances" />,
  culture: (
    <>
      <DemoSheet id="culture" resources="culture" />
      <AgentStage scene="culture-planning" />
    </>
  ),
  social: <DemoSheet id="social" resources="social" />,
  urbanisme: <DemoSheet id="urbanisme" resources="urbanisme" />,
  "vie-locale": <DemoSheet id="mail-agenda" resources="vie-locale" />,
  creation: (
    <>
      <DemoSheet id="affiche" resources="creation" />
      <Slide kicker="Et si on animait tout cela ?">
        <h2 className="s-title">Musique et vidéo pour la même fête</h2>
        <Points>
          <ul>
            <li>Le jingle de la fiche « Un jingle pour la fête du village »</li>
            <li>La courte vidéo de la fiche « Une courte vidéo à partir d&apos;une phrase »</li>
            <li>Le tout dans un seul message pour la commune</li>
          </ul>
        </Points>
        <Notes>
          <p>
            Reprendre les démos musique et vidéo déjà vues (touche D pour les rejouer enregistrées) et les associer à
            l&apos;affiche. Vérifier les droits d&apos;usage de l&apos;outil avant tout usage réel, et indiquer que les
            contenus sont générés.
          </p>
        </Notes>
      </Slide>
    </>
  ),
};

/** The case library: place it once in a module. See ADR-024 (case choice, not a fixed sequence). */
export function CaseLibrary() {
  const cases = Object.fromEntries(CASES.map((item) => [item.id, BODY[item.id] ?? null]));
  return (
    <CaseSequence
      cases={cases}
      pause={
        <Slide layout="statement" kicker="Pause · 15 min">
          <p className="s-statement">
            Pause<span className="text-accent">.</span>
            <br />
            Ensuite, la suite de vos cas.
          </p>
          <Notes>
            <p>
              Pause de l&apos;après-midi. Au retour, vérifier que les téléphones sont de nouveau connectés au code de
              séance.
            </p>
          </Notes>
        </Slide>
      }
    />
  );
}
