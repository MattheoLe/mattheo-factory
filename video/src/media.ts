// Registry of real media. Until a shot is registered here, the scene shows a labelled placeholder.
// Put files in public/ia (AI-generated) or public/captures (platform captures), then add the entry:
//   "IA-01": { kind: "video", file: "ia/IA-01.mp4" },
//   "C-02":  { kind: "image", file: "captures/C-02.png" },
export type Media = { kind: "video" | "image"; file: string };

export const media: Record<string, Media> = {};

// What each shot id is, for the placeholder card. Details: docs/formations/elus-socle/video/storyboard.md
export const shotLabels: Record<string, string> = {
  "IA-01": "Salle de formation, le matin (clip IA)",
  "IA-02": "Un élu volontaire dicte à voix haute (clip IA)",
  "IA-03": "La salle vote sur téléphone (clip IA)",
  "IA-04": "Conseil municipal en séance (clip IA)",
  "IA-05": "Minibus communal devant la mairie (image IA)",
  "IA-06": "Appel suspect, voix clonée (clip IA)",
  "IA-07": "Image volontairement ratée (image IA)",
  "IA-08": "Fin de journée, sortie de salle (clip IA)",
  "C-01": "Capture : mode présentation + vue présentateur",
  "C-02": "Capture : schéma « mot suivant » en mode présentation",
  "C-03": "Capture : quiz sur téléphone et résultats",
  "C-04": "Capture : séquence « où elle se trompe »",
  "C-05": "Capture : résumé, décisions, tâches du conseil",
  "C-06": "Capture : parcours N1 · N2 · N3 du hub",
};
