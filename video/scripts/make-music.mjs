// Synthesize a light rhythmic music bed (kick, hats, bass, pad) as a WAV, no license issue.
//   node scripts/make-music.mjs <seconds>   -> public/music/bed.wav
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const seconds = Number(process.argv[2] || 40);
const SR = 48000;
const BPM = 112;
const beat = 60 / BPM;
const n = Math.ceil(seconds * SR);
const L = new Float32Array(n);
const R = new Float32Array(n);
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

const add = (t0, dur, fn, pan = 0) => {
  const i0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  for (let i = 0; i < len && i0 + i < n; i++) {
    const v = fn(i / SR);
    L[i0 + i] += v * (1 - Math.max(0, pan));
    R[i0 + i] += v * (1 + Math.min(0, pan));
  }
};

const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am F C G
const bassRoots = [33, 29, 36, 31];
const bars = Math.ceil(seconds / (beat * 4));
for (let bar = 0; bar < bars; bar++) {
  const t = bar * beat * 4;
  const chord = chords[bar % 4];
  const root = bassRoots[bar % 4];
  // pad (soft, slow attack)
  for (const m of chord) {
    add(t, beat * 4 + 0.3, (x) => {
      const env = Math.min(1, x / 0.6) * Math.exp(-Math.max(0, x - beat * 4) * 6);
      return env * 0.035 * (Math.sin(2 * Math.PI * hz(m) * x) + 0.5 * Math.sin(2 * Math.PI * hz(m) * 2.005 * x));
    }, 0);
  }
  const rhythmOn = t >= 1.2; // short pad-only intro
  for (let b = 0; b < 4 && rhythmOn; b++) {
    const tb = t + b * beat;
    // kick
    add(tb, 0.3, (x) => Math.sin(2 * Math.PI * (48 + 110 * Math.exp(-x * 28)) * x) * Math.exp(-x * 9) * 0.9);
    // off-beat hat
    add(tb + beat / 2, 0.05, (x) => rnd() * Math.exp(-x * 90) * 0.16);
    // 16th ghost hat
    add(tb + beat * 0.75, 0.03, (x) => rnd() * Math.exp(-x * 140) * 0.07);
    // clap on 2 and 4
    if (b % 2 === 1) add(tb, 0.18, (x) => rnd() * Math.exp(-x * 28) * 0.2);
    // bass on off-beats
    const f = hz(root + (b === 3 ? 7 : 0));
    add(tb + beat / 2, beat * 0.42, (x) => {
      const env = Math.min(1, x / 0.01) * Math.exp(-x * 6);
      return env * 0.28 * Math.tanh(2 * Math.sin(2 * Math.PI * f * x));
    });
  }
}

// fades + normalise
const fadeIn = SR * 0.8;
const fadeOut = SR * 2;
let peak = 0;
for (let i = 0; i < n; i++) {
  const g = Math.min(1, i / fadeIn) * Math.min(1, (n - i) / fadeOut);
  L[i] *= g;
  R[i] *= g;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const scale = peak > 0 ? 0.8 / peak : 1;
const buf = Buffer.alloc(44 + n * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
for (let i = 0; i < n; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * scale)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * scale)) * 32767), 46 + i * 4);
}
const dir = join(root, "public/music");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "bed.wav"), buf);
console.log(`music bed ${seconds}s, ${BPM} BPM -> public/music/bed.wav`);
