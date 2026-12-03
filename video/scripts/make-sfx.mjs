// Synthesize three tiny sound effects with ffmpeg (no license issue): whoosh, hit, tick -> public/sfx/*.wav
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public/sfx");
mkdirSync(dir, { recursive: true });
const make = (name, src, af) =>
  execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", src, "-af", af, "-ar", "48000", "-ac", "2", join(dir, `${name}.wav`)], { stdio: "inherit" });

make("whoosh", "anoisesrc=d=0.5:c=pink:a=0.5", "highpass=f=300,lowpass=f=6000,afade=t=in:d=0.22,afade=t=out:st=0.22:d=0.28");
make("hit", "sine=f=58:d=0.9", "afade=t=out:st=0.04:d=0.86,volume=2.2,alimiter=limit=0.9");
make("tick", "sine=f=2200:d=0.06", "afade=t=out:d=0.06,volume=0.8");
console.log("SFX ready in public/sfx");
