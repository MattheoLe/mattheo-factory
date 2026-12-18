/**
 * Scenes for <AgentStage>: named agents working in lanes while a panel fills up step by step.
 * All data is fictitious (commune of Valmont-sur-Aure) and comes from the case kits in
 * docs/formations/elus-socle/cas/. No network: everything is revealed by clicks.
 */

export type Agent = { id: string; name: string; role: string };
/** One click = one phase. `agent` is the lane that works; `lines` appear in that lane. */
export type Phase = { agent?: string; lines: string[] };

export type BoardPip = {
  code: string;
  room: number;
  day: number;
  slot: number;
  /** Phase at which the pip appears */
  from: number;
  /** Phase at which it disappears (moved) */
  gone?: number;
  /** Phase during which the controller flags it in red */
  flag?: number;
};

export type PlanningPanel = {
  kind: "planning";
  rooms: { label: string; open: number[] }[];
  days: string[];
  slots: string[];
  pips: BoardPip[];
  /** Cards shown instead of the board from this phase */
  draftsFrom: number;
  drafts: { to: string; text: string }[];
};

export type ColumnsPanel = {
  kind: "columns";
  columns: { title: string; from: number; items: string[] }[];
};

export type AgentScene = {
  id: string;
  kicker: string;
  title: string;
  agents: Agent[];
  phases: Phase[];
  panel: PlanningPanel | ColumnsPanel;
  /** Last click: the elected official takes over */
  closing: string;
};

/* ---- Culture: 15 associations, 4 rooms (cas/planning-salles-culture.md) ---- */

// rooms: 0 Fêtes · 1 Polyvalente · 2 Parquet · 3 Tilleuls ; days 0 = Monday ; slots 0 morning · 1 afternoon · 2 evening
const base: Omit<BoardPip, "from">[] = [
  { code: "VA", room: 1, day: 3, slot: 2 },
  { code: "AC", room: 2, day: 1, slot: 2 },
  { code: "AC", room: 2, day: 5, slot: 2 },
  { code: "TL", room: 1, day: 0, slot: 2 },
  { code: "SE", room: 2, day: 1, slot: 0 },
  { code: "SE", room: 1, day: 4, slot: 0 },
  { code: "TB", room: 1, day: 1, slot: 1 },
  { code: "TB", room: 1, day: 4, slot: 1 },
  { code: "OB", room: 1, day: 2, slot: 2 },
  { code: "PA", room: 3, day: 2, slot: 1 },
  { code: "GD", room: 2, day: 0, slot: 0 },
  { code: "GD", room: 2, day: 3, slot: 0 },
  { code: "PR", room: 0, day: 2, slot: 1 },
  { code: "HA", room: 0, day: 5, slot: 0 },
  { code: "DC", room: 3, day: 4, slot: 2 },
  { code: "DE", room: 2, day: 5, slot: 1 },
  { code: "DE", room: 2, day: 3, slot: 2 },
];

export const culturePlanning: AgentScene = {
  id: "culture-planning",
  kicker: "Culture · l'IA au travail",
  title: "15 associations, 4 salles : une équipe d'agents",
  agents: [
    { id: "lecteur", name: "Lecteur de courriels", role: "lit les demandes" },
    { id: "planif", name: "Planificateur", role: "place les associations" },
    { id: "controle", name: "Contrôleur de conflits", role: "cherche les erreurs" },
    { id: "redac", name: "Rédacteur de réponses", role: "écrit aux associations" },
  ],
  phases: [
    { agent: "lecteur", lines: ["15 demandes lues"] },
    { agent: "planif", lines: ["20 créneaux placés"] },
    { agent: "controle", lines: ["3 conflits : salle fermée, créneau double, accès fauteuil"] },
    { agent: "planif", lines: ["3 déplacements : conflits levés"] },
    { agent: "redac", lines: ["15 brouillons prêts"] },
    { lines: [] },
  ],
  panel: {
    kind: "planning",
    rooms: [
      { label: "Fêtes", open: [2, 4, 5, 6] },
      { label: "Polyvalente", open: [0, 1, 2, 3, 4] },
      { label: "Parquet", open: [0, 1, 3, 5] },
      { label: "Tilleuls", open: [0, 1, 2, 3, 4] },
    ],
    days: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
    slots: ["M", "A", "S"],
    pips: [
      ...base.map((pip) => ({ ...pip, from: 2 })),
      // First draft: three mistakes the controller catches, then the fixes.
      { code: "VE", room: 1, day: 3, slot: 2, from: 2, gone: 4, flag: 3 }, // same room, same slot as VA
      { code: "CO", room: 3, day: 4, slot: 1, from: 2, gone: 4, flag: 3 }, // wheelchair user, no access
      { code: "MA", room: 0, day: 0, slot: 1, from: 2, gone: 4, flag: 3 }, // room closed on Mondays
      { code: "VE", room: 3, day: 3, slot: 2, from: 4 },
      { code: "CO", room: 0, day: 4, slot: 1, from: 4 },
      { code: "MA", room: 3, day: 0, slot: 1, from: 4 },
    ],
    draftsFrom: 5,
    drafts: [
      {
        to: "Les Couleurs d'Aure",
        text: "Votre atelier du vendredi après-midi aura lieu à la salle des Fêtes : accès fauteuil et point d'eau.",
      },
      { to: "Mémoire d'Aure", text: "Votre créneau du lundi après-midi est prévu salle des Tilleuls, avec écran." },
      { to: "Les Voix d'Aure", text: "Votre répétition du jeudi soir est prévue salle polyvalente, avec le piano." },
    ],
  },
  closing: "Vous relisez. Vous décidez. Vous signez.",
};

/* ---- Conseil enregistré: four columns (fiches conseil-resume, conseil-taches, conseil-mail) ---- */

export const conseilRecorded: AgentScene = {
  id: "conseil-enregistre",
  kicker: "Conseil · l'IA au travail",
  title: "Une réunion enregistrée, quatre livrables",
  agents: [
    { id: "resume", name: "Rédacteur du résumé", role: "écoute et garde l'essentiel" },
    { id: "decisions", name: "Relevé des décisions", role: "décisions et votes" },
    { id: "taches", name: "Trieur de tâches", role: "qui fait quoi, quand" },
    { id: "qr", name: "Répondeur", role: "répond aux questions" },
  ],
  phases: [
    { agent: "resume", lines: ["40 minutes lues"] },
    { agent: "resume", lines: ["Résumé en 3 lignes"] },
    { agent: "decisions", lines: ["1 décision, 1 vote à inscrire"] },
    { agent: "taches", lines: ["4 tâches triées par urgence"] },
    { agent: "qr", lines: ["Réponses aux questions"] },
    { lines: [] },
  ],
  panel: {
    kind: "columns",
    columns: [
      {
        title: "Résumé",
        from: 2,
        items: ["Location trop fréquente d'un car", "Enveloppe : 45 000 € au plus", "Neuf places : permis ordinaire"],
      },
      {
        title: "Décisions et votes",
        from: 3,
        items: ["La commune achète un minibus", "Vote à inscrire au prochain conseil"],
      },
      {
        title: "Tâches triées",
        from: 4,
        items: ["1. Inscrire le vote au conseil", "2. Subventions : avant la fin du mois", "3. Permis et assurance", "4. Devis d'une borne"],
      },
      {
        title: "Questions-réponses",
        from: 5,
        items: ["Quel budget ? 45 000 € au plus", "Combien de places ? À trancher : 9 ou 12"],
      },
    ],
  },
  closing: "Vous relisez. Vous décidez. Vous signez.",
};

export const AGENT_SCENES: Record<string, AgentScene> = {
  [culturePlanning.id]: culturePlanning,
  [conseilRecorded.id]: conseilRecorded,
};
