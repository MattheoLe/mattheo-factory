// Generate one voice file per scene, then write src/durations.json.
//
//   npm run voices                              -> free Windows voice (Hortense), placeholder quality
//   VOICE_PROVIDER=elevenlabs npm run voices    -> ElevenLabs (needs video/.env, see .env.example)
//
// Output: public/voice/<scene-id>.(wav|mp3) and src/durations.json (seconds per scene).

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const script = JSON.parse(readFileSync(join(root, "src/script.json"), "utf8"));
const outDir = join(root, "public/voice");
mkdirSync(outDir, { recursive: true });

// Minimal .env loader (no dependency).
const envFile = join(root, ".env");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const provider = (process.env.VOICE_PROVIDER || "windows").toLowerCase();
const only = process.argv.slice(2); // optional scene ids to regenerate
const durations = existsSync(join(root, "src/durations.json"))
  ? JSON.parse(readFileSync(join(root, "src/durations.json"), "utf8"))
  : {};

function probe(file) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
    { encoding: "utf8" },
  );
  return Math.round(parseFloat(out) * 100) / 100;
}

function windowsVoice(text, file) {
  const txt = file.replace(/\.wav$/, ".txt");
  writeFileSync(txt, text, "utf8");
  const ps = `
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('Microsoft Hortense Desktop')
$s.Rate = -1
$s.SetOutputToWaveFile('${file.replace(/'/g, "''")}')
$s.Speak([IO.File]::ReadAllText('${txt.replace(/'/g, "''")}', [Text.Encoding]::UTF8))
$s.Dispose()`;
  execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", ps], { stdio: "inherit" });
}

async function elevenLabs(text, file) {
  const key = process.env.ELEVENLABS_API_KEY;
  const voice = process.env.ELEVENLABS_VOICE_ID;
  if (!key || !voice) throw new Error("ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID are required (video/.env)");
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      model_id: process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2",
      language_code: "fr",
      voice_settings: { stability: 0.6, similarity_boost: 0.8, style: 0.15, speed: 0.95 },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

for (const scene of script.scenes) {
  if (only.length && !only.includes(scene.id)) continue;
  const ext = provider === "elevenlabs" ? "mp3" : "wav";
  const file = join(outDir, `${scene.id}.${ext}`);
  const text = scene.tts || scene.text;
  console.log(`[${provider}] ${scene.id}`);
  if (provider === "elevenlabs") await elevenLabs(text, file);
  else windowsVoice(text, file);
  durations[scene.id] = { file: `voice/${scene.id}.${ext}`, seconds: probe(file) };
}

writeFileSync(join(root, "src/durations.json"), JSON.stringify(durations, null, 2) + "\n");
const total = script.scenes.reduce((a, s) => a + (durations[s.id]?.seconds ?? 0), 0);
console.log(`Voice total: ${total.toFixed(1)} s`);
