import "../../styles/tokens.css";
import {
  AbsoluteFill,
  Audio,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import script from "./script.json";
import durations from "./durations.json";
import stockDurations from "./stock-durations.json";
import { media } from "./media";
import { mocks } from "./Mocks";
import { cueSeconds, sceneFramesOf, voiceSeconds } from "./timing";

const poppins = loadPoppins("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;
const inter = loadInter("normal", { weights: ["400", "500", "600"], subsets: ["latin"] }).fontFamily;

export type TeaserProps = { audio: boolean; subtitles: boolean };

type Line = { text: string; cue: string; accent?: boolean };
type Item = { word: string; cue: string; shot: string; accent?: boolean };
type Scene = {
  id: string;
  layout: "bleed" | "montage" | "title" | "end";
  supertitle: string;
  title?: string[];
  lines?: Line[];
  items?: Item[];
  shots: string[];
  tailSeconds?: number;
  text: string;
};
const scenes = script.scenes as unknown as Scene[];
const durationMap = durations as Record<string, { file: string; seconds: number } | undefined>;
const FPS = script.fps;

/* ------------------------------ brand pieces ------------------------------ */

const Logotype = ({ size }: { size: number }) => (
  <span style={{ fontFamily: poppins, fontWeight: 800, fontSize: size, letterSpacing: "-0.03em", lineHeight: 0.95, color: "var(--text)" }}>
    Building{" "}
    <span style={{ background: "var(--grad-main)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>things</span>
    <span style={{ color: "var(--accent)" }}>.</span>
  </span>
);

const Background = () => (
  <AbsoluteFill style={{ background: "var(--bg)", overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        backgroundImage: "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    />
    <div style={{ position: "absolute", width: 1300, height: 1300, right: -450, top: -420, background: "var(--halo)", filter: "blur(40px)" }} />
  </AbsoluteFill>
);

const SuperTitle = ({ text }: { text: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: inter, fontWeight: 600, fontSize: 26, letterSpacing: "0.25em", color: "var(--text-muted)" }}>
    <span style={{ width: 14, height: 14, borderRadius: 999, background: "var(--accent)", boxShadow: "0 0 24px var(--signal-glow)" }} />
    {text}
  </div>
);

/** A big kinetic line that punches in at `at` seconds. */
const Punch = ({ text, at, size = 128, accent }: { text: string; at: number; size?: number; accent?: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 14, stiffness: 220, mass: 0.6 } });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p})`,
        transformOrigin: "left center",
        fontFamily: poppins,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: "-0.03em",
        lineHeight: 0.98,
        color: accent ? "var(--primary-soft)" : "var(--text)",
      }}
    >
      {text}
    </div>
  );
};

const Capsule = ({ text, at }: { text: string; at: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 14, stiffness: 220, mass: 0.6 } });
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, fontFamily: inter, fontWeight: 600, fontSize: 44, color: "var(--text)", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 999, padding: "14px 38px", width: "fit-content" }}>
      {text}
    </div>
  );
};

/* --------------------------------- media ---------------------------------- */

const Shot = ({ id, w = 860, h = 560 }: { id: string; w?: number; h?: number }) => {
  const frame = useCurrentFrame();
  const m = media[id];
  const mock = mocks[id];
  const zoom = 1 + frame * 0.0006; // slow push-in on stock footage
  if (mock) {
    return <div style={{ width: w, height: h, borderRadius: 20, overflow: "hidden", border: "1px solid var(--border)", background: "var(--surface)" }}>{mock()}</div>;
  }
  if (m?.kind === "video") {
    const frames = Math.max(30, Math.floor(((stockDurations as Record<string, number>)[id] ?? 10) * FPS) - 2);
    return (
      <div style={{ width: 1920, height: 1080, overflow: "hidden" }}>
        <div style={{ width: "100%", height: "100%", transform: `scale(${zoom})` }}>
          <Loop durationInFrames={frames}>
            <OffthreadVideo src={staticFile(m.file)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Loop>
        </div>
      </div>
    );
  }
  return <div style={{ width: 1920, height: 1080, background: "var(--surface-2)" }} />;
};

/** Zoom punch: 1.09 right after a cue, decaying to 1 over ~10 frames. */
const punchScale = (frame: number, cues: number[]): number => {
  let last = -999;
  for (const c of cues) if (frame >= c) last = Math.max(last, c);
  return 1 + 0.09 * Math.exp(-(frame - last) / 4);
};

const Vignette = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, var(--bg) 100%)", opacity: 0.85 }} />
);

/* -------------------------------- subtitles ------------------------------- */

const Subtitles = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const sentences = scene.text.split(/(?<=[.?!])\s+/);
  const seconds = voiceSeconds(scene.id);
  const total = sentences.reduce((a, s) => a + s.length, 0);
  let t = script.leadSeconds * FPS;
  const windows = sentences.map((s) => {
    const len = (s.length / total) * seconds * FPS;
    const w = { s, from: t, to: t + len };
    t += len;
    return w;
  });
  const cur = windows.find((w) => frame >= w.from && frame < w.to);
  if (!cur) return null;
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 60, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 40, lineHeight: 1.25, textAlign: "center", color: "var(--text)", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "12px 28px", maxWidth: 1500 }}>
        {cur.s}
      </div>
    </div>
  );
};

/* --------------------------------- layouts -------------------------------- */

const Bleed = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const cues = (scene.lines ?? []).map((l) => Math.round(cueSeconds(scene, l.cue) * FPS));
  return (
  <>
    <AbsoluteFill style={{ transform: `scale(${punchScale(frame, cues)})` }}>
      <Shot id={scene.shots[0] ?? ""} />
      <AbsoluteFill style={{ background: "var(--bg)", opacity: 0.58 }} />
      <AbsoluteFill style={{ background: "var(--grad-deep)", opacity: 0.22 }} />
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 120, top: 200, width: 1680, display: "flex", flexDirection: "column", gap: 18 }}>
      <SuperTitle text={scene.supertitle} />
      <div style={{ height: 6 }} />
      {(scene.lines ?? []).map((l) => (
        <Punch key={l.text} text={l.text} at={cueSeconds(scene, l.cue)} accent={l.accent} size={(scene.lines?.length ?? 0) > 2 ? 96 : 128} />
      ))}
    </div>
    <Vignette />
  </>
  );
};

const Montage = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const items = scene.items ?? [];
  const starts = items.map((it) => Math.round(cueSeconds(scene, it.cue) * FPS));
  let idx = 0;
  starts.forEach((s, i) => {
    if (frame >= s) idx = i;
  });
  const it = items[idx];
  const local = Math.max(0, frame - (starts[idx] ?? 0));
  const flash = interpolate(local, [0, 6], [0.3, 0], { extrapolateRight: "clamp" });
  const pop = spring({ frame: local, fps: FPS, config: { damping: 12, stiffness: 260, mass: 0.5 } });
  if (!it) return null;
  return (
    <>
      <AbsoluteFill key={it.shot} style={{ transform: `scale(${punchScale(frame, starts)})` }}>
        <Shot id={it.shot} />
        <AbsoluteFill style={{ background: "var(--bg)", opacity: 0.5 }} />
        <AbsoluteFill style={{ background: "var(--grad-deep)", opacity: 0.25 }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 250, width: 1500, display: "flex", flexDirection: "column", gap: 28 }}>
        <SuperTitle text={scene.supertitle} />
        <div
          key={idx}
          style={{
            transform: `scale(${0.85 + 0.15 * pop}) translateX(${(1 - pop) * -50}px)`,
            transformOrigin: "left center",
            opacity: Math.min(1, pop * 2),
            fontFamily: poppins,
            fontWeight: 800,
            fontSize: 140,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            color: it.accent ? "var(--primary-soft)" : "var(--text)",
          }}
        >
          {it.word}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          {items.map((_, i) => (
            <div key={i} style={{ width: i === idx ? 56 : 18, height: 8, borderRadius: 4, background: i <= idx ? "var(--primary-soft)" : "var(--border)" }} />
          ))}
        </div>
      </div>
      <Vignette />
      <AbsoluteFill style={{ background: "var(--text)", opacity: flash, pointerEvents: "none" }} />
    </>
  );
};

const Title = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [4, 26], [-30, 130], { extrapolateRight: "clamp" });
  const enter = spring({ frame, fps: FPS, config: { damping: 14, stiffness: 160 } });
  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center", gap: 28 }}>
      <AbsoluteFill style={{ background: `linear-gradient(100deg, transparent ${sweep - 18}%, var(--primary-soft) ${sweep}%, transparent ${sweep + 18}%)`, opacity: 0.22 }} />
      <SuperTitle text={scene.supertitle} />
      <div style={{ opacity: enter, transform: `scale(${0.92 + 0.08 * enter})`, transformOrigin: "left center", fontFamily: poppins, fontWeight: 800, fontSize: 190, letterSpacing: "-0.03em", lineHeight: 0.95 }}>
        <div style={{ color: "var(--text)" }}>{scene.title?.[0]}</div>
        <div style={{ background: "var(--grad-main)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", width: "fit-content" }}>{scene.title?.[1]}</div>
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {(scene.lines ?? []).map((l) => (
          <Capsule key={l.text} text={l.text} at={cueSeconds(scene, l.cue)} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const End = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const enter = spring({ frame, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const at = Math.round(cueSeconds(scene, "Prêt") * FPS);
  const cap = interpolate(frame, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 34 }}>
      <div style={{ opacity: enter, transform: `scale(${0.9 + 0.1 * enter})` }}>
        <Logotype size={190} />
      </div>
      <div style={{ fontFamily: inter, fontSize: 36, color: "var(--text-muted)" }}>Formation IA générative · Présentiel ou visio · 7 heures</div>
      <div style={{ opacity: cap, fontFamily: inter, fontWeight: 600, fontSize: 40, color: "var(--on-primary)", background: "var(--primary)", borderRadius: 999, padding: "14px 44px" }}>
        {scene.lines?.[0]?.text}
      </div>
      <div style={{ position: "absolute", bottom: 60, fontFamily: inter, fontSize: 24, color: "var(--text-muted)" }}>Images d'illustration (Pexels).</div>
    </AbsoluteFill>
  );
};

const SceneView = ({ scene, frames, subtitles }: { scene: Scene; frames: number; subtitles: boolean }) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [frames - 4, frames], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      {scene.layout === "bleed" ? <Bleed scene={scene} /> : null}
      {scene.layout === "montage" ? <Montage scene={scene} /> : null}
      {scene.layout === "title" ? <Title scene={scene} /> : null}
      {scene.layout === "end" ? <End scene={scene} /> : null}
      {scene.layout !== "title" && scene.layout !== "end" ? (
        <div style={{ position: "absolute", left: 120, top: 80 }}>
          <Logotype size={34} />
        </div>
      ) : null}
      {subtitles && scene.layout !== "end" ? <Subtitles scene={scene} /> : null}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 6, width: `${(frame / frames) * 100}%`, background: "var(--grad-main)" }} />
    </AbsoluteFill>
  );
};

export const Teaser = ({ audio, subtitles }: TeaserProps) => {
  let from = 0;
  return (
    <AbsoluteFill data-theme="dark">
      <Background />
      {scenes.map((scene) => {
        const frames = sceneFramesOf(scene);
        const start = from;
        from += frames;
        const d = durationMap[scene.id];
        return (
          <Sequence key={scene.id} from={start} durationInFrames={frames}>
            <SceneView scene={scene} frames={frames} subtitles={subtitles} />
            {audio && d ? (
              <Sequence from={Math.round(script.leadSeconds * FPS)}>
                <Audio src={staticFile(d.file)} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
