"use client";

import {
  Clapperboard,
  ChevronLeft,
  ChevronRight,
  Eye,
  Library,
  EyeOff,
  Maximize,
  MonitorPlay,
  RotateCcw,
  Settings2,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { LiveHostProvider, useLiveHost } from "@/components/live/LiveHost";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useDialog } from "@/components/ui/useDialog";
import { idleSession } from "@/lib/live";
import { LABELS, parseSessionConfig } from "@/lib/session";
import { useDemoMode } from "@/components/demo/useDemoMode";
import { SessionProvider, useSession, type SessionContextValue } from "./SessionContext";
import { clearDeckStore, useDeckStore } from "./useDeckStore";

type DeckProps = {
  deckId: string;
  title: string;
  /** Ordered module ids per format */
  formats: Partial<Record<string, string[]>>;
  children: ReactNode;
};

type Position = { slide: number; step: number };
const START: Position = { slide: 0, step: 0 };

function getSlides(track: HTMLElement | null): HTMLElement[] {
  return track ? Array.from(track.querySelectorAll<HTMLElement>("[data-slide]")) : [];
}

/** Steps of a slide in document order. List items inside [data-step-items] become steps too. */
function getSteps(slide: HTMLElement | undefined): HTMLElement[] {
  if (!slide) return [];
  slide
    .querySelectorAll("[data-step-items] > ul > li, [data-step-items] > ol > li")
    .forEach((item) => item.setAttribute("data-step", ""));
  return Array.from(slide.querySelectorAll<HTMLElement>("[data-step]"));
}

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export function Deck({ deckId, title, formats, children }: DeckProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resolvedTheme, setTheme } = useTheme();
  const trackRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<HTMLDivElement>(null);

  const view = searchParams.get("vue") === "presentateur" ? "presenter" : "audience";
  const config = useMemo(
    () => parseSessionConfig(new URLSearchParams(searchParams.toString()), Object.keys(formats)),
    [searchParams, formats],
  );
  const session = useMemo<SessionContextValue>(
    () => ({
      deckId,
      config,
      view,
      moduleIds: config.modules ?? formats[config.format] ?? [],
    }),
    [deckId, config, view, formats],
  );

  const [position, setPosition] = useDeckStore<Position>(deckId, "position", START);
  const [startedAt, setStartedAt] = useDeckStore<number | null>(deckId, "startedAt", null);
  const [blank, setBlank] = useDeckStore<boolean>(deckId, "blank", false);
  const [, setTotal] = useDeckStore<number>(deckId, "total", 0);

  // Slide count follows the DOM (level/audience/format filters add or remove slides).
  const subscribeTrack = useCallback((onChange: () => void) => {
    const track = trackRef.current;
    if (!track) return () => {};
    const observer = new MutationObserver(onChange);
    observer.observe(track, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  const slideCount = useSyncExternalStore(
    subscribeTrack,
    () => getSlides(trackRef.current).length,
    () => 0,
  );

  // Case library: every [data-case] wrapper and the index of its first slide.
  const casesSnapshot = useSyncExternalStore(
    subscribeTrack,
    () => {
      const track = trackRef.current;
      const slides = getSlides(track);
      return JSON.stringify(
        Array.from(track?.querySelectorAll<HTMLElement>("[data-case]") ?? []).map((element) => ({
          id: element.dataset.case ?? "",
          title: element.dataset.caseTitle ?? "",
          slide: slides.indexOf(element.querySelector<HTMLElement>("[data-slide]") as HTMLElement),
        })),
      );
    },
    () => "[]",
  );
  const caseItems = useMemo<CaseItem[]>(() => JSON.parse(casesSnapshot), [casesSnapshot]);
  const [casesOpen, setCasesOpen] = useState(false);

  const current = Math.max(0, Math.min(position.slide, slideCount - 1));
  const step = current === position.slide ? position.step : 0;

  const next = useCallback(() => {
    const slides = getSlides(trackRef.current);
    if (startedAt === null) setStartedAt(Date.now());
    if (step < getSteps(slides[current]).length) setPosition({ slide: current, step: step + 1 });
    else if (current < slides.length - 1) setPosition({ slide: current + 1, step: 0 });
  }, [current, step, startedAt, setPosition, setStartedAt]);

  const previous = useCallback(() => {
    const slides = getSlides(trackRef.current);
    if (step > 0) setPosition({ slide: current, step: step - 1 });
    else if (current > 0) setPosition({ slide: current - 1, step: getSteps(slides[current - 1]).length });
  }, [current, step, setPosition]);

  const goTo = useCallback((slide: number) => setPosition({ slide, step: 0 }), [setPosition]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  }, []);

  const openPresenter = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("vue", "presentateur");
    window.open(`?${params.toString()}`, `presenter-${deckId}`, "popup,width=1400,height=860");
  }, [searchParams, deckId]);

  const configureHref = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("vue");
    const query = params.toString();
    return `/formations/${deckId}/configurer${query ? `?${query}` : ""}`;
  }, [searchParams, deckId]);

  const { dialog, confirm } = useDialog();
  const resetSession = useCallback(async () => {
    const ok = await confirm({
      title: "Nouvelle session ?",
      message: "Les réponses saisies seront effacées et la présentation reviendra au début.",
      confirmLabel: "Effacer et recommencer",
      danger: true,
    });
    if (ok) clearDeckStore(deckId);
  }, [confirm, deckId]);

  // Slide total, read by the catalogue's "Reprendre" row.
  useEffect(() => {
    if (slideCount > 0) setTotal(slideCount);
  }, [slideCount, setTotal]);

  // Reflect position on the DOM: slide states, numbering, revealed steps, notes.
  useEffect(() => {
    const slides = getSlides(trackRef.current);
    slides.forEach((slide, index) => {
      const state =
        index === current ? "active" : index === current + 1 ? "next" : index < current ? "past" : "hidden";
      slide.dataset.state = state;
      const number = slide.querySelector(".slide-number");
      if (number) number.textContent = String(index + 1);
      slide.inert = index !== current;
      const steps = getSteps(slide);
      steps.forEach((element, stepIndex) => {
        const shown = index < current || (index === current && stepIndex < step);
        element.toggleAttribute("data-shown", shown);
      });
    });

    // Section numbers follow the sequences actually shown in this session.
    trackRef.current?.querySelectorAll("[data-auto-number]").forEach((element, index) => {
      element.textContent = String(index + 1).padStart(2, "0");
    });

    const notes = slides[current]?.querySelector("[data-notes]");
    if (notesRef.current) {
      notesRef.current.replaceChildren(...(notes ? Array.from(notes.cloneNode(true).childNodes) : []));
    }
  }, [current, step, slideCount, view]);

  // Keyboard control (PRD §3).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTypingTarget(event.target)) return;
      if (event.target instanceof Element && event.target.closest("dialog")) return;
      const onButton = event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement;

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          next();
          break;
        case " ":
        case "Enter":
          if (onButton || event.target instanceof HTMLVideoElement) return;
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          previous();
          break;
        case "Home":
        case "r":
        case "R":
          goTo(0);
          break;
        case "End":
          goTo(Math.max(0, slideCount - 1));
          break;
        case "t":
        case "T":
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "b":
        case "B":
          setBlank((value) => !value);
          break;
        case "p":
        case "P":
          openPresenter();
          break;
        case "c":
        case "C":
          if (caseItems.length === 0) return;
          setCasesOpen((open) => !open);
          break;
        case "Escape":
          if (document.fullscreenElement) return;
          router.push(configureHref);
          break;
        default:
          return;
      }
      event.preventDefault();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    next,
    previous,
    goTo,
    slideCount,
    resolvedTheme,
    setTheme,
    toggleFullscreen,
    setBlank,
    openPresenter,
    router,
    configureHref,
    caseItems.length,
  ]);

  // Copy buttons (`[data-copy]`) work through one delegated listener, so they also work in the
  // cloned presenter notes (demo sheets, ADR-019).
  useEffect(() => {
    async function onClick(event: MouseEvent) {
      const button = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-copy]") : null;
      if (!button) return;
      const text = button.getAttribute("data-copy") ?? "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      button.setAttribute("data-copied", "");
      window.setTimeout(() => button.removeAttribute("data-copied"), 1800);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const progress = slideCount > 0 ? ((current + 1) / slideCount) * 100 : 0;
  const counter = `${slideCount > 0 ? current + 1 : 0} / ${slideCount}`;

  return (
    <SessionProvider value={session}>
      <LiveHostProvider deckId={deckId} requested={config.live} view={view}>
      <LiveIdle trackRef={trackRef} current={current} view={view} />
      <div className="deck" data-view={view} data-blank={blank || undefined}>
        {dialog}
        {casesOpen && (
          <CaseMenu
            items={caseItems}
            current={current}
            onGo={(slide) => {
              goTo(slide);
              setCasesOpen(false);
            }}
            onClose={() => setCasesOpen(false)}
          />
        )}
        <div ref={trackRef} className="deck-track" aria-live="off">
          {children}
        </div>

        <p className="sr-only" aria-live="polite">
          Diapositive {counter}
        </p>

        {view === "audience" ? (
          <>
            <div className="deck-progress" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
            <nav className="deck-hud" aria-label="Contrôles de la présentation">
              <HudButton label="Précédente (←)" onClick={previous}>
                <ChevronLeft size={18} />
              </HudButton>
              <span className="deck-hud-counter">{counter}</span>
              <HudButton label="Suivante (→ ou espace)" onClick={next}>
                <ChevronRight size={18} />
              </HudButton>
              <span className="deck-hud-sep" />
              {caseItems.length > 0 && (
                <HudButton label="Bibliothèque de cas (C)" onClick={() => setCasesOpen((open) => !open)}>
                  <Library size={18} />
                </HudButton>
              )}
              <HudButton label="Vue présentateur (P)" onClick={openPresenter}>
                <MonitorPlay size={18} />
              </HudButton>
              <HudButton label="Plein écran (F)" onClick={toggleFullscreen}>
                <Maximize size={18} />
              </HudButton>
              <Link href={configureHref} className="deck-hud-button" aria-label="Configurer la session (Échap)" title="Configurer la session (Échap)">
                <Settings2 size={18} aria-hidden="true" />
              </Link>
            </nav>
          </>
        ) : (
          <PresenterPanel
            title={title}
            counter={counter}
            notesRef={notesRef}
            startedAt={startedAt}
            blank={blank}
            summary={[
              LABELS.level[config.level],
              config.audience ? LABELS.audience[config.audience] : "Tous publics",
              LABELS.format[config.format],
            ]}
            hasCases={caseItems.length > 0}
            onToggleCases={() => setCasesOpen((open) => !open)}
            onPrevious={previous}
            onNext={next}
            onToggleBlank={() => setBlank((value) => !value)}
            onReset={resetSession}
            onRestartClock={() => setStartedAt(Date.now())}
          />
        )}
      </div>
      </LiveHostProvider>
    </SessionProvider>
  );
}

/** Phones show « regardez l'écran » when the projected slide has no phone activity. */
function LiveIdle({
  trackRef,
  current,
  view,
}: {
  trackRef: React.RefObject<HTMLDivElement | null>;
  current: number;
  view: "audience" | "presenter";
}) {
  const { on, session } = useLiveHost();
  useEffect(() => {
    if (!on || !session || view !== "audience") return;
    const slide = getSlides(trackRef.current)[current];
    if (slide && !slide.querySelector("[data-live-open]")) idleSession(session).catch(() => {});
  }, [on, session, view, current, trackRef]);
  return null;
}

type CaseItem = { id: string; title: string; slide: number };

/** « Bibliothèque de cas »: jump straight to any case chosen for this session. */
function CaseMenu({
  items,
  current,
  onGo,
  onClose,
}: {
  items: CaseItem[];
  current: number;
  onGo: (slide: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  // The case being played = the last one starting at or before the current slide.
  const playing = items.reduce((found, item) => (item.slide <= current && item.slide >= 0 ? item.id : found), "");
  return (
    <div className="case-menu" role="dialog" aria-label="Bibliothèque de cas" ref={ref}>
      <p className="case-menu-title">Bibliothèque de cas</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => onGo(item.slide)} aria-current={item.id === playing ? "true" : undefined}>
              {item.title}
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="case-menu-close" onClick={onClose}>
        Fermer (Échap)
      </button>
    </div>
  );
}

function HudButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="deck-hud-button" aria-label={label} title={label} onClick={onClick}>
      <span aria-hidden="true" className="contents">
        {children}
      </span>
    </button>
  );
}

type PresenterPanelProps = {
  title: string;
  counter: string;
  notesRef: React.RefObject<HTMLDivElement | null>;
  startedAt: number | null;
  blank: boolean;
  summary: string[];
  hasCases: boolean;
  onToggleCases: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggleBlank: () => void;
  onReset: () => void;
  onRestartClock: () => void;
};

function PresenterPanel({
  title,
  counter,
  notesRef,
  startedAt,
  blank,
  summary,
  hasCases,
  onToggleCases,
  onPrevious,
  onNext,
  onToggleBlank,
  onReset,
  onRestartClock,
}: PresenterPanelProps) {
  return (
    <>
      <section className="presenter-notes" aria-label="Notes de l'orateur">
        <p className="type-eyebrow mb-3 text-text-muted">Notes</p>
        <div ref={notesRef} className="presenter-notes-body" />
      </section>
      <div className="presenter-bar">
        <div className="min-w-0">
          <p className="truncate font-semibold">{title}</p>
          <p className="text-sm text-text-muted">{summary.join(" · ")}</p>
        </div>
        <Clock startedAt={startedAt} onRestart={onRestartClock} />
        <LiveStatus />
        <DemoModeSwitch />
        <div className="flex items-center gap-2">
          <button type="button" className="presenter-button" onClick={onPrevious} aria-label="Précédente">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="min-w-20 text-center font-mono tabular-nums">{counter}</span>
          <button type="button" className="presenter-button" onClick={onNext} aria-label="Suivante">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          {hasCases && (
            <button type="button" className="presenter-button" onClick={onToggleCases} title="Bibliothèque de cas (C)">
              <Library size={18} aria-hidden="true" />
              <span>Cas</span>
            </button>
          )}
          <button
            type="button"
            className="presenter-button"
            onClick={onToggleBlank}
            aria-pressed={blank}
            title="Masquer l'écran projeté (B)"
          >
            {blank ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            <span>{blank ? "Écran masqué" : "Écran visible"}</span>
          </button>
          <button type="button" className="presenter-button" onClick={onReset} title="Nouvelle session">
            <RotateCcw size={18} aria-hidden="true" />
            <span>Nouvelle session</span>
          </button>
          <ThemeToggle compact />
        </div>
      </div>
    </>
  );
}

function Clock({ startedAt, onRestart }: { startedAt: number | null; onRestart: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const elapsed = startedAt === null ? 0 : Math.max(0, Math.floor((now - startedAt) / 1000));
  const minutes = Math.floor(elapsed / 60);
  const seconds = String(elapsed % 60).padStart(2, "0");

  return (
    <button type="button" className="presenter-clock" onClick={onRestart} title="Relancer le chronomètre">
      <span className="font-mono text-2xl tabular-nums">
        {minutes}:{seconds}
      </span>
      <span className="text-xs text-text-muted">{startedAt === null ? "démarre à la 1re avance" : "écoulé"}</span>
    </button>
  );
}

/** Presenter bar: every demo live or every demo recorded, in one click (ADR-020). */
function DemoModeSwitch() {
  const { deckId } = useSession();
  const { all, setAll } = useDemoMode(deckId);
  return (
    <button
      type="button"
      className="presenter-button"
      aria-pressed={all === "video"}
      onClick={() => setAll(all === "video" ? "direct" : "video")}
      title="Toutes les démos : en direct ou enregistrées"
    >
      <Clapperboard size={18} aria-hidden="true" />
      <span>{all === "video" ? "Démos : enregistrées" : "Démos : en direct"}</span>
    </button>
  );
}

/** Phone mode status in the presenter bar: session code, and a way to start fresh. */
function LiveStatus() {
  const { on, session, error, renew } = useLiveHost();
  if (!on) return null;
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-text-muted">Téléphones</span>
      <span className="font-mono font-semibold tracking-widest">{error ? "indisponible" : (session?.code ?? "…")}</span>
      <button type="button" className="presenter-button" onClick={() => void renew()} title="Nouveau code (efface les réponses des téléphones)">
        Nouveau code
      </button>
    </div>
  );
}
