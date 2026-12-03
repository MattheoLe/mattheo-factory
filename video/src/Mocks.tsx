import type { CSSProperties, ReactNode } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Motion mock-ups standing in for platform captures. Fictional content only (commune « Valmont-sur-Aure »).
// Colors: tokens only (data-theme="dark" is set on the root).

const inter = "Inter, sans-serif";
const poppins = "Poppins, sans-serif";

const Card = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 28, ...style }}>{children}</div>
);

const Line = ({ w, delay = 0 }: { w: number; delay?: number }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ height: 12, width: `${w * p}%`, background: "var(--border)", borderRadius: 6, marginTop: 12 }} />;
};

const Label = ({ children, color }: { children: ReactNode; color?: string }) => (
  <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 20, letterSpacing: "0.2em", color: color ?? "var(--text-muted)", textTransform: "uppercase" }}>{children}</div>
);

const Pill = ({ children, strong }: { children: ReactNode; strong?: boolean }) => (
  <span style={{ fontFamily: inter, fontWeight: 600, fontSize: 20, padding: "6px 16px", borderRadius: 999, background: strong ? "var(--primary)" : "var(--surface-2)", color: strong ? "var(--on-primary)" : "var(--text)", border: "1px solid var(--border)" }}>{children}</span>
);

const useGrow = (delay: number, frames = 24) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, durationInFrames: frames, config: { damping: 200 } });
};

/* S2 — the three roles */
const Pres = () => {
  const nodes = [
    { t: "Le formateur", s: "tient la machine" },
    { t: "Un volontaire", s: "dicte à voix haute" },
    { t: "La salle", s: "commente et vote" },
  ];
  const vote = useGrow(80, 40);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: 30, height: "100%", justifyContent: "center" }}>
      {nodes.map((n, i) => (
        <NodeCard key={n.t} n={n} i={i} vote={i === 2 ? vote : undefined} />
      ))}
    </div>
  );
};
const NodeCard = ({ n, i, vote }: { n: { t: string; s: string }; i: number; vote?: number }) => {
  const p = useGrow(i * 22);
  return (
    <Card style={{ opacity: p, transform: `translateX(${(1 - p) * 60}px)`, display: "flex", alignItems: "center", gap: 24, padding: "22px 28px" }}>
      <div style={{ width: 16, height: 16, borderRadius: 999, background: i === 2 ? "var(--accent)" : "var(--primary-soft)" }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 36, color: "var(--text)", letterSpacing: "-0.02em" }}>{n.t}</div>
        <div style={{ fontFamily: inter, fontSize: 24, color: "var(--text-muted)" }}>{n.s}</div>
      </div>
      {vote !== undefined ? (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 60 }}>
          {[0.5, 0.9, 0.35].map((h, k) => (
            <div key={k} style={{ width: 16, height: 60 * h * vote, background: "var(--primary)", borderRadius: 4 }} />
          ))}
        </div>
      ) : null}
    </Card>
  );
};

/* S3 — next-word prediction */
const NextWord = () => {
  const bars = [
    { w: "canapé", v: 0.8 },
    { w: "toit", v: 0.45 },
    { w: "lit", v: 0.25 },
  ];
  return (
    <div style={{ padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}>
      <Label>Comment ça marche</Label>
      <div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 52, color: "var(--text)", letterSpacing: "-0.02em" }}>
        Le chat dort sur le <span style={{ color: "var(--primary-soft)" }}>…</span>
      </div>
      {bars.map((b, i) => (
        <Bar key={b.w} word={b.w} v={b.v} delay={30 + i * 18} first={i === 0} />
      ))}
    </div>
  );
};
const Bar = ({ word, v, delay, first }: { word: string; v: number; delay: number; first: boolean }) => {
  const p = useGrow(delay, 30);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 150, fontFamily: inter, fontWeight: 600, fontSize: 30, color: "var(--text)" }}>{word}</div>
      <div style={{ flex: 1, height: 24, background: "var(--surface-2)", borderRadius: 12 }}>
        <div style={{ height: 24, width: `${v * 100 * p}%`, background: first ? "var(--grad-main)" : "var(--border)", borderRadius: 12 }} />
      </div>
    </div>
  );
};

/* S3 — phone quiz */
const Quiz = () => {
  const answers = [
    { l: "A", t: "Le formateur", v: 0.1 },
    { l: "B", t: "Le logiciel", v: 0.2 },
    { l: "C", t: "L'élu responsable", v: 0.85 },
    { l: "D", t: "Personne", v: 0.05 },
  ];
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 400, height: 500, borderRadius: 44, border: "2px solid var(--border)", background: "var(--surface)", padding: "30px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
        <Label>Question 3</Label>
        <div style={{ fontFamily: poppins, fontWeight: 600, fontSize: 28, color: "var(--text)", lineHeight: 1.15 }}>Qui reste responsable de la décision ?</div>
        {answers.map((a, i) => (
          <Answer key={a.l} a={a} delay={20 + i * 10} win={a.l === "C"} />
        ))}
      </div>
    </div>
  );
};
const Answer = ({ a, delay, win }: { a: { l: string; t: string; v: number }; delay: number; win: boolean }) => {
  const f = useCurrentFrame();
  const p = useGrow(delay + 40, 30);
  const reveal = interpolate(f, [150, 170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "relative", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden", fontFamily: inter, fontWeight: 600, fontSize: 22, color: "var(--text)", padding: "12px 16px" }}>
      <div style={{ position: "absolute", inset: 0, width: `${a.v * 100 * p}%`, background: win && reveal > 0.5 ? "var(--primary)" : "var(--surface-2)", opacity: 0.9 }} />
      <span style={{ position: "relative" }}>{a.l} · {a.t}</span>
    </div>
  );
};

/* S4 — an AI mistake, shown */
const ErrorCard = () => {
  const p = useGrow(50, 30);
  return (
    <div style={{ padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
      <Label>Réponse de l'IA</Label>
      <div style={{ fontFamily: inter, fontSize: 34, lineHeight: 1.4, color: "var(--text)" }}>
        « Le conseil de Valmont-sur-Aure a voté le budget{" "}
        <span style={{ position: "relative", color: "var(--primary-soft)", fontWeight: 600 }}>
          le 31 février
          <span style={{ position: "absolute", left: -12, right: -12, top: -8, bottom: -8, border: "3px dashed var(--primary-soft)", borderRadius: 16, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }} />
        </span>
        , à l'unanimité. »
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: p }}>
        <span style={{ width: 14, height: 14, borderRadius: 999, background: "var(--accent)", boxShadow: "0 0 20px var(--signal-glow)" }} />
        <span style={{ fontFamily: inter, fontWeight: 600, fontSize: 28, color: "var(--text)" }}>Sûr de lui, mais faux : on vérifie.</span>
      </div>
    </div>
  );
};

/* S5 — summary, decisions, tasks */
const Resume = () => {
  const cols = [
    { h: "Résumé", lines: [90, 75, 85, 60] },
    { h: "Décisions", lines: [80, 65, 70] },
    { h: "Tâches", lines: [] },
  ];
  return (
    <div style={{ padding: 30, height: "100%", display: "flex", gap: 18, alignItems: "stretch" }}>
      {cols.map((c, i) => (
        <ResumeCol key={c.h} c={c} i={i} />
      ))}
    </div>
  );
};
const ResumeCol = ({ c, i }: { c: { h: string; lines: number[] }; i: number }) => {
  const p = useGrow(i * 20);
  const tasks = [
    { t: "Appeler le garage", n: "Haute" },
    { t: "Préparer l'affiche", n: "Moyenne" },
    { t: "Relire le compte rendu", n: "Basse" },
  ];
  return (
    <Card style={{ flex: 1, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, padding: 22 }}>
      <Label color="var(--primary-soft)">{c.h}</Label>
      {c.lines.map((w, k) => (
        <Line key={k} w={w} delay={i * 20 + 14 + k * 8} />
      ))}
      {c.h === "Tâches" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
          {tasks.map((t, k) => (
            <div key={t.t} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontFamily: inter, fontWeight: 500, fontSize: 20, color: "var(--text)" }}>☐ {t.t}</div>
              <div><Pill strong={k === 0}>{t.n}</Pill></div>
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  );
};

/* S5 — vehicle documents */
const Docs = () => {
  const docs = [
    { h: "Cahier des charges", rows: ["Nombre de places", "Usage principal", "Motorisation"] },
    { h: "Comparatif", rows: ["Modèle A", "Modèle B", "Modèle C"] },
  ];
  return (
    <div style={{ padding: 30, height: "100%", display: "flex", gap: 22, alignItems: "center" }}>
      {docs.map((d, i) => (
        <DocCard key={d.h} d={d} i={i} />
      ))}
    </div>
  );
};
const DocCard = ({ d, i }: { d: { h: string; rows: string[] }; i: number }) => {
  const p = useGrow(i * 24);
  return (
    <Card style={{ flex: 1, opacity: p, transform: `translateY(${(1 - p) * 50}px)` }}>
      <div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 32, color: "var(--text)", letterSpacing: "-0.02em" }}>{d.h}</div>
      {d.rows.map((r, k) => (
        <div key={r} style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontFamily: inter, fontSize: 24, color: "var(--text-muted)" }}>
          <span>{r}</span>
          <span style={{ color: "var(--primary-soft)" }}>✓</span>
        </div>
      ))}
      <div style={{ marginTop: 26 }}><Pill>Cas fictif</Pill></div>
    </Card>
  );
};

/* S6 — cloned voice */
const Voice = () => {
  const f = useCurrentFrame();
  const wave = (offset: number, amp: number) =>
    Array.from({ length: 48 }, (_, k) => 8 + amp * Math.abs(Math.sin(k * 0.45 + f * 0.12 + offset)) * (0.5 + 0.5 * Math.sin(k * 0.13)));
  const rows = [
    { l: "Voix de votre petit-fils", o: 0, c: "var(--primary-soft)" },
    { l: "Voix clonée", o: 0.9, c: "var(--primary)" },
  ];
  const p = useGrow(40, 30);
  return (
    <div style={{ padding: 40, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 36 }}>
      {rows.map((r, i) => (
        <div key={r.l} style={{ opacity: i === 0 ? 1 : p }}>
          <Label>{r.l}</Label>
          <div style={{ display: "flex", alignItems: "center", gap: 5, height: 100 }}>
            {wave(r.o, 80).map((h, k) => (
              <div key={k} style={{ width: 10, height: h, background: r.c, borderRadius: 5 }} />
            ))}
          </div>
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: p }}>
        <span style={{ width: 14, height: 14, borderRadius: 999, background: "var(--accent)", boxShadow: "0 0 20px var(--signal-glow)" }} />
        <span style={{ fontFamily: inter, fontWeight: 600, fontSize: 28, color: "var(--text)" }}>Impossible à distinguer à l'oreille.</span>
      </div>
    </div>
  );
};

/* S7 — three levels */
const Niveaux = () => {
  const steps = [
    { n: "N1", t: "L'IA au quotidien" },
    { n: "N2", t: "Une formation par délégation" },
    { n: "N3", t: "Référent IA de la collectivité" },
  ];
  return (
    <div style={{ padding: 30, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 16 }}>
      {steps.map((s, i) => (
        <Step key={s.n} s={s} i={i} />
      ))}
    </div>
  );
};
const Step = ({ s, i }: { s: { n: string; t: string }; i: number }) => {
  const p = useGrow(i * 26);
  return (
    <Card style={{ marginLeft: i * 80, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, display: "flex", alignItems: "center", gap: 22, padding: "20px 26px" }}>
      <div style={{ fontFamily: poppins, fontWeight: 800, fontSize: 44, background: "var(--grad-main)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{s.n}</div>
      <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 28, color: "var(--text)" }}>{s.t}</div>
    </Card>
  );
};

export const mocks: Record<string, () => ReactNode> = {
  "M-pres": () => <Pres />,
  "M-nextword": () => <NextWord />,
  "M-quiz": () => <Quiz />,
  "M-error": () => <ErrorCard />,
  "M-resume": () => <Resume />,
  "M-docs": () => <Docs />,
  "M-voice": () => <Voice />,
  "M-niveaux": () => <Niveaux />,
};
