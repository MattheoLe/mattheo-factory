# COLLECTIVITES.md — Écosystème de formation IA pour les collectivités

**Statut : proposition v0, à valider par le porteur de projet.** Aucun code écrit. Issu du questionnaire de cadrage (24 questions, 01/12/2026).
Ce document propose un périmètre ; si validé, il devient le **PRD v0.5** et les ADR-018 à 020 ci-dessous sont à ouvrir.

---

## 1. Contexte

Le formateur intervient **en indépendant**, via un **organisme de formation agréé** pour les collectivités, avec un financement de type compte formation. Cela impose un cadre : objectifs pédagogiques évaluables, fiche programme, évaluation des acquis, évaluation de satisfaction.

- **Public** : les **élus** (maires, adjoints, conseillers), majoritairement seniors.
- **Maturité de départ** : jamais touché à une IA, ou testé ChatGPT une fois.
- **Collectivités visées** : toutes tailles (petites communes, villes moyennes, EPCI, départements / régions / métropoles).
- **Salle** : 5 à 40 personnes, **téléphone, feuille et stylo**. Le formateur fait les **démos en direct sur sa machine** ; les participants essaient sur leur téléphone, en binôme. Outils : ChatGPT / Claude / Gemini (gratuits).
- **Ton** : rassurant et pragmatique, ludique.
- **Format** : trois durées au choix du client : **2 h** (samedi matin), **4 h** (demi-journée) ou **7 h** (journée). Présentiel et distanciel suivent le même programme. Pauses à la demande. Pas de découpage imposé en distanciel.
- **Échéance** : première session **dans moins d'un mois**.

## 2. Architecture de l'offre

Socle commun puis modules par délégation, sur **3 niveaux**.

| Niveau | Nom | Contenu | Durée | Vague |
|---|---|---|---|---|
| **N1** | Découverte | **Socle commun élus** : comprendre, essayer, se protéger | 7 h | **Vague 1 (urgent)** |
| **N2** | Pratique | **Module par délégation** : l'IA appliquée au métier de la délégation | 3h30 à 7 h | Vague 2 |
| **N3** | Maîtrise | Référent IA de la collectivité : cadrer, choisir, piloter, former ses équipes | à définir | Vague 3 |

**Délégations pour le N2**
- Vague 2a : Finances et budget (dont veille subventions) · Urbanisme et aménagement · Culture, patrimoine, tourisme · Social, solidarités, seniors
- Vague 2b : Transition écologique, énergie, mobilités · Vie locale, communication, citoyenneté · RH, juridique, marchés publics
- Plus tard : enfance, jeunesse, éducation, sport, et les autres délégations.

Un module N2 suppose d'avoir suivi le N1. Un N2 se construit à partir de **cas réels du métier**, recueillis auprès des élus concernés avant d'écrire (le formateur ne connaît pas encore leurs cas ; voir §6).

## 3. Journée socle N1 (7 h, hors déjeuner)

Brouillon de déroulé. Les durées sont indicatives et seront ajustées après relecture.

| # | Séquence | Durée | Cumul | Source à réutiliser |
|---|---|---|---|---|
| 1 | Accroche : mots de la salle, baromètre « peur / curiosité » (téléphone) | 25 | 0h25 | `01-accroche` |
| 2 | Comprendre l'IA sans jargon | 50 | 1h15 | `02`, `03` |
| 3 | **Démo live « Rédiger »** : discours, vœux, communiqué, réponse à un administré. Essai en binôme sur téléphone | 60 | 2h15 | `04`, `05` (adaptés) |
| | Pause | 15 | 2h30 | `06-pause` |
| 4 | **« Préparer un conseil / comprendre un dossier »** : synthèse, ordre du jour, comprendre un sujet technique en 10 min | 60 | 3h30 | nouveau |
| | *Déjeuner* | | | |
| 5 | Où l'IA se trompe + **3 règles d'or** sur les données (version courte et concrète, pas de cours de droit) | 45 | 4h15 | `07` (adapté) |
| 6 | **Module risques complet** : arnaques, deepfakes, hameçonnage visant les élus | 50 | 5h05 | `08`, `09` (adaptés) |
| | Pause | 15 | 5h20 | |
| 7 | **Atelier « ma délégation »** : chacun travaille un cas réel (ex. veille subventions pour les finances) | 50 | 6h10 | nouveau |
| 8 | Récap, miroir, mise en action | 25 | 6h35 | `12`, `13`, `14` |
| 9 | Quiz final, avis, ouverture | 25 | 7h00 | `15`, `16`, `17` |

### Trois formats emboîtés : 2 h, 4 h, 7 h

Le client choisit la durée (samedi matin de 2 h, demi-journée de 4 h, journée de 7 h). **Chaque format est complet** : mêmes séquences, profondeur différente, jamais un extrait tronqué. Aucune nouvelle clé de format n'est nécessaire : `2h`, `demi-journee` (redéfini à 4 h) et `journee` (7 h) existent déjà (ADR-015, `<Format>`).

| Séquence | 2 h | 4 h | 7 h |
|---|---|---|---|
| Accroche, mots de la salle, baromètre | 15 | 20 | 25 |
| Comprendre l'IA sans jargon | 25 | 35 | 50 |
| Démo live « Rédiger » + essai en binôme | 40 | 50 | 60 |
| Pause | à la demande | 15 | 2 × 15 |
| « Préparer un conseil / comprendre un dossier » | | 45 | 60 |
| Où l'IA se trompe + 3 règles d'or données | (dans Risques) | 20 | 45 |
| Risques : arnaques, deepfakes, hameçonnage | 25 | 30 | 50 |
| Atelier « ma délégation » | | | 50 |
| Récap, miroir, mise en action, quiz, avis, ouverture | 15 | 25 | 50 |
| **Total** | **2 h** | **4 h** | **7 h** |

Lecture : le **2 h** donne le déclic (comprendre, essayer, se méfier). Le **4 h** ajoute l'usage « élu » (préparer un conseil). Le **7 h** ajoute l'atelier sur un cas réel de sa délégation.

**Pistes de réflexion qui en découlent**
- **Le 2 h est la porte d'entrée commerciale** : facile à dire oui, un samedi matin. Il sert à convertir vers le 4 h, le 7 h puis les modules N2.
- **Les premières sessions servent aussi de recueil de besoins pour les N2.** Une question dans l'accroche, saisie sur téléphone (`WordCollect`) : « Quelle tâche de votre mandat vous prend le plus de temps ? ». Les réponses des premiers élus nourrissent les modules par délégation, sans attendre.
- **Un module de 15 min ne se rattrape pas à l'oral.** Pour le 2 h, chaque séquence est à une seule idée et à un seul geste (une démo, un essai). Le reste va dans le PDF récap.
- **Le tout reste tenable en direct** : une seule machine de démo, des essais sur téléphone, donc pas de dépendance au matériel de la mairie.

### Adaptations « public senior » (décisions prises par défaut, à corriger)
- Texte très lisible, une idée par slide, peu d'animations.
- **Pratique en binôme**, jamais seul ; démo d'abord, essai ensuite.
- Zéro jargon ; glossaire d'une page dans le PDF récap.
- Rythme lent, reformulations, pauses à la demande.
- Les animations lourdes (vecteurs 3D) restent en option du formateur.

## 4. Livrables

**Vague 1 (avant la première session)**
1. Support projeté : formation `ia-elus-socle`, copie adaptée de `ia-generative-v2` (l'original n'est pas touché).
2. Fiche programme (pour l'organisme agréé).
3. PDF récap de fin de séance : bonnes astuces, prompts qui marchent, glossaire.
4. Page de ressources en ligne, accessible par QR code en fin de séance.

**Évaluation** (exigée par le cadre de l'organisme) : réutiliser le moteur de quiz en début et en fin de séance pour mesurer la progression, et le composant d'avis pour la satisfaction à chaud. À confirmer avec l'organisme.

Non retenus pour l'instant : livret papier du participant, guide du formateur, suivi à J+30.

## 5. Impacts techniques (à valider)

- Ajouter la clé de public **`elus`** (aujourd'hui : jeunes, actifs, managers, dirigeants, seniors, tech) et la clé de pilier ou de **parcours** « collectivités » dans `CONTENT_MODEL.md`.
- Ajouter le niveau comme dimension de parcours N1 / N2 / N3 ou garder `decouverte / intermediaire / expert` et les nommer autrement côté marketing (recommandé : garder les clés techniques existantes).
- Nouvelle formation `ia-elus-socle` (variante de `ia-generative-v2` via `variantOf`, ADR-015).
- Page de ressources et export PDF : à concevoir (pas de backend, ADR-001).

### ADR à ouvrir si le plan est validé
- **ADR-018** : parcours Collectivités en 3 niveaux (socle → délégation → référent).
- **ADR-019** : l'offre porte la marque d'un organisme agréé ; conformité (fiche programme, évaluations) intégrée au contenu.
- **ADR-020** : adaptation seniors par défaut (binôme, démo d'abord, papier et téléphone).

## 6. Questions ouvertes

1. **Financement des élus.** Les élus relèvent d'un **droit individuel à la formation des élus (DIFE)**, distinct du compte personnel de formation des salariés, avec ses propres conditions d'agrément de l'organisme. À confirmer avec l'organisme de formation, car cela peut changer la fiche programme et la facturation. *(Point de ma connaissance à vérifier, je n'ai pas pu le confirmer ici.)*
2. **Public.** La question initiale évoquait « public senior en majorité » sans préciser agents ou élus ; tu as retenu les élus seuls. Les agents (administratifs, techniques) sont-ils hors périmètre ou pour plus tard ?
3. **Point d'entrée N1** : tu n'as pas tranché. Je propose le socle 7 h comme seul point d'entrée en vague 1, avec un atelier court de 3 h en option commerciale plus tard.
4. **Cas métier des élus** : à recueillir auprès de quelques élus (finances, culture, urbanisme, social) avant d'écrire les N2.
5. **Cadre légal** : tu estimes qu'une obligation n'est pas adaptée à leurs usages. Je garde donc 3 règles d'or sur les données, sans module juridique. Un module AI Act reste possible au N3.
6. **Incohérence détectée** : `CATALOGUE.md` liste des formations « bientôt » (`ia-strategie`, `ia-responsable`, `embarquer-son-equipe`…) qui recoupent le N3. À rapprocher avant de créer de nouveaux slugs.
7. **Marque et site** : tu vends via l'organisme agréé ; faut-il quand même une rangée « Collectivités » dans le catalogue public, ou un accès réservé aux sessions ?

8. **Premières sessions hors organisme ?** Les premiers contacts (conseillers et mairies proches) se font sans doute en direct. Passent-elles par l'organisme agréé ? Un format de 2 h est peut-être incompatible avec les règles de financement de formation ; à demander à l'organisme.
9. **Durée du « 4 h »** : l'ancienne « demi-journée » de `ia-generative` faisait 3h09. À redéfinir à 4 h pour les formations collectivités uniquement.

## 7. Prochaines étapes proposées

1. Valider ce plan (ou le corriger).
2. Trancher les questions 1, 2 et 7.
3. Écrire la fiche programme du socle, puis le storyboard détaillé du socle (minute par minute).
4. Dupliquer `ia-generative-v2` en `ia-elus-socle` et l'adapter, séquence par séquence.
5. Page de ressources et PDF récap.
