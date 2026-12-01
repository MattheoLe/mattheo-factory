"use client";

import { Check, ClipboardCopy, List, MessageSquarePlus, Trash2, X } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Review overlay: click anywhere on the page to attach a comment to the exact
 * element, then copy every comment as a ready-to-paste prompt for Claude.
 * Local only (localStorage), no backend (ADR-001). Shown in dev, or in a build
 * with NEXT_PUBLIC_FEEDBACK=1.
 */

const STORAGE_KEY = "bt-feedback-v1";
const ENABLED = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_FEEDBACK === "1";

type FeedbackItem = {
  id: string;
  text: string;
  createdAt: number;
  /** Path + query, without the transient `vue` presenter flag noise kept as is. */
  url: string;
  path: string;
  selector: string;
  elementText: string;
  /** Click position inside the element, in % (0–100). */
  rel: { x: number; y: number };
  module?: string;
  slide?: { index: number; total: number; title: string; layout: string; step?: string };
  theme: string;
  viewport: string;
};

type Draft = { x: number; y: number; target: Element; rel: { x: number; y: number } };

const listeners = new Set<() => void>();
let cache: FeedbackItem[] | null = null;

function readStore(): FeedbackItem[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as FeedbackItem[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function writeStore(items: FeedbackItem[]) {
  cache = items;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage full or blocked: keep the in-memory copy */
  }
  listeners.forEach((listener) => listener());
}

const EMPTY: FeedbackItem[] = [];
function useFeedbackStore() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      const onStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
          cache = null;
          listener();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    readStore,
    () => EMPTY,
  );
}

function isOverlay(element: Element | null) {
  return !!element?.closest("[data-feedback-ui]");
}

function shortText(value: string | null | undefined, max = 90) {
  const clean = (value ?? "").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

/** Short, human-readable CSS-like path (tag.class:nth-of-type), up to the slide or <main>. */
function describe(element: Element): string {
  const parts: string[] = [];
  let node: Element | null = element;
  while (node && node !== document.body && !node.hasAttribute("data-slide") && parts.length < 5) {
    let part = node.tagName.toLowerCase();
    const classes = Array.from(node.classList)
      .filter((name) => !/^(?:css|jsx|__)|\d{3,}/.test(name))
      .slice(0, 2);
    if (classes.length) part += `.${classes.join(".")}`;
    const parent: Element | null = node.parentElement;
    if (parent) {
      const sameTag = Array.from(parent.children).filter((child) => child.tagName === node!.tagName);
      if (sameTag.length > 1) part += `:nth-of-type(${sameTag.indexOf(node) + 1})`;
    }
    parts.unshift(part);
    if (node.tagName === "MAIN" || node.id) break;
    node = parent;
  }
  return parts.join(" > ");
}

function slideInfo(element: Element): Pick<FeedbackItem, "module" | "slide"> {
  const slide = element.closest<HTMLElement>("[data-slide]");
  const moduleId = element.closest<HTMLElement>("[data-module]")?.dataset.module;
  if (!slide) return { module: moduleId };
  const slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]"));
  const steps = Array.from(slide.querySelectorAll("[data-step]"));
  const shown = steps.filter((step) => step.hasAttribute("data-shown")).length;
  return {
    module: moduleId,
    slide: {
      index: slides.indexOf(slide) + 1,
      total: slides.length,
      title: shortText(slide.querySelector('[class*="s-title"], h1, h2, h3')?.textContent, 80),
      layout: slide.dataset.layout ?? "default",
      step: steps.length ? `${shown}/${steps.length} étapes révélées` : undefined,
    },
  };
}

/** Pick the deepest visible element under the pointer, ignoring the overlay itself. */
function pick(x: number, y: number): Element | null {
  const stack = document.elementsFromPoint(x, y);
  return stack.find((element) => !isOverlay(element) && element !== document.documentElement) ?? null;
}

function isShown(element: Element) {
  const slide = element.closest<HTMLElement>("[data-slide]");
  if (slide && slide.dataset.state && slide.dataset.state !== "active") return false;
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function formatForClaude(items: FeedbackItem[]): string {
  const lines: string[] = [
    "Voici mes retours sur le site, relevés directement sur la page. Chaque retour indique l'endroit exact (page, séquence, slide, élément) et le correctif attendu.",
    "Lis d'abord CLAUDE.md et les docs, propose un plan court avant de modifier, puis applique les correctifs et mets à jour docs/PROGRESS.md.",
    "",
  ];
  items.forEach((item, index) => {
    lines.push(`### ${index + 1}. ${item.text.replace(/\n+/g, "\n   ")}`);
    lines.push(`- Page : ${item.url}`);
    if (item.module) lines.push(`- Séquence (module) : ${item.module}`);
    if (item.slide) {
      lines.push(
        `- Slide : ${item.slide.index}/${item.slide.total}${item.slide.title ? ` « ${item.slide.title} »` : ""} (mise en page ${item.slide.layout}${item.slide.step ? `, ${item.slide.step}` : ""})`,
      );
    }
    lines.push(
      `- Élément : ${item.selector ? `\`${item.selector}\`` : "la slide entière"}${item.slide ? ` (dans la slide ${item.slide.index})` : ""}`,
    );
    if (item.elementText) lines.push(`- Texte de l'élément : « ${item.elementText} »`);
    lines.push(`- Point cliqué : ${Math.round(item.rel.x)} % depuis la gauche, ${Math.round(item.rel.y)} % depuis le haut de l'élément`);
    lines.push(`- Contexte : thème ${item.theme}, fenêtre ${item.viewport}`);
    lines.push("");
  });
  return lines.join("\n").trimEnd();
}

export function FeedbackOverlay() {
  if (!ENABLED) return null;
  return <Overlay />;
}

function Overlay() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const items = useFeedbackStore();
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState<DOMRect | null>(null);
  const [pins, setPins] = useState<{ id: string; n: number; x: number; y: number }[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const closeDraft = useCallback(() => {
    setDraft(null);
    setText("");
  }, []);

  // Alt+C toggles comment mode.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey && (event.key === "c" || event.key === "C")) {
        event.preventDefault();
        setActive((value) => !value);
      }
      if (event.key === "Escape" && active && !draft) setActive(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, draft]);

  // Comment mode: highlight the hovered element and capture the click.
  useEffect(() => {
    if (!active) return;
    document.documentElement.setAttribute("data-feedback-mode", "");

    function onMove(event: PointerEvent) {
      if (draft) return;
      const target = pick(event.clientX, event.clientY);
      setHover(target ? target.getBoundingClientRect() : null);
    }
    function onClick(event: MouseEvent) {
      if (isOverlay(event.target as Element)) return;
      event.preventDefault();
      event.stopPropagation();
      const target = pick(event.clientX, event.clientY);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      setDraft({
        x: event.clientX,
        y: event.clientY,
        target,
        rel: {
          x: rect.width ? ((event.clientX - rect.left) / rect.width) * 100 : 0,
          y: rect.height ? ((event.clientY - rect.top) / rect.height) * 100 : 0,
        },
      });
      setText("");
    }
    function block(event: Event) {
      if (!isOverlay(event.target as Element)) event.stopPropagation();
    }

    window.addEventListener("pointermove", onMove, true);
    window.addEventListener("click", onClick, true);
    window.addEventListener("pointerdown", block, true);
    window.addEventListener("mousedown", block, true);
    window.addEventListener("mouseup", block, true);
    return () => {
      document.documentElement.removeAttribute("data-feedback-mode");
      window.removeEventListener("pointermove", onMove, true);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pointerdown", block, true);
      window.removeEventListener("mousedown", block, true);
      window.removeEventListener("mouseup", block, true);
      setHover(null);
    };
  }, [active, draft]);

  useEffect(() => {
    if (draft) textareaRef.current?.focus();
  }, [draft]);

  // Pins: re-resolve each comment of this page against the live DOM.
  useEffect(() => {
    function update() {
      const next: { id: string; n: number; x: number; y: number }[] = [];
      items.forEach((item, index) => {
        if (item.path !== pathname) return;
        let element: Element | null = null;
        try {
          // Selectors are relative to the slide they were taken in.
          const root: ParentNode | null = item.slide
            ? (document.querySelectorAll("[data-slide]")[item.slide.index - 1] ?? null)
            : document;
          if (root) {
            element = item.selector ? root.querySelector(item.selector) : root instanceof Element ? root : null;
          }
        } catch {
          element = null;
        }
        if (!element || !isShown(element)) return;
        const rect = element.getBoundingClientRect();
        next.push({
          id: item.id,
          n: index + 1,
          x: rect.left + (rect.width * item.rel.x) / 100,
          y: rect.top + (rect.height * item.rel.y) / 100,
        });
      });
      setPins((previous) =>
        previous.length === next.length && previous.every((pin, i) => pin.id === next[i]?.id && pin.x === next[i]?.x && pin.y === next[i]?.y)
          ? previous
          : next,
      );
    }
    update();
    const timer = window.setInterval(update, 400);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [items, pathname]);

  function save() {
    if (!draft || !text.trim()) return;
    const item: FeedbackItem = {
      id: crypto.randomUUID(),
      text: text.trim(),
      createdAt: Date.now(),
      url: `${window.location.pathname}${window.location.search}`,
      path: window.location.pathname,
      selector: describe(draft.target),
      elementText: shortText(draft.target.textContent),
      rel: draft.rel,
      ...slideInfo(draft.target),
      theme: resolvedTheme === "dark" ? "sombre" : "clair",
      viewport: `${window.innerWidth}×${window.innerHeight}`,
    };
    writeStore([...readStore(), item]);
    closeDraft();
  }

  async function copy() {
    const output = formatForClaude(readStore());
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      const area = document.createElement("textarea");
      area.value = output;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function remove(id: string) {
    writeStore(readStore().filter((item) => item.id !== id));
  }

  function clearAll() {
    if (window.confirm(`Supprimer les ${items.length} commentaires ?`)) writeStore([]);
  }

  return (
    <div data-feedback-ui="" className="fb-root">
      {active && hover && !draft && (
        <div
          className="fb-highlight"
          style={{ left: hover.left, top: hover.top, width: hover.width, height: hover.height }}
        />
      )}

      {pins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          className="fb-pin"
          style={{ left: pin.x, top: pin.y }}
          aria-label={`Commentaire ${pin.n}`}
          title={items.find((item) => item.id === pin.id)?.text}
          onClick={() => setOpen(true)}
        >
          {pin.n}
        </button>
      ))}

      {draft && (
        <form
          className="fb-draft"
          style={{
            left: Math.min(draft.x + 12, window.innerWidth - 320),
            top: Math.min(draft.y + 12, window.innerHeight - 190),
          }}
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <p className="fb-draft-target">{describe(draft.target)}</p>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              event.stopPropagation();
              if (event.key === "Escape") closeDraft();
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) save();
            }}
            placeholder="Ce qu'il faut changer ici…"
            rows={3}
            aria-label="Commentaire"
          />
          <div className="fb-row">
            <button type="button" className="fb-btn" onClick={closeDraft}>
              Annuler
            </button>
            <button type="submit" className="fb-btn is-primary" disabled={!text.trim()}>
              Ajouter (Ctrl+Entrée)
            </button>
          </div>
        </form>
      )}

      {open && (
        <section className="fb-panel" aria-label="Commentaires">
          <header className="fb-panel-head">
            <strong>Commentaires ({items.length})</strong>
            <button type="button" className="fb-icon" onClick={() => setOpen(false)} aria-label="Fermer la liste">
              <X size={16} />
            </button>
          </header>
          {items.length === 0 ? (
            <p className="fb-empty">Aucun commentaire. Active « Commenter » puis clique sur l&apos;élément à corriger.</p>
          ) : (
            <ol className="fb-list">
              {items.map((item, index) => (
                <li key={item.id}>
                  <span className="fb-num">{index + 1}</span>
                  <div>
                    <p>{item.text}</p>
                    <small>
                      {item.path}
                      {item.slide ? ` · slide ${item.slide.index}` : ""}
                    </small>
                  </div>
                  <button type="button" className="fb-icon" onClick={() => remove(item.id)} aria-label={`Supprimer le commentaire ${index + 1}`}>
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ol>
          )}
          {items.length > 0 && (
            <button type="button" className="fb-link" onClick={clearAll}>
              Tout supprimer
            </button>
          )}
        </section>
      )}

      <div className="fb-bar" role="toolbar" aria-label="Retours sur le site">
        <button
          type="button"
          className={`fb-btn${active ? " is-primary" : ""}`}
          aria-pressed={active}
          onClick={() => setActive((value) => !value)}
          title="Alt+C"
        >
          <MessageSquarePlus size={16} />
          {active ? "Cliquez sur un élément" : "Commenter"}
        </button>
        <button type="button" className="fb-btn" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          <List size={16} />
          {items.length}
        </button>
        <button type="button" className="fb-btn" onClick={copy} disabled={items.length === 0}>
          {copied ? <Check size={16} /> : <ClipboardCopy size={16} />}
          {copied ? "Copié" : "Copier les correctifs pour Claude"}
        </button>
      </div>
    </div>
  );
}
