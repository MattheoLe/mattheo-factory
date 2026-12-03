/** Offre collectivités (docs/formations/elus-socle/programme-valide.md §4). */

export type DelegationStatus = "defined" | "building" | "new" | "optional" | "tbc";

export const DELEGATION_STATUS_LABEL: Record<DelegationStatus, string> = {
  defined: "Cas définis",
  building: "En construction",
  new: "Nouvelle",
  optional: "Optionnelle",
  tbc: "À confirmer",
};

/** N2 : une formation de 7 h par délégation. Pas encore des formations du catalogue. */
export const DELEGATIONS: { id: string; label: string; text: string; status: DelegationStatus }[] = [
  { id: "finances", label: "Finances et budget", text: "Où chercher des financements, résumer un appel à projets, préparer le débat budgétaire.", status: "defined" },
  { id: "culture", label: "Culture, patrimoine, tourisme", text: "Planning de salles pour les associations, dossier de subvention, affiche et jingle.", status: "defined" },
  { id: "vie-locale", label: "Vie locale et communication", text: "Vœux, affiche et vidéo du marché de Noël, bulletin municipal.", status: "defined" },
  { id: "urbanisme", label: "Urbanisme", text: "Un règlement d'urbanisme « imbuvable » rendu lisible, du besoin à la réponse.", status: "building" },
  { id: "social", label: "Social et solidarités", text: "Idées d'actions du CCAS, engager les jeunes, organiser des activités, courrier lisible.", status: "building" },
  { id: "ecoles", label: "Écoles", text: "Ce qu'on fait avec l'IA aux écoles.", status: "new" },
  { id: "securite", label: "Sécurité et tranquillité", text: "Veille sur les dispositifs existants, bons réflexes, initiatives d'autres communes, opérations d'été.", status: "new" },
  { id: "transition", label: "Transition écologique", text: "Un thème de niche, à garder optionnel.", status: "optional" },
  { id: "rh-juridique", label: "RH, juridique, marchés publics", text: "À confirmer avec les communes.", status: "tbc" },
];
