import { AlertTriangle } from "lucide-react";
import { Notes } from "@/components/presenter/Notes";
import { Slide } from "@/components/presenter/Slide";
import { Step } from "@/components/presenter/Step";
import { AGENT_SCENES, type AgentScene, type ColumnsPanel, type PlanningPanel } from "@/lib/agent-scenes";

/**
 * « Voir l'IA travailler »: named agents in lanes, a panel that fills step by step.
 * Pure markup + CSS: each click on the deck reveals one `Step` marker (`.ag-pK`), and
 * `styles/agents.css` shows what belongs to phase K with `:has()` (same technique as the quiz).
 * No network, nothing animated beyond a short entry, `prefers-reduced-motion` respected.
 */
export function AgentStage({ scene: sceneId, notes }: { scene: string; notes?: string }) {
  const scene = AGENT_SCENES[sceneId];
  if (!scene) throw new Error(`Scène d'agents introuvable : ${sceneId}`);
  const last = scene.phases.length;

  return (
    <Slide kicker={scene.kicker}>
      <h2 className="ag-title">{scene.title}</h2>
      <div className="ag" data-scene={scene.id}>
        {scene.phases.map((_, index) => (
          <Step key={index} as="span" className={`ag-p ag-p${index + 1}`}>
            {null}
          </Step>
        ))}
        <ol className="ag-lanes" aria-label="Les agents">
          {scene.agents.map((agent) => (
            <li key={agent.id} className="ag-lane">
              <p className="ag-name">{agent.name}</p>
              <p className="ag-role">{agent.role}</p>
              {scene.phases.map((phase, index) =>
                phase.agent === agent.id ? (
                  <div key={index} className="ag-lines" data-from={index + 1} data-now={index + 1}>
                    {phase.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                ) : null,
              )}
            </li>
          ))}
        </ol>
        <div className="ag-panel">
          {scene.panel.kind === "planning" ? (
            <Planning panel={scene.panel} />
          ) : (
            <Columns panel={scene.panel} />
          )}
        </div>
        <p className="ag-closing" data-from={last}>
          {scene.closing}
        </p>
      </div>
      <Notes>
        <p>
          <strong>Une scène, six clics.</strong> {notes ?? "Chaque clic fait travailler un agent : on regarde ce qu'il fait, puis on passe au suivant."}
        </p>
        <p>
          Données fictives (Valmont-sur-Aure), tirées du kit du cas. Rien n&apos;est envoyé nulle part : c&apos;est une
          illustration de ce que feraient plusieurs assistants qui se passent le travail.
        </p>
      </Notes>
    </Slide>
  );
}

function Planning({ panel }: { panel: PlanningPanel }) {
  return (
    <>
      <div className="ag-board" data-gone={panel.draftsFrom} role="table" aria-label="Planning des quatre salles">
        <div className="ag-row ag-head" role="row">
          <span role="columnheader" />
          {panel.days.map((day) => (
            <span key={day} role="columnheader">
              {day}
            </span>
          ))}
        </div>
        {panel.rooms.map((room, roomIndex) => (
          <div key={room.label} className="ag-row" role="row">
            <span className="ag-room" role="rowheader">
              {room.label}
            </span>
            {panel.days.map((day, dayIndex) => (
              <div key={day} className="ag-cell" data-closed={room.open.includes(dayIndex) ? undefined : ""} role="cell">
                {panel.slots.map((slot, slotIndex) => {
                  const pips = panel.pips.filter(
                    (pip) => pip.room === roomIndex && pip.day === dayIndex && pip.slot === slotIndex,
                  );
                  return (
                    <span key={slot} className="ag-slot">
                      {pips.map((pip) => (
                        <span
                          key={`${pip.code}-${pip.from}`}
                          className="ag-pip"
                          data-from={pip.from}
                          data-gone={pip.gone}
                          data-now={pip.flag}
                        >
                          {pip.code}
                          {pip.flag && <AlertTriangle className="ag-warn" aria-label="conflit" />}
                        </span>
                      ))}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      <ul className="ag-drafts" data-from={panel.draftsFrom} aria-label="Brouillons de réponses">
        {panel.drafts.map((draft) => (
          <li key={draft.to}>
            <p className="ag-draft-to">
              {draft.to} <span className="ag-tag">Brouillon</span>
            </p>
            <p>{draft.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

function Columns({ panel }: { panel: ColumnsPanel }) {
  return (
    <div className="ag-columns">
      {panel.columns.map((column) => (
        <section key={column.title} className="ag-col" data-from={column.from}>
          <h3>{column.title}</h3>
          <ul>
            {column.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export type { AgentScene };
