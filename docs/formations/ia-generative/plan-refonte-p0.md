# Plan de refonte P0 du pilote « Comprendre l'IA générative »

**Statut : validé et exécuté le 11/11/2026 dans une V2 à part** (`ia-generative-v2`, ADR-015), la V1 restant intacte. Écarts au minutage : 02 = 6 min, 07 = 11, 08 = 13 en 2h (total 117). Voir [storyboard-v2.md](storyboard-v2.md).
_11/11/2026 · Source : [synthèse de l'analyse](analyse/00-synthese.md), rapports 01, 02, 03 et 06._

---

## 1. Objectif

Passer d'une conférence à une **formation où l'on pratique**, ancrée dans le quotidien, dans **les trois formats**.

| Indicateur | Aujourd'hui | Cible P0 |
|---|---|---|
| Pratique des participants, 1h | 0 min | **~15 min** (25 %) |
| Pratique, 2h | ~1 min | **~30 min** (25-30 %) |
| Pratique, demi-journée | ~10 min | **~75 min** (40 %) |
| Cas d'usage du quotidien en 1h | 0 | **≥ 1 démo votée par la salle** |
| Fin du cours | 37 min de risques, puis 6 min de positif | Arnaques, puis **retour au positif**, puis récap |
| Mise en action | 1 slide, 2 min, absente en 1h | Carte d'engagement remplie sur place, **dans tous les formats** |

**Hors périmètre P0** (P1, demandera un PRD v0.5) : nouveau quiz final en situations, Kit de démarrage et sa page `/kit`, menu de démos sous forme de composant, presets de session, nouvelles clés de public, cartes « feu tricolore », composants minuteur et plan B vidéo.

## 2. Hypothèses par défaut (à confirmer, voir §8)

- **Pratique** : en 1h et 2h, mode **papier** (tout le monde écrit) puis **délégué** (la salle dicte, le formateur exécute), et **binôme sur téléphone** pour les volontaires équipés. En demi-journée, téléphone en binôme ou seul. **Jamais de création de compte en séance**, cas toujours **fictifs**.
- **Atelier deepfake** : **ta voix** en plan A. Un volontaire adulte uniquement avec consentement écrit, jamais avec un public jeunes.
- **Fichiers renumérotés** dans le nouvel ordre (plus lisible que des numéros intercalaires).
- **Composants** : uniquement les existants, plus une petite extension de `ScamCard` (nouveaux canaux).

## 3. Nouvelle architecture

| N° | Module | Statut | Source |
|---|---|---|---|
| 01 | Accroche | retouché | 01 + question « une tâche qui vous pèse ? » (saisie, réutilisée en 05) |
| 02 | C'est quoi l'IA ? | allégé en découverte | 02 |
| 03 | Comment ça marche | inchangé (+1 phrase de transfert) | 03 |
| 04 | **L'IA dans ma vie** | **refonte** | ancien 04 + rapport 02 §7 |
| 05 | **À vous de demander** | **nouveau** | rapport 01 (N1) + slide « Bien demander » de l'ancien 10 |
| 06 | Pause | **nouveau**, demi-journée seulement | 1 slide |
| 07 | Où elle se trompe | retouché | ancien 06 |
| 08 | Arnaques et coûts | **refonte** | ancien 07 + rapport 03 |
| 09 | Atelier deepfake | retouché | ancien 08, voix du formateur |
| 10 | **Et pour vous, demain ?** | **fusion** | anciens 05 (rend possible) + 09 (emploi) + « vos tâches » (rapport 01, N4) |
| 11 | Garder la main | allégé | ancien 10, sans « Bien demander » |
| 12 | Récap **actif** | retouché | ancien 11 |
| 13 | Miroir | inchangé | ancien 12 |
| 14 | Mise en action | **élargi** | ancien 13 |
| 15 | Quiz final | correctif mineur | ancien 14 |
| 16 | Avis | inchangé | ancien 15 |
| 17 | Ouverture | retouché | ancien 16 |

### Minutage par format

| Module | 1h | 2h | ½ journée |
|---|---|---|---|
| 01 Accroche | 5 | 8 | 10 |
| 02 C'est quoi l'IA | — | 5 | 10 |
| 03 Comment ça marche | 9 | 12 | 18 |
| 04 L'IA dans ma vie | 6 | 12 | 25 |
| 05 À vous de demander | 10 | 18 | 30 |
| 06 Pause | — | — | 15 |
| 07 Où elle se trompe | 8 | 12 | 18 |
| 08 Arnaques et coûts | 8 | 14 | 15 |
| 09 Atelier deepfake | — | — | 15 |
| 10 Et pour vous, demain ? | — | 8 | 15 |
| 11 Garder la main | 3 | 5 | 8 |
| 12 Récap actif | 3 | 3 | 4 |
| 13 Miroir | 3 | 4 | 4 |
| 14 Mise en action | 3 | 5 | 8 |
| 15 Quiz final | — | 8 | 10 |
| 16 Avis | 1 | 2 | 3 |
| 17 Ouverture | 1 | 2 | 2 |
| **Total** | **60** | **118** | **210** (dont 15 de pause) |

Le 1h n'a pas de quiz final : le récap actif (la salle formule les piliers) en tient lieu.

## 4. Contenu, module par module

### 01 · Accroche
- Ajouter une slide `WordCollect id="taches"` : « Une tâche qui vous pèse dans la semaine ? ». Les réponses servent de matière en 05 et en 10.
- Présentation du formateur en 30 s dans le format 1h (`durations`).

### 02 · C'est quoi l'IA ?
- En **découverte**, masquer les poupées russes (ML, deep learning) et le chiffre des 100 M (`<Level not="decouverte">`).

### 04 · L'IA dans ma vie (refonte de « Ce qu'elle fait bien »)
1. Section « L'IA dans ma vie. »
2. Hub multimodal (conservé, avec les notes corrigées).
3. **« Une journée ordinaire »** : frise 7h → 22h, 8 moments en `step` (repas du soir, courrier de la CAF, SMS suspect, devis d'artisan, panne d'électroménager, devoirs, week-end, histoire du soir). Variante `<Audience>` pour les jeunes (cours en podcast, entretien de stage…) et pour les actifs/managers (réunion, mail délicat…). « Levez la main si ça vous est arrivé cette semaine. »
4. **« À vous de choisir »** : 6 cartes numérotées (4 cas phares du public + salon refait + chanson). Vote à main levée avec `Poll`. Les notes donnent, pour chaque cas, le prompt, le plan B et l'erreur à faire remarquer (fiches C01, C05, C10, C15, C21, C39… du rapport 02).
5. **Démo en direct** du cas voté (« Montrez-moi. »).
6. Deuxième démo (2h et demi-journée).
7. « Les trois réflexes du quotidien » : **masquer, vérifier, décider**.

- **Retirés** : la slide « Concrètement, pour vous » (remplacée par la frise), la démo « inflation » (remplacée par « explique ce contrat à un ado, puis à un juriste »), la démo vidéo (déplacée en 08).
- Slide « En images » : le chat astronaute est remplacé par un **avant / après de salon**.

### 05 · À vous de demander (nouveau)
Progression « exemple travaillé → exercice à trous → seul » (rapport 01 §3 et annexe B) :
1. **Exemple travaillé** : demande vague puis demande précise, en direct (reprise de « Bien demander »).
2. **La recette** : Je suis… · Je veux… · C'est pour… · Format… · Ton…
3. **Mission en binôme** : une carte-scénario fictive (courrier de caisse de retraite, mot au voisin, goûter d'anniversaire à 50 €, entretien pour un job d'été, compte rendu de réunion, taux d'intérêt), choisie selon le public via `<Audience>`. On remplit la demande à trous **et on prédit la réponse**.
4. **Exécution** : 2 ou 3 demandes de la salle tapées par le formateur, ou par les binômes équipés.
5. **Débrief** : « Qu'est-ce qui a changé la réponse ? Qu'est-ce qu'il faut vérifier ? » L'erreur trouvée sert d'accroche à 07.
- En demi-journée, 3 missions à guidage décroissant, dont une **tirée des tâches de l'accroche**.
- **Livrable papier** : les cartes-scénarios rédigées dans `docs/formations/ia-generative/cartes-scenarios.md`, à imprimer.

### 06 · Pause (demi-journée)
- Une slide « Pause · 15 min », avec un rappel de la mission.

### 07 · Où elle se trompe
- Commencer par **les réponses obtenues en 05** (« vérifiez une info ») ou par une question piège préparée en direct.
- « Humain ou IA ? » : au moins **un texte du quotidien** (avis client, mail). La slide « Limite n°3 » est fusionnée dans le débrief.

### 08 · Arnaques et coûts (refonte de « Prévention »)
- **La salle trouve les signaux d'alerte avant la révélation**, pour chaque ScamCard (consigne dans les notes).
- **Nouvelles ScamCards** (reprises du rapport 03, filtrées par `<Audience>`) :
  - le **faux conseiller bancaire** : pour tous, c'est la 1re source de pertes en France ;
  - le **faux placement** vanté par le deepfake d'une personnalité : actifs, dirigeants, seniors ;
  - la **sextorsion par deepfake** : jeunes ;
  - on garde le faux livreur, la voix clonée et la visio truquée (Arup, pour les actifs, managers et dirigeants).
- La **vidéo générée** (ancienne démo 3 du 04) arrive ici, préenregistrée : « une vidéo ne prouve plus rien ».
- Nouvelle slide **« Si c'est trop tard »** : banque et opposition, 17Cyber, 33700, Pharos, dépôt de plainte (numéros vérifiés dans le rapport 03).
- **Coûts** : un seul chiffre à l'écran (AIE) et la question « est-ce que ça change votre usage ? ». Les chiffres par requête passent dans les notes, sauf en demi-journée.
- Le format 1h garde 2 ScamCards (voix clonée, faux conseiller) et le réflexe.

### 09 · Atelier deepfake
- Plan A : **la voix du formateur**, clonée à l'avance, avec un vote A/B. Règles mises à jour : consentement écrit si un volontaire adulte participe, aucun mineur, désactiver l'utilisation des voix pour l'entraînement, suppression devant la salle.
- 15 min au lieu de 30. Le temps libéré va à 05.

### 10 · Et pour vous, demain ? (fusion)
- 3 cartes « ce qu'elle a déjà changé » (MASAI, AlphaFold, accessibilité) au lieu de 6.
- Le chiffre de l'emploi (WEF), puis le sondage menacé / transformé / renforcé (ancien 09).
- **« Vos tâches »** : on réaffiche les tâches de l'accroche ; laquelle l'IA pourrait-elle alléger ? C'est le retour au positif.

### 11 · Garder la main
- Les 5 réflexes sont conservés, la slide « Bien demander » part en 05. En 1h : 3 réflexes.

### 12 · Récap actif
- Chaque pilier est demandé à la salle **avant** d'être révélé (`step`).

### 14 · Mise en action
- **Carte d'engagement** à remplir sur place : « Quand… je demanderai… puis je vérifierai… ».
- **Défi en 3 paliers sur 7 jours** : un sujet que je connais (traquer les erreurs), puis une tâche du quotidien de la frise, puis une tâche de ma liste.
- Le QR code vers le kit viendra en P1. En attendant, la slide est faite pour être photographiée.

### 15 · Quiz final (correctif mineur P0)
- Mélanger les réponses pour que la bonne ne soit plus 8 fois sur 10 la « B ». La réécriture en situations reste en P1.

### 17 · Ouverture
- Traduction plus fidèle de Kranzberg (« La technologie n'est ni bonne ni mauvaise ; elle n'est pas neutre non plus »). Le rappel du défi est conservé, puisque le défi est désormais présent dans tous les formats.

## 5. Changements techniques (minimes)

| Changement | Fichiers | Pourquoi |
|---|---|---|
| Renumérotation des modules et nouvelles listes `formats` | `content/formations/ia-generative/modules/*`, `index.mdx` | Nouvel ordre |
| `ScamCard` : canaux `reseau` (publicité, réseaux sociaux) et `web`, en plus de `sms`, `appel` et `visio` | `components/pedagogy/ScamCard.tsx` | Faux placement, sextorsion (aujourd'hui, tout autre canal s'affiche « SMS ») |
| Vérifier que la position de lecture « reprendre la formation » (stockée dans le navigateur) tolère la renumérotation | `lib/` (catalogue) | Une position enregistrée pourrait pointer vers un mauvais module |

Pas de nouveau composant. Pas de backend (ADR-001). Variantes via `<Level>` / `<Audience>` / `durations` (ADR-004).

## 6. Lots et commits

Une branche dédiée : `pilote-refonte-p0`, créée depuis `phase-3-editeur` après commit du travail en cours (logo, catalogue, créativité augmentée, corrections factuelles et analyse).

| Lot | Contenu | Commit |
|---|---|---|
| 0 | Commit de l'existant sur `phase-3-editeur`, puis création de la branche | `docs: expert review of the pilot` + `fix(content): fact-check corrections` |
| 1 | Renumérotation, nouvelles listes `formats`, durées, module Pause | `refactor(content): reorder pilot modules` |
| 2 | 04 « L'IA dans ma vie » + 05 « À vous de demander » + cartes-scénarios | `feat(content): everyday use cases and hands-on practice` |
| 3 | 07, 08 (arnaques 2026, si c'est trop tard), 09 (deepfake), extension `ScamCard` | `feat(content): 2026 scams and safer deepfake workshop` |
| 4 | 10 (fusion), 11, 12, 14, 15, 17, 01, 02 | `feat(content): positive ending, active recap, commitment card` |
| 5 | Storyboard v2, PROGRESS, ADR si besoin | `docs: storyboard v2 and progress` |

## 7. Vérification

- `velite build` et `next build` passent.
- Le configurateur affiche **60 / 118 / 210 min** pour les trois formats.
- Les trois formats sont parcourus de bout en bout dans le navigateur, avec chaque variante de public touchée (seniors, jeunes, actifs, aucun), en **clair et en sombre**, en 1280 × 720 et 1920 × 1080.
- Les nouvelles ScamCards (canaux `reseau` et `web`) sont vérifiées dans les deux thèmes et contrôlées pour le contraste.
- Mode présentateur : notes présentes sur chaque nouvelle slide.

## 8. Décisions attendues

1. **Valider l'architecture et le minutage** (§3) ?
2. **Pratique** : mode papier et délégué par défaut, téléphone pour les volontaires, sans compte. OK ?
3. **Deepfake** : ta voix en plan A, atelier réduit à 15 min. OK ?
4. **Renuméroter** les fichiers (recommandé) ou garder les anciens numéros ?
5. **Branche** `pilote-refonte-p0` après commit de l'existant ?
6. **Refondre avant la conversion canvas (E5)** : recommandé, l'éditeur convertira ensuite le contenu final.

Non bloquant pour P0, mais nécessaire pour P1 : « experts » est-il un niveau ou un public ? Faut-il des clés `etudiants` / `juniors` ?
