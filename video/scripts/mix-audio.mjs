// Mix the per-scene voice files and synthesized SFX onto the muted render with ffmpeg
// (more robust than Remotion's own mixing on Windows).
//   npm run render:muted   -> out/video-only.mp4 (no audio)
//   npm run mix            -> out/teaser.mp4 (voice + sfx) and out/teaser-sans-son.mp4 (copy without audio)
// Scene start times and cues follow the same rules as src/timing.ts.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const script = JSON.parse(readFileSync(join(root, "src/script.json"), "utf8"));
const durations = JSON.parse(readFileSync(join(root, "src/durations.json"), "utf8"));
const out = join(root, "out");
if (!existsSync(join(root, "public/sfx/hit.wav"))) execFileSync("node", [join(root, "scripts/make-sfx.mjs")], { stdio: "inherit" });

const cue = (scene, c) => {
  const i = scene.text.toLowerCase().indexOf(c.toLowerCase());
  return script.leadSeconds + (i < 0 ? 0 : i / scene.text.length) * durations[scene.id].seconds;
};

const voice = []; // {file, at}
const sfx = { whoosh: [], hit: [], tick: [] }; // at (s)
let start = 0;
for (const scene of script.scenes) {
  const d = durations[scene.id];
  voice.push({ file: join(root, "public", d.file), at: start + script.leadSeconds });
  sfx.whoosh.push(start);
  if (scene.layout === "montage") scene.items.forEach((it) => sfx.hit.push(start + cue(scene, it.cue)));
  if (scene.layout === "bleed") scene.lines.forEach((l) => sfx.tick.push(start + cue(scene, l.cue)));
  if (scene.layout === "title") {
    sfx.hit.push(start);
    scene.lines.forEach((l) => sfx.tick.push(start + cue(scene, l.cue)));
  }
  if (scene.layout === "end") sfx.hit.push(start);
  const tail = scene.tailSeconds ?? script.tailSeconds;
  start += Math.ceil((d.seconds + script.leadSeconds + tail) * script.fps) / script.fps;
}

const MUSIC_GAIN = Number(process.env.MUSIC_GAIN || 0.3); // music bed level before ducking
execFileSync("node", [join(root, "scripts/make-music.mjs"), String(Math.ceil(start) + 1)], { stdio: "inherit" });

const args = ["-y", "-v", "error", "-i", join(out, "video-only.mp4")];
const filters = [];
const labels = [];
let n = 1;
voice.forEach((v, i) => {
  args.push("-i", v.file);
  const ms = Math.round(v.at * 1000);
  filters.push(`[${n}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${ms}|${ms}[v${i}]`);
  labels.push(`[v${i}]`);
  n++;
});
const gain = { whoosh: 0.28, hit: 0.5, tick: 0.22 };
for (const [kind, times] of Object.entries(sfx)) {
  if (!times.length) continue;
  args.push("-i", join(root, "public/sfx", `${kind}.wav`));
  const src = `[${n}:a]aformat=sample_rates=48000:channel_layouts=stereo`;
  if (times.length === 1) filters.push(`${src}[${kind}0]`);
  else filters.push(`${src},asplit=${times.length}${times.map((_, i) => `[${kind}${i}]`).join("")}`);
  times.forEach((t, i) => {
    const ms = Math.round(t * 1000);
    filters.push(`[${kind}${i}]volume=${gain[kind]},adelay=${ms}|${ms}[${kind}o${i}]`);
    labels.push(`[${kind}o${i}]`);
  });
  n++;
}
const voiceLabels = labels.slice(0, voice.length);
const sfxLabels = labels.slice(voice.length);
filters.push(`${voiceLabels.join("")}amix=inputs=${voiceLabels.length}:normalize=0[vbus]`);
filters.push("[vbus]asplit=2[vmix][vsc]");
args.push("-i", join(root, "public/music/bed.wav"));
filters.push(`[${n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${MUSIC_GAIN}[mus]`);
// the voice ducks the music (sidechain) so speech stays the loudest element
filters.push("[mus][vsc]sidechaincompress=threshold=0.015:ratio=10:attack=15:release=450[mduck]");
filters.push(`[vmix][mduck]${sfxLabels.join("")}amix=inputs=${2 + sfxLabels.length}:normalize=0:dropout_transition=0,alimiter=limit=0.89[aout]`);
args.push("-filter_complex", filters.join(";"), "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", join(out, "teaser.mp4"));
execFileSync("ffmpeg", args, { stdio: "inherit" });
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", join(out, "video-only.mp4"), "-an", "-c:v", "copy", join(out, "teaser-sans-son.mp4")], { stdio: "inherit" });
console.log("OK: out/teaser.mp4 and out/teaser-sans-son.mp4");
