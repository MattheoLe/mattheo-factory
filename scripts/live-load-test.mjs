#!/usr/bin/env node
/**
 * Load test of the phone mode (ADR-016) against the real Supabase project.
 *
 *   node scripts/live-load-test.mjs [players=60] [questions=3]
 *
 * Reads NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY from .env.local
 * (or the environment). Creates a real session, makes every simulated player join,
 * send words, vote and answer quiz questions at the same time, checks the results,
 * then deletes the session. Pass: 0 error and answers under ~300 ms.
 */
import fs from "node:fs";
import { createClient } from "@supabase/supabase-js";

function loadEnv() {
  try {
    for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    // No .env.local: rely on the environment.
  }
}

loadEnv();
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) {
  console.error("Manque NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY (.env.local).");
  process.exit(1);
}

const players = Number(process.argv[2] ?? 60);
const questions = Number(process.argv[3] ?? 3);
const supabase = createClient(url, key, { auth: { persistSession: false } });
const errors = [];
const timings = [];

async function rpc(name, args) {
  const start = performance.now();
  const { data, error } = await supabase.rpc(name, args);
  timings.push(performance.now() - start);
  if (error) {
    errors.push(`${name}: ${error.message}`);
    return null;
  }
  return data;
}

const percentile = (values, p) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))] ?? 0;
};

console.log(`Test de charge : ${players} joueurs, ${questions} questions → ${url}`);
const [session] = (await rpc("live_create_session", { p_deck: "load-test" })) ?? [];
if (!session) {
  console.error("Impossible de créer la séance :", errors);
  process.exit(1);
}
const host = { p_session: session.session_id, p_secret: session.host_secret };

const joined = (
  await Promise.all(
    Array.from({ length: players }, (_, index) => rpc("live_join", { p_code: session.code, p_name: `Test ${index + 1}` })),
  )
)
  .map((rows) => rows?.[0])
  .filter(Boolean);
console.log(`Connectés : ${joined.length}/${players}`);

const answerAll = (activity, make) =>
  Promise.all(
    joined.map((player, index) =>
      rpc("live_answer", {
        p_player: player.player_id,
        p_secret: player.player_secret,
        p_activity: activity,
        ...make(index),
      }),
    ),
  );

await rpc("live_host_open", { ...host, p_activity: "load-words", p_kind: "words", p_options: [], p_prompt: "Test", p_correct: null, p_duration: 20 });
await answerAll("load-words", (index) => ({ p_value: ["magie", "peur", "outil", "emploi"][index % 4], p_choice: null }));
const words = await rpc("live_host_results", { ...host, p_activity: "load-words" });
console.log(`Mots reçus : ${words?.words?.reduce((sum, word) => sum + word.count, 0) ?? 0}`);

await rpc("live_host_open", { ...host, p_activity: "load-poll", p_kind: "poll", p_options: ["Peur", "Partagé", "Envie"], p_prompt: "Test", p_correct: null, p_duration: 20 });
await answerAll("load-poll", (index) => ({ p_value: null, p_choice: index % 3 }));
const poll = await rpc("live_host_results", { ...host, p_activity: "load-poll" });
console.log(`Votes reçus : ${poll?.answered ?? 0}`);

for (let q = 0; q < questions; q += 1) {
  const activity = `load-quiz-${q}`;
  await rpc("live_host_open", { ...host, p_activity: activity, p_kind: "quiz", p_options: ["A", "B", "C", "D"], p_prompt: "Test", p_correct: q % 4, p_duration: 20 });
  await answerAll(activity, (index) => ({ p_value: null, p_choice: index % 4 }));
  await rpc("live_host_reveal", { ...host, p_activity: activity });
  const stats = await rpc("live_host_results", { ...host, p_activity: activity });
  console.log(`Question ${q + 1} : ${stats?.answered ?? 0} réponses`);
}

const board = await rpc("live_host_leaderboard", host);
console.log(`Classement : ${board?.length ?? 0} lignes, 1er = ${board?.[0]?.name} (${board?.[0]?.score} pts)`);

await rpc("live_host_delete", host);
console.log(`\nAppels : ${timings.length} · médiane ${percentile(timings, 50).toFixed(0)} ms · p95 ${percentile(timings, 95).toFixed(0)} ms · max ${Math.max(...timings).toFixed(0)} ms`);
console.log(errors.length ? `ERREURS (${errors.length}) :\n${errors.slice(0, 10).join("\n")}` : "0 erreur ✔");
process.exit(errors.length ? 1 : 0);
