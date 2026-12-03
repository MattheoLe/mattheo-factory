"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Logotype, SignalDot } from "@/components/brand";
import {
  fetchMyResult,
  fetchSessionState,
  getLiveClient,
  isLiveConfigured,
  joinSession,
  sendAnswer,
  serverClockOffset,
  type LivePlayer,
  type MyResult,
  type SessionState,
} from "@/lib/live";

const POLL_MS = 3000;

function storageGet<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function storageSet(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode: the page still works, it just forgets on reload.
  }
}

const buttonClass =
  "w-full rounded-card border border-border bg-surface px-5 py-4 text-left text-lg font-semibold hover:border-primary disabled:opacity-60";
const primaryClass =
  "w-full rounded-pill bg-primary px-6 py-4 text-lg font-semibold text-on-primary disabled:opacity-60";
const fieldClass = "w-full rounded-card border border-border bg-surface px-4 py-4 text-lg text-text";

export function PlayClient() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState(() => (searchParams.get("code") ?? "").toUpperCase());
  // Resume after a reload (same code on the same phone). Rendered on the client only
  // (useSearchParams under Suspense), so reading storage here is safe.
  const [player, setPlayer] = useState<LivePlayer | null>(() =>
    code ? storageGet<LivePlayer>(`live-player:${code}`) : null,
  );
  const [state, setState] = useState<SessionState | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Follow the projected activity: realtime, plus a slow refresh as a safety net.
  useEffect(() => {
    if (!player) return;
    let cancelled = false;
    const load = () =>
      fetchSessionState(player.sessionId)
        .then((value) => {
          if (cancelled) return;
          if (!value) {
            setError("Cette séance est terminée.");
            setPlayer(null);
            return;
          }
          setState(value);
        })
        .catch(() => {});
    load();
    const timer = window.setInterval(load, POLL_MS);
    const supabase = getLiveClient();
    const channel = supabase
      ?.channel(`live-${player.sessionId}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "live_sessions", filter: `id=eq.${player.sessionId}` },
        (payload) => {
          if (!cancelled) setState(payload.new as SessionState);
        },
      )
      .subscribe();
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      if (supabase && channel) void supabase.removeChannel(channel);
    };
  }, [player]);

  if (!isLiveConfigured()) {
    return (
      <Shell>
        <p className="text-lg">Le mode téléphone n&apos;est pas encore activé sur ce site.</p>
      </Shell>
    );
  }

  if (!player) {
    return (
      <Shell>
        <JoinForm
          code={code}
          error={error}
          onJoined={(joined) => {
            storageSet(`live-player:${joined.code}`, joined);
            setCode(joined.code);
            setError(null);
            setPlayer(joined);
          }}
        />
      </Shell>
    );
  }

  return (
    <Shell name={player.name}>
      {!state?.activity_id || !state.activity_kind ? (
        <Waiting />
      ) : (
        <Activity key={state.activity_id} player={player} state={state} />
      )}
    </Shell>
  );
}

function Shell({ name, children }: { name?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col gap-8 px-4 py-6">
      <header className="flex items-center justify-between">
        <Logotype size="sm" className="text-lg" />
        {name && <span className="rounded-pill border border-border px-3 py-1 text-sm">{name}</span>}
      </header>
      <main className="grid gap-6">{children}</main>
    </div>
  );
}

function JoinForm({ code: initialCode, error: initialError, onJoined }: {
  code: string;
  error: string | null;
  onJoined: (player: LivePlayer) => void;
}) {
  const [code, setCode] = useState(initialCode);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const joined = await joinSession(code.trim().toUpperCase(), name.trim());
      onJoined({ ...joined, code: code.trim().toUpperCase(), name: name.trim() || "Anonyme" });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Connexion impossible");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <h1 className="type-display text-3xl">On participe<span className="text-accent">.</span></h1>
      <label className="grid gap-2">
        <span className="type-eyebrow text-text-muted">Code affiché à l&apos;écran</span>
        <input
          className={`${fieldClass} font-mono uppercase tracking-widest`}
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          maxLength={6}
          autoComplete="off"
          required
        />
      </label>
      <label className="grid gap-2">
        <span className="type-eyebrow text-text-muted">Votre pseudo (pour le classement)</span>
        <input
          className={fieldClass}
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={20}
          placeholder="ex. Camille"
          autoComplete="nickname"
        />
      </label>
      <p className="text-sm text-text-muted">Anonyme : seul ce pseudo et vos réponses sont enregistrés, pendant 7 jours au plus.</p>
      {error && <p className="font-semibold">{error}</p>}
      <button type="submit" className={primaryClass} disabled={busy || code.length < 6}>
        {busy ? "Connexion…" : "Rejoindre"}
      </button>
    </form>
  );
}

function Waiting() {
  return (
    <div className="grid gap-3 py-16 text-center">
      <p className="type-display text-2xl">Regardez l&apos;écran<span className="text-accent">.</span></p>
      <p className="text-text-muted">La prochaine question arrive ici toute seule.</p>
    </div>
  );
}

function Activity({ player, state }: { player: LivePlayer; state: SessionState }) {
  const activityId = state.activity_id ?? "";
  const answeredKey = `live-answered:${player.id}:${activityId}`;
  const [answered, setAnswered] = useState<number[] | string[]>(() => storageGet<string[]>(answeredKey) ?? []);
  const [message, setMessage] = useState<string | null>(null);

  const remember = useCallback(
    (value: number | string) => {
      setAnswered((list) => {
        const next = [...(list as (string | number)[]), value] as string[];
        storageSet(answeredKey, next);
        return next;
      });
    },
    [answeredKey],
  );

  const submit = useCallback(
    async (answer: { value?: string; choice?: number }) => {
      setMessage(null);
      try {
        const result = await sendAnswer(player, activityId, answer);
        if (result.accepted) {
          remember(answer.value ?? answer.choice ?? "");
          return true;
        }
        setMessage(
          {
            closed: "Les réponses sont fermées.",
            late: "Trop tard, le temps est écoulé.",
            limit: "3 mots maximum.",
            duplicate: "Mot déjà envoyé.",
            already: "Vous avez déjà répondu.",
          }[result.reason ?? ""] ?? "Réponse refusée.",
        );
      } catch {
        setMessage("Réseau indisponible, réessayez.");
      }
      return false;
    },
    [player, activityId, remember],
  );

  return (
    <section className="grid gap-5">
      {state.prompt && <h1 className="type-display text-2xl">{state.prompt}</h1>}
      {state.activity_kind === "words" && <WordsForm sent={answered as string[]} onSend={(value) => submit({ value })} />}
      {state.activity_kind === "poll" && (
        <Choices options={state.options} chosen={answered as number[]} disabled={!state.accepting} onChoose={(choice) => submit({ choice })} />
      )}
      {state.activity_kind === "quiz" && (
        <QuizAnswer player={player} state={state} chosen={answered as number[]} onChoose={(choice) => submit({ choice })} />
      )}
      {message && <p className="font-semibold">{message}</p>}
    </section>
  );
}

function WordsForm({ sent, onSend }: { sent: string[]; onSend: (value: string) => Promise<boolean> }) {
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const done = sent.length >= 3;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    setBusy(true);
    if (await onSend(draft.trim())) setDraft("");
    setBusy(false);
  }

  return (
    <div className="grid gap-4">
      {!done && (
        <form onSubmit={submit} className="grid gap-3">
          <input
            className={fieldClass}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={30}
            placeholder="Un mot ou une courte expression"
            autoComplete="off"
            enterKeyHint="send"
          />
          <button type="submit" className={primaryClass} disabled={busy || !draft.trim()}>
            Envoyer ({sent.length}/3)
          </button>
        </form>
      )}
      {sent.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {sent.map((word) => (
            <li key={word} className="rounded-pill border border-border px-3 py-1">
              {word}
            </li>
          ))}
        </ul>
      )}
      {done && <Sent text="Merci ! Vos mots s'affichent à l'écran." />}
    </div>
  );
}

function Choices({ options, chosen, disabled, onChoose, letters = false }: {
  options: string[];
  chosen: number[];
  disabled: boolean;
  onChoose: (choice: number) => void;
  letters?: boolean;
}) {
  if (chosen.length > 0) {
    return <Sent text={`Réponse envoyée : ${letters ? `${String.fromCharCode(65 + chosen[0]!)} · ` : ""}${options[chosen[0]!] ?? ""}`} />;
  }
  return (
    <ol className="grid gap-3">
      {options.map((option, index) => (
        <li key={option}>
          <button type="button" className={buttonClass} disabled={disabled} onClick={() => onChoose(index)}>
            {letters && <span className="mr-3 font-mono text-text-muted">{String.fromCharCode(65 + index)}</span>}
            {option}
          </button>
        </li>
      ))}
    </ol>
  );
}

function QuizAnswer({ player, state, chosen, onChoose }: {
  player: LivePlayer;
  state: SessionState;
  chosen: number[];
  onChoose: (choice: number) => void;
}) {
  const [offset, setOffset] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [result, setResult] = useState<MyResult | null>(null);

  useEffect(() => {
    serverClockOffset().then(setOffset).catch(() => {});
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!state.revealed) return;
    fetchMyResult(player).then(setResult).catch(() => {});
  }, [state.revealed, player]);

  if (state.revealed) {
    if (!result?.ready) return <Waiting />;
    return (
      <div className="grid gap-3 rounded-card border border-border bg-surface p-6 text-center">
        <p className="type-display text-3xl">
          {result.correct ? "Bonne réponse" : result.answered ? "Raté" : "Pas de réponse"}
          <span className="text-accent">{result.correct ? " !" : "."}</span>
        </p>
        {!result.correct && (
          <p className="text-text-muted">
            La bonne réponse : {String.fromCharCode(65 + result.right)} · {state.options[result.right]}
          </p>
        )}
        {result.correct && <p className="text-lg font-semibold">+{result.points} points</p>}
        <p className="text-text-muted">
          {result.score} points · {result.rank}
          {result.rank === 1 ? "er" : "e"} sur {result.total}
        </p>
      </div>
    );
  }

  const started = state.started_at ? new Date(state.started_at).getTime() : now;
  const left = Math.max(0, Math.ceil((started + state.duration * 1000 - (now + offset)) / 1000));
  return (
    <div className="grid gap-4">
      {chosen.length === 0 && (
        <p className="flex items-center gap-2 text-lg font-semibold">
          <SignalDot size="sm" /> {left > 0 ? `${left} s` : "Temps écoulé"}
        </p>
      )}
      <Choices options={state.options} chosen={chosen} disabled={!state.accepting || left === 0} onChoose={onChoose} letters />
      {chosen.length > 0 && <p className="text-text-muted">Plus vous répondez vite, plus vous gagnez de points. Résultat à l&apos;écran.</p>}
    </div>
  );
}

function Sent({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-2 rounded-card border border-border bg-surface p-5 text-lg font-semibold">
      <SignalDot size="sm" /> {text}
    </p>
  );
}
