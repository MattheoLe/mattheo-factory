import "../../styles/tokens.css";
import {
  AbsoluteFill,
  Audio,
  Img,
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
import { media, shotLabels } from "./media";
import { mocks } from "./Mocks";
import stockDurations from "./stock-durations.json";
import { sceneFrames } from "./timing";

const poppins = loadPoppins("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;
const inter = loadInter("normal", { weights: ["400", "500", "600"], subsets: ["latin"] }).fontFamily;

export type TeaserProps = { audio: boolean; subtitles: boolean };
type Scene = (typeof script.scenes)[number];
const durationMap = durations as Record<string, { file: string; seconds: number } | undefined>;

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
        backgroundImage:
          "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    />
    <div style={{ position: "absolute", width: 1300, height: 1300, right: -450, top: -420, background: "var(--halo)", filter: "blur(40px)" }} />
  </AbsoluteFill>
);

const Capsule = ({ text, delay, strong }: { text: string; delay: number; strong?: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 140 } });
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px)`,
        fontFamily: inter,
        fontWeight: 600,
        fontSize: 28,
        color: strong ? "var(--on-primary)" : "var(--text)",
        background: strong ? "var(--primary)" : "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: 999,
        padding: "8px 26px",
        width: "fit-content",
      }}
    >
      {text}
    </div>
  );
};

/* --------------------------------- media ---------------------------------- */

const MediaPanel = ({ shots, frames, full }: { shots: string[]; frames: number; full?: boolean }) => {
  const frame = useCurrentFrame();
  const idx = Math.min(shots.length - 1, Math.floor((frame / frames) * shots.length));
  const id = shots[idx] ?? "";
  const m = media[id];
  const fade = interpolate(frame % Math.max(1, Math.floor(frames / shots.length)), [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const box: React.CSSProperties = {
    width: full ? 1920 : 800,
    height: full ? 1080 : 540,
    borderRadius: full ? 0 : 20,
    overflow: "hidden",
    border: "1px solid var(--border)",
    background: "var(--surface)",
    opacity: fade,
    position: "relative",
  };
  const mock = mocks[id];
  if (mock) return <div style={{ ...box, background: "var(--surface)" }}>{mock()}</div>;
  if (m?.kind === "video") return <div style={box}><Loop durationInFrames={Math.max(30, Math.floor(((stockDurations as Record<string, number>)[id] ?? 10) * 30) - 2)}><OffthreadVideo src={staticFile(m.file)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Loop></div>;
  if (m?.kind === "image") return <div style={box}><Img src={staticFile(m.file)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>;
  return (
    <div style={{ ...box, background: "var(--surface-2)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: inter }}>
      <div style={{ fontWeight: 600, fontSize: 28, letterSpacing: "0.25em", color: "var(--primary-soft)" }}>{id}</div>
      <div style={{ fontSize: 34, color: "var(--text-muted)", textAlign: "center", maxWidth: 620 }}>{shotLabels[id] ?? "Média à insérer"}</div>
      <div style={{ fontSize: 24, color: "var(--text-muted)" }}>À insérer · voir storyboard.md</div>
    </div>
  );
};

/* -------------------------------- subtitles ------------------------------- */

const Subtitles = ({ scene, lead, seconds }: { scene: Scene; lead: number; seconds: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sentences = scene.text.split(/(?<=[.?!])\s+/);
  const total = sentences.reduce((a, s) => a + s.length, 0);
  let t = lead * fps;
  const windows = sentences.map((s) => {
    const len = (s.length / total) * seconds * fps;
    const w = { s, from: t, to: t + len };
    t += len;
    return w;
  });
  const cur = windows.find((w) => frame >= w.from && frame < w.to);
  if (!cur) return null;
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 70, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 38, lineHeight: 1.3, textAlign: "center", color: "var(--text)", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "14px 30px", maxWidth: 1500 }}>
        {cur.s}
      </div>
    </div>
  );
};

/* --------------------------------- scenes --------------------------------- */

const SceneView = ({ scene, frames, subtitles }: { scene: Scene; frames: number; subtitles: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = durationMap[scene.id]?.seconds ?? 15;
  const lead = script.leadSeconds;
  const isLast = scene.shots.length === 0;
  const enter = spring({ frame, fps, config: { damping: 20 } });
  const out = interpolate(frame, [frames - 12, frames], [1, 0], { extrapolateLeft: "clamp" });
  const step = (seconds * fps * 0.8) / Math.max(1, scene.beats.length);

  return (
    <AbsoluteFill style={{ opacity: out }}>
      {scene.fullBleed ? (
        <AbsoluteFill>
          <MediaPanel shots={scene.shots} frames={frames} full />
          <AbsoluteFill style={{ background: "var(--bg)", opacity: 0.62 }} />
        </AbsoluteFill>
      ) : null}
      <div style={{ position: "absolute", left: 120, top: 80, display: "flex", alignItems: "center", gap: 16 }}>
        <Logotype size={34} />
      </div>
      {isLast ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 36 }}>
          <div style={{ transform: `scale(${0.9 + 0.1 * enter})`, opacity: enter }}><Logotype size={170} /></div>
          <div style={{ fontFamily: inter, fontSize: 34, color: "var(--text-muted)" }}>J'explore. J'imagine. Je construis.</div>
          <Capsule text={scene.beats[0] ?? ""} delay={lead * fps + 20} strong />
          <div style={{ position: "absolute", bottom: 190, fontFamily: inter, fontSize: 24, color: "var(--text-muted)" }}>Images d'illustration (Pexels), cas fictifs.</div>
        </AbsoluteFill>
      ) : (
        <>
          <div style={{ position: "absolute", left: 120, top: 220, width: 760, opacity: enter, transform: `translateX(${(1 - enter) * -40}px)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: inter, fontWeight: 600, fontSize: 24, letterSpacing: "0.25em", color: "var(--text-muted)" }}>
              <span style={{ width: 14, height: 14, borderRadius: 999, background: "var(--accent)", boxShadow: "0 0 24px var(--signal-glow)" }} />
              {scene.supertitle}
            </div>
            <div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 92, letterSpacing: "-0.03em", lineHeight: 0.95, color: "var(--text)", marginTop: 30 }}>
              {scene.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 36 }}>
              {scene.beats.map((b, i) => (
                <Capsule key={b} text={b} delay={lead * fps + i * step} />
              ))}
            </div>
          </div>
          {scene.fullBleed ? null : (
            <div style={{ position: "absolute", right: 120, top: 250 }}>
              <MediaPanel shots={scene.shots} frames={frames} />
            </div>
          )}
        </>
      )}
      {subtitles ? <Subtitles scene={scene} lead={lead} seconds={seconds} /> : null}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 6, width: `${(frame / frames) * 100}%`, background: "var(--grad-main)" }} />
    </AbsoluteFill>
  );
};

export const Teaser = ({ audio, subtitles }: TeaserProps) => {
  let from = 0;
  return (
    <AbsoluteFill data-theme="dark">
      <Background />
      {script.scenes.map((scene) => {
        const frames = sceneFrames(scene.id);
        const start = from;
        from += frames;
        const d = durationMap[scene.id];
        return (
          <Sequence key={scene.id} from={start} durationInFrames={frames}>
            <SceneView scene={scene} frames={frames} subtitles={subtitles} />
            {audio && d ? (
              <Sequence from={Math.round(script.leadSeconds * script.fps)}>
                <Audio src={staticFile(d.file)} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
