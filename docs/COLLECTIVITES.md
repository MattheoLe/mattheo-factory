# COLLECTIVITES.md — Écosystème de formation IA pour les élus

**Statut : v1, à valider par le porteur de projet.** Remplace la v0 (qui parlait de formats de 2 h et 4 h : ce n'est pas l'offre). Les détails sont dans `docs/formations/elus-socle/`.

---

## 1. Contexte

Un formateur indépendant propose, via un **organisme de formation agréé**, des formations IA aux **élus locaux**.

- **Public** : maires, adjoints, conseillers ; majoritairement seniors ; débutants ou ayant testé ChatGPT une fois.
- **Collectivités** : toutes tailles.
- **Salle** : 5 à 40 personnes ; téléphone, feuille et stylo ; démos en direct par le formateur, puis essais à deux.
- **Format vendu** : **une formation = 7 h**, en **présentiel ou en visio**, avec le même programme.
- **Règle** : chaque formation alterne **théorie puis pratique**. Le matin est surtout de la théorie avec quelques quiz ; l'après-midi commence par 30 min de théorie puis les cas se jouent en direct.
- **Ton** : rassurant, pragmatique, ludique.

## 2. L'offre : trois niveaux, chacun une formation de 7 h

| Niveau | Formation | Contenu |
|---|---|---|
| **N1** | L'IA au quotidien | La base pour tous : comprendre, essayer, se protéger |
| **N2** | Une formation par délégation | Finances · Urbanisme · Culture et tourisme · Social et seniors · Transition écologique · Vie locale et communication · RH, juridique et marchés publics |
| **N3** | Référent IA de la collectivité | Cadrer, choisir, piloter, former ses équipes |

Le contenu de chaque 7 h est libre : le formateur choisit les sujets avec la mairie dans un menu à la carte.

## 3. Où est quoi

| Besoin | Fichier |
|---|---|
| Déroulé du N1 | `docs/formations/elus-socle/niveau-1.md` |
| 9 kits de cas pratiques (commune fictive Valmont-sur-Aure) | `docs/formations/elus-socle/cas/` |
| Fiches programme N1, N2 (7), N3 | `docs/formations/elus-socle/offre/fiche-*.md`, `fiches-n2-*.md` |
| Référentiel de compétences | `offre/referentiel-competences.md` |
| Proposition à l'organisme de formation | `offre/proposition-organisme.md` |
| Fond de la théorie du N1 | `offre/fond-theorie-n1.md` |
| Évaluation, satisfaction, suivi | `offre/evaluation.md`, `offre/satisfaction-et-suivi.md` |
| Spécification d'intégration à la plateforme | `cas/_integration-plateforme.md` |
| Pages de synthèse | `docs/collectivites-programme.html` (court), `collectivites-programme-detail.html` |

## 4. Financement

- Le **droit individuel à la formation des élus (DIFE)** est distinct du CPF et passe par un **organisme agréé**. À confirmer avec l'organisme.
- En direct auprès d'une mairie, la commune paie sur son budget de formation des élus ; le DIFE ne s'applique pas.
- Un arrêté de septembre 2026 relèverait le droit annuel à 600 € : à vérifier.

## 5. Décisions prises

- Une formation = 7 h ; niveaux N1, N2, N3 ; présentiel ou visio.
- Évaluation sur papier (pré-test et post-test de 5 questions, confiance de 1 à 5).
- Nomenclature : famille `elus-` (`elus-socle`, `elus-finances`, `elus-referent`…), clés techniques de niveau `decouverte` / `intermediaire` / `expert`, nouvelle clé de public `elus`.
- Les cas se jouent en direct et peuvent être votés par la salle.

## 6. Questions ouvertes

1. Première session via l'organisme ou en direct ? (facturation, DIFE)
2. Tarifs, modèle de collaboration avec l'organisme (sous-traitance, marge, licence).
3. Les agents (hors élus) sont-ils dans le périmètre, ou plus tard ?
4. Une rangée « Collectivités » dans le catalogue public, ou accès réservé ?
5. Faits à vérifier avant séance : permis selon le nombre de places d'un minibus, connexions des assistants, dates des appareils, indicateurs de la certification qualité, droits des images.
6. Cohérence avec `CATALOGUE.md` : les formations « bientôt » (stratégie, responsable, embarquer son équipe) alimentent le N3.

## 7. Prochaines étapes

1. Relecture critique du dossier par un regard « responsable qualité de l'organisme ».
2. Support projeté (deck) et contenu de la plateforme pour le N1.
3. Fausses données, visuels et logos pour les cas.
4. Ouvrir les ADR : parcours à trois niveaux, adaptation seniors, nomenclature `elus-`.
