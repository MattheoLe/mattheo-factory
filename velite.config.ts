import { defineCollection, defineConfig, s } from "velite";

// Keys from docs/CONTENT_MODEL.md §1
const pillar = s.enum(["idees", "produits", "technologie", "impact"]);
const level = s.enum(["decouverte", "intermediaire", "expert"]);
const audience = s.enum(["jeunes", "actifs", "managers", "dirigeants", "seniors", "tech", "elus"]);
const format = s.enum(["1h", "2h", "demi-journee", "journee"]);
const kind = s.enum(["hook", "core", "recap", "mirror", "action", "quiz", "feedback", "opening", "demo", "pause"]);

const formations = defineCollection({
  name: "Formation",
  pattern: "formations/*/index.mdx",
  schema: s.object({
    title: s.string(),
    subtitle: s.string().optional(),
    slug: s.slug("formations"),
    pillar,
    status: s.enum(["pilote", "v1", "bientot"]),
    promise: s.string(),
    keyMessage: s.string().optional(),
    /** Catalogue number (CATALOGUE.md), used for ordering */
    number: s.number(),
    /** Highlight of the course (« moment fort ») */
    highlight: s.string().optional(),
    tags: s.array(s.string()).default([]),
    /** Place in the collectivités offer (N1 base, N2 par délégation, N3 référent), used by the hub */
    parcours: s.enum(["N1", "N2", "N3"]).optional(),
    /** Version label shown in the V1 / V2 tabs of the configurator */
    version: s.string().optional(),
    /** Slug of the formation this one is a new version of (kept out of the catalogue) */
    variantOf: s.string().optional(),
    audiences: s.array(audience),
    levels: s.array(level),
    /** Ordered module ids (file prefix, e.g. "01") per format */
    formats: s.record(format, s.array(s.string())),
    body: s.mdx(),
  }),
});

const modules = defineCollection({
  name: "Module",
  pattern: "formations/*/modules/*.mdx",
  schema: s
    .object({
      title: s.string(),
      kind,
      /** Minutes for the reference format (2h) */
      duration: s.number(),
      /** Per-format overrides of `duration` */
      durations: s.record(format, s.number()).optional(),
      /** Levels where the module is shown; all levels when omitted */
      levels: s.array(level).optional(),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => {
      const [, formation = "", , file = ""] = path.split("/");
      return { ...data, formation, id: file.split("-")[0] ?? file };
    }),
});

/** Demo sheet (ADR-019): one demo shown on the board, also printed. Body = fictional data. */
const fiches = defineCollection({
  name: "Fiche",
  pattern: "formations/*/fiches/*.mdx",
  schema: s
    .object({
      title: s.string(),
      order: s.number().default(0),
      /** Minutes in the room */
      duration: s.number(),
      tool: s.string(),
      objective: s.string(),
      steps: s.array(s.string()).min(3).max(6),
      prompts: s.array(s.object({ label: s.string(), text: s.string() })).min(1).max(3),
      observe: s.array(s.string()).min(1),
      question: s.string(),
      planB: s.string(),
      /** Recorded demo, file in public/demos/<formation>/ */
      video: s.string().optional(),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(({ path, ...data }) => {
      const [, formation = "", , file = ""] = path.split("/");
      return { ...data, formation, id: file };
    }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    clean: true,
  },
  collections: { formations, modules, fiches },
});
