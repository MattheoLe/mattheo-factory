// Mix the per-scene voice files onto the muted render with ffmpeg (more robust than Remotion's own mixing on Windows).
//   npm run render:muted   -> out/video-only.mp4 (no audio)
//   npm run mix            -> out/teaser.mp4 (voice) and out/teaser-sans-son.mp4 (copy without audio)
// Scene start times use the same rule as src/timing.ts.
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const script = JSON.parse(readFileSync(join(root, "src/script.json"), "utf8"));
const durations = JSON.parse(readFileSync(join(root, "src/durations.json"), "utf8"));
const out = join(root, "out");

const args = ["-y", "-v", "error", "-i", join(out, "video-only.mp4")];
const filters = [];
let start = 0; // seconds
script.scenes.forEach((scene, i) => {
  const d = durations[scene.id];
  args.push("-i", join(root, "public", d.file));
  const at = Math.round((start + script.leadSeconds) * 1000);
  filters.push(`[${i + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${at}|${at}[a${i}]`);
  start += Math.ceil((d.seconds + script.leadSeconds + script.tailSeconds) * script.fps) / script.fps;
});
const labels = script.scenes.map((_, i) => `[a${i}]`).join("");
filters.push(`${labels}amix=inputs=${script.scenes.length}:normalize=0,alimiter=limit=0.89[aout]`);
args.push("-filter_complex", filters.join(";"), "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", join(out, "teaser.mp4"));
execFileSync("ffmpeg", args, { stdio: "inherit" });
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", join(out, "video-only.mp4"), "-an", "-c:v", "copy", join(out, "teaser-sans-son.mp4")], { stdio: "inherit" });
console.log("OK: out/teaser.mp4 and out/teaser-sans-son.mp4");
