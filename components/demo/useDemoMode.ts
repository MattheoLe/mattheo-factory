"use client";

import { useCallback } from "react";
import { useDeckStore } from "@/components/presenter/useDeckStore";

export type DemoMode = "direct" | "video";
type Modes = { all?: DemoMode } & Record<string, DemoMode | undefined>;
const EMPTY: Modes = {};

/** Live ⇄ recorded state (ADR-020): one global switch (`all`) plus a per-demo override. */
export function useDemoMode(deckId: string, id?: string) {
  const [modes, setModes] = useDeckStore<Modes>(deckId, "demo-mode", EMPTY);
  const mode: DemoMode = (id ? modes[id] : undefined) ?? modes.all ?? "direct";
  const toggle = useCallback(
    () => id && setModes((value) => ({ ...value, [id]: mode === "direct" ? "video" : "direct" })),
    [id, mode, setModes],
  );
  /** Global switch: also drops the per-demo overrides. */
  const setAll = useCallback((next: DemoMode) => setModes({ all: next }), [setModes]);
  return { mode, toggle, setAll, all: modes.all ?? "direct" };
}
