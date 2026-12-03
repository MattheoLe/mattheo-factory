"use client";

import { Clapperboard, Radio, VideoOff } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSlideActive } from "@/components/live/LiveHost";
import { useSession } from "@/components/presenter/SessionContext";
import { useDemoMode } from "./useDemoMode";

type DemoStageProps = {
  id: string;
  formation: string;
  video?: string;
  /** Sheet content (steps + prompts), rendered by the server */
  children: ReactNode;
};

/**
 * Body of the demo slide: the sheet in live mode, the recorded video otherwise.
 * One click (or the D key) switches; the choice is shared with the presenter window.
 */
export function DemoStage({ id, formation, video, children }: DemoStageProps) {
  const { deckId, view } = useSession();
  const { mode, toggle } = useDemoMode(deckId, id);
  const ref = useRef<HTMLDivElement>(null);
  const active = useSlideActive(ref);

  useEffect(() => {
    if (!active || view !== "audience") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== "d" && event.key !== "D") return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA"].includes(target.tagName))) return;
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, view, toggle]);

  return (
    <div ref={ref} className="demo-stage" data-mode={mode}>
      <button
        type="button"
        className="demo-switch"
        onClick={toggle}
        aria-pressed={mode === "video"}
        title="Direct ou enregistré (touche D)"
      >
        {mode === "direct" ? <Radio size={16} aria-hidden="true" /> : <Clapperboard size={16} aria-hidden="true" />}
        <span>{mode === "direct" ? "En direct" : "Enregistré"}</span>
        <span className="demo-switch-hint">D</span>
      </button>
      {mode === "direct" ? children : <DemoVideo formation={formation} file={video} />}
    </div>
  );
}

/** Recorded demo. A missing file shows an explicit placeholder, never a broken screen. */
function DemoVideo({ formation, file }: { formation: string; file?: string }) {
  const [failed, setFailed] = useState(false);
  if (!file || failed) {
    return (
      <div className="demo-video-missing">
        <VideoOff size={40} strokeWidth={1.4} aria-hidden="true" />
        <p className="s-lead">
          <strong>Vidéo à enregistrer</strong>
        </p>
        <p className="s-small">
          Déposer <code>{file ?? "le fichier .mp4"}</code> dans <code>public/demos/{formation}/</code>, puis revenir en
          direct (touche D).
        </p>
      </div>
    );
  }
  return (
    <video
      className="demo-video"
      controls
      preload="metadata"
      playsInline
      src={`/demos/${formation}/${file}`}
      onError={() => setFailed(true)}
    />
  );
}
