/**
 * Case library of the « elus » formations: the trainer picks the cases before the session
 * (configurator → `cas=` URL parameter) and the session only contains those, in that order.
 * Pure data, importable from server and client.
 */

/** Formations whose session uses the case library. */
export const CASE_FORMATIONS = ["elus-socle"] as const;
/** Module that holds the library (see content/formations/<slug>/modules/). */
export const CASE_MODULE = "08";

export type CaseDef = {
  id: string;
  title: string;
  delegation: string;
  /** Minutes in the room (demos + discussion) */
  minutes: number;
  /** Demo sheets (content/formations/<slug>/fiches/) played in this case */
  fiches: string[];
};

export const DELEGATION_LABEL: Record<string, string> = {
  tous: "Tous les élus",
  finances: "Finances et projets",
  communication: "Communication",
  urbanisme: "Urbanisme et cadre de vie",
  solidarites: "Enfance, écoles et solidarités",
  culture: "Vie associative, culture",
  vie: "Vie locale",
};

/** Default order = the order of the 7 h day (legacy modules 08 to 12). */
export const CASES: CaseDef[] = [
  { id: "conseil", title: "Du conseil à la décision : résumer, trier, écrire", delegation: "tous", minutes: 28, fiches: ["conseil-resume", "conseil-taches", "conseil-mail"] },
  { id: "vehicule", title: "Choisir un véhicule sans être expert", delegation: "tous", minutes: 17, fiches: ["vehicule-criteres"] },
  { id: "voeux", title: "Des vœux qui sonnent comme moi", delegation: "tous", minutes: 15, fiches: ["voeux"] },
  { id: "finances", title: "Finances : lire un règlement de subvention", delegation: "finances", minutes: 10, fiches: ["finances"] },
  { id: "culture", title: "Culture : un planning pour 15 associations", delegation: "culture", minutes: 10, fiches: ["culture"] },
  { id: "social", title: "Social : un courrier clair pour tous", delegation: "solidarites", minutes: 10, fiches: ["social"] },
  { id: "urbanisme", title: "Urbanisme : 20 observations d'habitants", delegation: "urbanisme", minutes: 10, fiches: ["urbanisme"] },
  { id: "vie-locale", title: "Vie locale : un mail de la commune jumelle", delegation: "vie", minutes: 10, fiches: ["mail-agenda"] },
  { id: "creation", title: "Création : affiche, musique, vidéo", delegation: "communication", minutes: 25, fiches: ["affiche"] },
];

export const DEFAULT_CASES = CASES.map((item) => item.id);

export function getCase(id: string) {
  return CASES.find((item) => item.id === id);
}

/** Keeps known ids only, without duplicates. */
export function cleanCases(ids: readonly string[]) {
  return ids.filter((id, index) => getCase(id) && ids.indexOf(id) === index);
}

export function casesMinutes(ids: readonly string[]) {
  return ids.reduce((sum, id) => sum + (getCase(id)?.minutes ?? 0), 0);
}

/** The afternoon break goes after the first case that brings the cumulated time to 60 min (never last). */
export function pauseAfter(ids: readonly string[]) {
  let total = 0;
  for (let index = 0; index < ids.length - 1; index++) {
    total += getCase(ids[index]!)?.minutes ?? 0;
    if (total >= 60) return index;
  }
  return -1;
}

export const PAUSE_MINUTES = 15;

/** Duration of the library module for a given choice, break included. */
export function libraryMinutes(ids: readonly string[]) {
  return casesMinutes(ids) + (pauseAfter(ids) >= 0 ? PAUSE_MINUTES : 0);
}
