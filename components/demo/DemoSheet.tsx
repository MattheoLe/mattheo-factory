import { Notes } from "@/components/presenter/Notes";
import { Slide } from "@/components/presenter/Slide";
import { Step } from "@/components/presenter/Step";
import { getFiche } from "@/lib/content";
import { CopyPrompt } from "./CopyPrompt";
import { DemoStage } from "./DemoStage";
import { getResourceGroup, resourcesBase } from "@/lib/resources";

/**
 * A demo sheet (ADR-019) as two slides: A « La démo » (objective, numbered steps, prompts to
 * copy, live ⇄ recorded switch) and B « On regarde » (what to observe, question to the room).
 * Plan B and the script go to the speaker notes only.
 */
export function DemoSheet({ id, formation = "elus-socle", resources }: { id: string; formation?: string; resources?: string }) {
  const group = resources ? getResourceGroup(resources) : undefined;
  const fiche = getFiche(formation, id);
  if (!fiche) throw new Error(`Fiche de démo introuvable : ${formation}/${id}`);

  return (
    <>
      <Slide kicker={`Démo · ${fiche.tool} · ${fiche.duration} min`}>
        <h2 className="s-title demo-title">{fiche.title}</h2>
        <p className="s-lead demo-lead">{fiche.objective}</p>
        {group && (
          <a className="demo-resources" href={`${resourcesBase(formation)}/${group.id}`} target="_blank" rel="noreferrer">
            Ressources du cas : à imprimer ou à télécharger
          </a>
        )}
        <DemoStage id={fiche.id} formation={formation} video={fiche.video}>
          <div className="demo-grid">
            <ol className="demo-steps">
              {fiche.steps.map((text) => (
                <Step as="li" key={text}>
                  {text}
                </Step>
              ))}
            </ol>
            <div className="demo-prompts">
              {fiche.prompts.map((prompt) => (
                <CopyPrompt key={prompt.label} {...prompt} />
              ))}
            </div>
          </div>
        </DemoStage>
        <Notes>
          <p>
            <strong>Plan B.</strong> {fiche.planB}
          </p>
          <p>
            <strong>Bascule :</strong> touche D (direct ⇄ enregistré)
            {fiche.video ? ` · vidéo ${fiche.video}` : " · pas de vidéo encore"}.
          </p>
          {fiche.prompts.map((prompt) => (
            <CopyPrompt key={prompt.label} label={prompt.label} text={prompt.text} />
          ))}
        </Notes>
      </Slide>

      <Slide kicker="On regarde">
        <h2 className="s-title">Qu&apos;est-ce qu&apos;on observe ?</h2>
        <ul className="demo-observe">
          {fiche.observe.map((text) => (
            <Step as="li" key={text}>
              {text}
            </Step>
          ))}
        </ul>
        <Step className="demo-question">
          <p className="type-eyebrow">Question à la salle</p>
          <p className="s-title">{fiche.question}</p>
        </Step>
        <Notes>
          <p>
            <strong>Plan B.</strong> {fiche.planB}
          </p>
        </Notes>
      </Slide>
    </>
  );
}
