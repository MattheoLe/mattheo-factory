import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fiches, formations, modules } from "#site/content";
import { isCanvasModule, type CanvasSlide } from "@/lib/canvas/model";

export type Formation = (typeof formations)[number];

type ModuleBase = {
  id: string;
  formation: string;
  title: string;
  kind: string;
  duration: number;
  durations?: Partial<Record<string, number>>;
  levels?: ("decouverte" | "intermediaire" | "expert")[];
};

/** A sequence is either written in MDX or drawn in the visual editor (ADR-014). */
export type Module =
  | (ModuleBase & { source: "mdx"; body: string })
  | (ModuleBase & { source: "canvas"; slides: CanvasSlide[] });

export function getFormation(slug: string) {
  return formations.find((formation) => formation.slug === slug);
}

/** All formations in catalogue order (CATALOGUE.md numbering). */
export function getFormations() {
  return [...formations].sort((a, b) => a.number - b.number);
}

/** Catalogue entries: alternative versions (`variantOf`) are reached from their original. */
export function getCatalogueFormations() {
  return getFormations().filter((formation) => !formation.variantOf);
}

/** Every version of a formation (original first), for the V1 / V2 tabs. */
export function getVersions(slug: string) {
  const formation = getFormation(slug);
  if (!formation) return [];
  const base = formation.variantOf ?? formation.slug;
  return formations
    .filter((item) => item.slug === base || item.variantOf === base)
    .sort((a, b) => (a.slug === base ? -1 : b.slug === base ? 1 : (a.version ?? "").localeCompare(b.version ?? "")))
    .map((item) => ({ slug: item.slug, label: item.version ?? "V1" }));
}

/**
 * Canvas sequences are read straight from disk (not through Velite), so what the
 * editor saves is presented immediately in dev, and baked in at build time.
 */
function getCanvasModules(slug: string): Module[] {
  const dir = path.join(process.cwd(), "content", "formations", slug, "modules");
  let files: string[] = [];
  try {
    files = readdirSync(dir).filter((file) => /^\d{2}-.+\.json$/.test(file));
  } catch {
    return [];
  }
  return files.flatMap((file) => {
    let data: unknown;
    try {
      data = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    } catch {
      return []; // unreadable file: skip it rather than break the page
    }
    if (!isCanvasModule(data)) return [];
    return [
      {
        ...data,
        levels: data.levels as ModuleBase["levels"],
        id: file.slice(0, 2),
        formation: slug,
        source: "canvas" as const,
      },
    ];
  });
}

/** Modules of a formation (MDX and canvas), ordered by id (file prefix). */
export function getModules(slug: string): Module[] {
  const mdx: Module[] = modules
    .filter((module) => module.formation === slug)
    .map((module) => ({ ...module, source: "mdx" as const }));
  return [...mdx, ...getCanvasModules(slug)].sort((a, b) => a.id.localeCompare(b.id, "fr", { numeric: true }));
}

/** Formations that can actually be configured and presented (they have modules). */
export function getFormationSlugs() {
  return formations
    .filter((formation) => getModules(formation.slug).length > 0)
    .map((formation) => formation.slug);
}

export type Fiche = (typeof fiches)[number];

/** Demo sheets of a formation, in `order` (ADR-019). */
export function getFiches(formation: string): Fiche[] {
  return fiches.filter((fiche) => fiche.formation === formation).sort((a, b) => a.order - b.order);
}

export function getFiche(formation: string, id: string) {
  return fiches.find((fiche) => fiche.formation === formation && fiche.id === id);
}

/** Static params for the sheet pages. */
export function fichesParams() {
  return fiches.map((fiche) => ({ slug: fiche.formation, fiche: fiche.id }));
}

export function ficheFormationSlugs() {
  return [...new Set(fiches.map((fiche) => fiche.formation))];
}
