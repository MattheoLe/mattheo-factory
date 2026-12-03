// Download the Pexels clips listed in stock.json into public/stock/raw (git-ignored),
// then write a 1920x1080 contact frame per clip into public/stock/thumbs for review.
//   node scripts/fetch-stock.mjs            -> download all missing clips
//   node scripts/fetch-stock.mjs A1 C2      -> only these keys
import { execFileSync } from "node:child_process";
import { createWriteStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { clips } = JSON.parse(readFileSync(join(root, "stock.json"), "utf8"));
const raw = join(root, "public/stock/raw");
const thumbs = join(root, "public/stock/thumbs");
mkdirSync(raw, { recursive: true });
mkdirSync(thumbs, { recursive: true });
const only = process.argv.slice(2);
const durFile = join(root, "src/stock-durations.json");
const durations = existsSync(durFile) ? JSON.parse(readFileSync(durFile, "utf8")) : {};

const sizes = ["hd_1920_1080", "uhd_2560_1440", "hd_2560_1440", "hd_1280_720", "sd_960_540", "uhd_3840_2160", "sd_640_360"];
const fpsList = [25, 30, 24, 50, 60, 23, 29, 15, 12];

async function find(id) {
  for (const s of sizes)
    for (const f of fpsList) {
      const url = `https://videos.pexels.com/video-files/${id}/${id}-${s}_${f}fps.mp4`;
      const r = await fetch(url, { method: "HEAD", headers: { "User-Agent": "Mozilla/5.0" } });
      if (r.ok) return { url, size: Number(r.headers.get("content-length")) };
    }
  return null;
}

for (const c of clips) {
  if (only.length && !only.includes(c.key)) continue;
  const file = join(raw, `${c.key}.mp4`);
  if (!existsSync(file) || statSync(file).size < 10000) {
    const hit = c.url ? { url: c.url, size: 0 } : await find(c.pexelsId);
    if (!hit) { console.log(`${c.key}: not found`); continue; }
    console.log(`${c.key}: ${hit.url} (${(hit.size / 1e6).toFixed(1)} MB)`);
    const res = await fetch(hit.url, { headers: { "User-Agent": "Mozilla/5.0" } });
    await pipeline(Readable.fromWeb(res.body), createWriteStream(file));
  }
  durations[c.key] = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }));
  execFileSync("ffmpeg", ["-y", "-v", "error", "-ss", "2", "-i", file, "-frames:v", "1", "-vf", "scale=480:-1", join(thumbs, `${c.key}.jpg`)]);
}

writeFileSync(durFile, JSON.stringify(durations, null, 2) + String.fromCharCode(10));
