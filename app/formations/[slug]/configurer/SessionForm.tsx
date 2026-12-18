"use client";

import { ArrowDown, ArrowUp, Check, Copy, MonitorPlay, Play, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { clearDeckStore } from "@/components/presenter/useDeckStore";
import { useDialog } from "@/components/ui/useDialog";
import {
  CASES,
  CASE_FORMATIONS,
  CASE_MODULE,
  DEFAULT_CASES,
  DELEGATION_LABEL,
  cleanCases,
  libraryMinutes,
} from "@/lib/cases";
import { isLiveConfigured } from "@/lib/live";
import {
  FORMATS,
  LABELS,
  parseSessionConfig,
  sessionSearch,
  type Audience,
  type Format,
  type Level,
} from "@/lib/session";

type ModuleInfo = {
  id: string;
  title: string;
  duration: number;
  durations: Partial<Record<Format, number>>;
  levels: Level[] | null;
  kind: string;
};

type SessionFormProps = {
  slug: string;
  levels: Level[];
  audiences: Audience[];
  formats: Partial<Record<Format, string[]>>;
  modules: ModuleInfo[];
};

const fieldClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-text hover:border-primary";

export function SessionForm({ slug, levels, audiences, formats, modules }: SessionFormProps) {
  const searchParams = useSearchParams();
  const availableFormats = FORMATS.filter((format) => formats[format]);
  const initial = parseSessionConfig(new URLSearchParams(searchParams.toString()), availableFormats);

  const [level, setLevel] = useState<Level>(initial.level);
  const [audience, setAudience] = useState<Audience | null>(initial.audience);
  const [format, setFormat] = useState<Format>(initial.format);
  const [live, setLive] = useState(initial.live);
  const liveReady = isLiveConfigured();
  const hasCases = (CASE_FORMATIONS as readonly string[]).includes(slug);
  // Case library: ordered ids of the cases played (default: all, in the day's order).
  const [chosen, setChosen] = useState<string[]>(() => cleanCases(initial.cases ?? DEFAULT_CASES));
  const [copied, setCopied] = useState(false);
  const { dialog, confirm } = useDialog();
  // Sequences unticked by the trainer (kept across format changes).
  const [skipped, setSkipped] = useState<string[]>(() =>
    initial.modules ? (formats[initial.format] ?? []).filter((id) => !initial.modules?.includes(id)) : [],
  );

  const available = useMemo(() => {
    const ids = formats[format] ?? [];
    return modules.filter((module) => ids.includes(module.id) && (!module.levels || module.levels.includes(level)));
  }, [formats, format, modules, level]);
  const libraryOff = hasCases && chosen.length === 0;
  const included = available.filter(
    (module) => !skipped.includes(module.id) && !(libraryOff && module.id === CASE_MODULE),
  );
  const durationOf = (module: ModuleInfo) =>
    hasCases && module.id === CASE_MODULE ? libraryMinutes(chosen) : (module.durations[format] ?? module.duration);
  const total = included.reduce((sum, module) => sum + durationOf(module), 0);

  const formatIds = formats[format] ?? [];
  const skippedAll = libraryOff ? [...skipped, CASE_MODULE] : skipped;
  const hasSkipped = formatIds.some((id) => skippedAll.includes(id));
  const customCases = hasCases && (chosen.length !== DEFAULT_CASES.length || chosen.some((id, i) => id !== DEFAULT_CASES[i]));
  const search = sessionSearch({
    level,
    audience,
    format,
    modules: hasSkipped ? formatIds.filter((id) => !skippedAll.includes(id)) : null,
    live: live && liveReady,
    cases: customCases && chosen.length > 0 ? chosen : null,
  });
  const sessionHref = `/formations/${slug}/session?${search}`;

  const toggleCase = (id: string) =>
    setChosen((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  const moveCase = (id: string, delta: -1 | 1) =>
    setChosen((list) => {
      const index = list.indexOf(id);
      const target = index + delta;
      if (index < 0 || target < 0 || target >= list.length) return list;
      const next = [...list];
      [next[index], next[target]] = [next[target]!, next[index]!];
      return next;
    });

  const toggle = (id: string) =>
    setSkipped((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  async function copyLink() {
    await navigator.clipboard.writeText(new URL(sessionHref, window.location.origin).toString());
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function openPresenter() {
    window.open(`${sessionHref}&vue=presentateur`, `presenter-${slug}`, "popup,width=1400,height=860");
  }

  async function reset() {
    const ok = await confirm({
      title: "Effacer les réponses ?",
      message: "Les réponses saisies lors de la dernière session (nuages de mots, sondages) seront supprimées.",
      confirmLabel: "Effacer",
      danger: true,
    });
    if (ok) clearDeckStore(slug);
  }

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      {dialog}
      <form className="grid content-start gap-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-2">
          <label htmlFor="level" className="type-eyebrow text-text-muted">
            Niveau
          </label>
          <select id="level" className={fieldClass} value={level} onChange={(e) => setLevel(e.target.value as Level)}>
            {levels.map((value) => (
              <option key={value} value={value}>
                {LABELS.level[value]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2">
          <label htmlFor="audience" className="type-eyebrow text-text-muted">
            Public
          </label>
          <select
            id="audience"
            className={fieldClass}
            value={audience ?? ""}
            onChange={(e) => setAudience((e.target.value || null) as Audience | null)}
          >
            <option value="">Tous publics</option>
            {audiences.map((value) => (
              <option key={value} value={value}>
                {LABELS.audience[value]}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="grid gap-2">
          <legend className="type-eyebrow mb-2 text-text-muted">Format</legend>
          <div className="flex flex-wrap gap-2">
            {availableFormats.map((value) => (
              <label
                key={value}
                className="cursor-pointer rounded-pill border border-border bg-surface px-4 py-2 font-medium has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-on-primary has-[:focus-visible]:outline-2"
              >
                <input
                  type="radio"
                  name="format"
                  value={value}
                  checked={format === value}
                  onChange={() => setFormat(value)}
                  className="sr-only"
                />
                {LABELS.format[value]}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70">
          <input
            type="checkbox"
            className="mt-1 size-5"
            checked={live && liveReady}
            disabled={!liveReady}
            onChange={(event) => setLive(event.target.checked)}
          />
          <span>
            <span className="font-semibold">Réponses par téléphone</span>
            <span className="block text-sm text-text-muted">
              {liveReady
                ? "QR code sur les nuages de mots, sondages et quiz, résultats en direct, classement. Le mode salle reste disponible."
                : "Pas encore configuré : il faut un projet Supabase (voir docs/LIVE.md)."}
            </span>
          </span>
        </label>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={sessionHref}
            className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-semibold text-on-primary no-underline"
          >
            <Play size={18} aria-hidden="true" />
            Lancer la session
          </Link>
          <button
            type="button"
            onClick={openPresenter}
            className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-5 py-3 font-semibold"
          >
            <MonitorPlay size={18} aria-hidden="true" />
            Vue présentateur
          </button>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-5 py-3 font-semibold"
          >
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            {copied ? "Lien copié" : "Copier le lien"}
          </button>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex w-fit items-center gap-2 text-sm text-text-muted hover:text-text"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Effacer les réponses de la dernière session
        </button>
      </form>

      <section aria-labelledby="plan-title" className="rounded-card border border-border bg-surface p-6">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="plan-title" className="type-subtitle text-xl">
            Déroulé
          </h2>
          <p className="text-sm text-text-muted">
            {included.length} séquences · {Math.floor(total / 60)} h {String(total % 60).padStart(2, "0")}
          </p>
        </div>
        <ol className="grid gap-1">
          {available.map((module) => {
            const checked = !skipped.includes(module.id);
            return (
              <li key={module.id}>
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-surface-2 ${
                    checked ? "" : "text-text-muted line-through"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(module.id)}
                    className="size-4 accent-primary"
                  />
                  <span className="font-mono text-xs text-text-muted no-underline">{module.id}</span>
                  <span className="flex-1">{module.title}</span>
                  <span className="text-sm tabular-nums text-text-muted">{durationOf(module)} min</span>
                </label>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-xs text-text-muted">Décochez une séquence pour la retirer de cette session.</p>
        <p className="mt-6 border-t border-border pt-4 text-sm text-text-muted">
          En session : <kbd>→</kbd> / <kbd>espace</kbd> avancer · <kbd>←</kbd> reculer · <kbd>R</kbd> revenir au début · <kbd>P</kbd> vue présentateur · <kbd>C</kbd> bibliothèque de cas ·{" "}
          <kbd>F</kbd> plein écran · <kbd>T</kbd> thème · <kbd>B</kbd> masquer l&apos;écran · <kbd>Échap</kbd> revenir ici
        </p>
      </section>

      {hasCases && (
        <section aria-labelledby="cases-title" className="rounded-card border border-border bg-surface p-6 lg:col-span-2">
          <div className="mb-1 flex items-baseline justify-between gap-4">
            <h2 id="cases-title" className="type-subtitle text-xl">
              Cas du jour
            </h2>
            <p className="text-sm text-text-muted">
              {chosen.length} cas · {libraryMinutes(chosen)} min pause comprise
            </p>
          </div>
          <p className="mb-4 text-sm text-text-muted">
            Cochez les cas à jouer, puis réglez leur ordre. La séance ne contient que ceux-là ; en séance, la touche C
            ouvre la bibliothèque pour aller directement à l&apos;un d&apos;eux.
          </p>
          {libraryOff && (
            <p className="mb-3 rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">
              Aucun cas choisi : la séquence « Les cas du jour » est retirée de la session.
            </p>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="type-eyebrow mb-2 text-text-muted">Bibliothèque</h3>
              <ul className="grid gap-1">
                {CASES.map((item) => (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-surface-2">
                      <input
                        type="checkbox"
                        className="size-4 accent-primary"
                        checked={chosen.includes(item.id)}
                        onChange={() => toggleCase(item.id)}
                      />
                      <span className="flex-1">
                        {item.title}
                        <span className="block text-xs text-text-muted">{DELEGATION_LABEL[item.delegation]}</span>
                      </span>
                      <span className="text-sm tabular-nums text-text-muted">{item.minutes} min</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="type-eyebrow mb-2 text-text-muted">Ordre dans la séance</h3>
              <ol className="grid list-decimal gap-1 pl-6">
                {chosen.map((id, index) => (
                  <li key={id} className="pl-1">
                    <span className="flex items-center gap-2">
                      <span className="flex-1">{CASES.find((item) => item.id === id)?.title}</span>
                      <button
                        type="button"
                        onClick={() => moveCase(id, -1)}
                        disabled={index === 0}
                        aria-label="Monter"
                        className="rounded-md border border-border p-1 disabled:opacity-30"
                      >
                        <ArrowUp size={14} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCase(id, 1)}
                        disabled={index === chosen.length - 1}
                        aria-label="Descendre"
                        className="rounded-md border border-border p-1 disabled:opacity-30"
                      >
                        <ArrowDown size={14} aria-hidden="true" />
                      </button>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
