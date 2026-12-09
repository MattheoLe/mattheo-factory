# PLAN-DECK-IFELC — Deck des formateurs pour la fiche 12 d'IFELC (8 h)

**Statut : plan v0 du 09/12/2026, à valider par le formateur. Aucun code écrit** (règle de `CLAUDE.md`). Branche : `claude/deck-formateurs-ifelc-37fed3`.
Références lues : `docs/PRD.md`, `PROGRESS.md`, `DA.md`, `TECH.md`, `CONTENT_MODEL.md`, `DECISIONS.md` (ADR-001 à 023), `PLAN-V3.md`, et dans `docs/formations/elus-socle/` : `ifelc/fiche-12-programme.md` (**la référence**), `programme-valide.md`, `offre/fond-theorie-n1.md`, `offre/evaluation.md`, `offre/memo-faits-a-verifier.md`, `offre/fiche-n3.md`, les kits `cas/*.md`. Code lu : `content/formations/elus-socle/`, `components/demo/`, `components/live/`, `components/pedagogy/`, `components/presenter/`, `lib/content.ts`, `lib/session.ts`, `lib/collectivites.ts`, `velite.config.ts`, `app/formations/[slug]/{session,configurer,fiches}`.

**Si on ne lit qu'un paragraphe.** Le moteur est prêt (deck, quiz téléphone, fiches de démo avec plan B, bascule direct ⇄ enregistré, vote qui choisit les cas, impression). Ce qui change avec IFELC, c'est que **les participants pratiquent eux-mêmes** : le moteur n'a pas la notion de « pratique » (il sait montrer une démo, pas faire faire un exercice), ni de rôles pour deux animateurs, ni de mode visio. On propose une formation **autonome `elus-ifelc`** qui réutilise les fiches et composants d'`elus-socle`, avec **un seul ajout structurant : le mode de pratique** (« chacun manipule » ⇄ « le formateur pilote au grand écran »), applicable à toutes les fiches d'exercice. Le gros du travail est du **contenu** (≈ 16 fiches à écrire, la partie IV presque entière) et deux livrables à emporter (livret de modèles de demandes, trame de règles d'usage). Prérequis hors code, toujours bloquant : **mise en ligne Vercel + Supabase** (non faite, voir `PROGRESS.md`).

---

## 1. Découpage de la journée (8 h)

**Hypothèse de travail** (question 1) : 8 h d'animation **pauses de 15 min comprises**, repas hors décompte. Journée type 09h00 – 12h30, déjeuner, 13h45 – 18h15. À recalculer si l'organisme compte 8 h de face-à-face hors pauses.

Les minutes sont réparties en **apport** (théorie courte, quiz téléphone inclus), **pratique** (les participants manipulent, ou dictent au formateur), **échange** (tour de table, débrief, évaluation).

| # | Horaire | Min | Séquence (partie de la fiche) | Apport | Pratique | Échange |
|---|---|---|---|---|---|---|
| 1 | 09h00 | 20 | **Ouverture** : cadre, tour de table (positionnement), test de connexion des outils | 8 | 5 | 7 |
| 2 | 09h20 | 30 | **I.1 Trois outils, une seule question** : qui a raison, qui invente ? | 5 | 20 | 5 |
| 3 | 09h50 | 25 | **I.2 Sûre d'elle et pourtant fausse** : comprendre (prédire le mot probable), démasquer ; quiz 3 questions | 12 | 8 | 5 |
| — | 10h15 | 15 | Pause | | | |
| 4 | 10h30 | 20 | **I.3 Ce que vous tapez part où ?** réglages, qui peut lire ; quiz 3 questions | 10 | 6 | 4 |
| 5 | 10h50 | 40 | **I.4 La bonne demande** : gabarit, avant / après, chacun réécrit la sienne | 8 | 28 | 4 |
| 6 | 11h30 | 60 | **II.a Tous les élus** : dossier de conseil en une page, réponse à un habitant, vœux ou discours | 5 | 48 | 7 |
| — | 12h30 | 75 | Déjeuner | | | |
| 7 | 13h45 | 45 | **II.b Cas de délégation, tour 1** (cas choisis avec la commune) | 3 | 36 | 6 |
| 8 | 14h30 | 45 | **II.c Cas de délégation, tour 2** | 3 | 36 | 6 |
| — | 15h15 | 15 | Pause | | | |
| 9 | 15h30 | 40 | **III Avant de signer, avant de cliquer** : responsabilité, ce qui ne se tape jamais, faux message au nom de la mairie ; quiz | 12 | 20 | 8 |
| 10 | 16h10 | 45 | **IV Qui fait quoi ?** données, règlement européen, mention aux habitants, logiciel doté d'IA ; quiz | 25 | 15 | 5 |
| 11 | 16h55 | 80 | **V Atelier final** : règles d'usage en petits groupes, mise en commun, quiz final et satisfaction | 5 | 50 | 25 |
| | | **480** | **Total (pauses : 30 min)** | **96** | **272** | **82** |

**Contrôle de la contrainte « pratique > moitié »** : 272 min sur 480 = **57 %** (60 % hors pauses). Marge de 32 min avant de passer sous 50 %. La partie IV est la plus « cours » : c'est là que la tentation de parler est la plus forte, on la tient à 25 min d'apport.

**Variables d'ajustement le jour J** (inscrites dans les notes) : II.b et II.c sont **extensibles ou réductibles** (un cas de moins = −20 min rendus à I.4 ou V) ; I.3 est comprimable à 10 min si la salle est à l'aise ; l'ouverture peut perdre 5 min si le positionnement a été fait sur papier avant.

---

## 2. Mode de pratique, visio, deux animateurs

### 2.1 Les deux modes de pratique (valables pour toutes les séquences de pratique)

| | **Mode A : chacun manipule** | **Mode B : le formateur pilote** |
|---|---|---|
| Quand | Visio ; présentiel avec portable connecté, ou à défaut smartphone | Aucun équipement possible, ou panne, ou groupe en difficulté |
| Qui tape | Chaque participant, sur ses documents fournis | Le formateur au grand écran ; un élu dicte, la salle commente |
| Rythme | Consigne projetée → 8-15 min de travail → 2-3 résultats comparés | Démo directe → la salle dicte la consigne suivante |
| Rôle du 2ᵉ animateur | **Circule** (ou surveille le chat) pour débloquer | Prend la parole de la salle, note les idées sur le deck |

La fiche d'exercice (§4.3) porte **les deux jeux d'étapes**. Un interrupteur global « Mode de pratique » (comme l'interrupteur direct ⇄ enregistré, ADR-020) permet de basculer **toute la journée ou une seule fiche**, en un clic, sans changer de deck. Défaut : A en visio, A en présentiel si l'organisme confirme les équipements (recueil des besoins), B sinon.

> **Écart à acter** : `programme-valide.md` §2 pose « on ne met pas l'IA dans les mains des participants » (repris dans ADR-019). La fiche d'IFELC prévoit l'inverse, et elle **prévaut**. Le principe d'origine devient le mode B (repli), pas la règle. Les kits `cas/*.md` écrits pour « un élu pilote » sont à **réadapter**, pas à réécrire (mêmes prompts, étapes différentes).

### 2.2 Visio : la même journée

- **Écran partagé** : le formateur partage la **fenêtre projetée** du deck (une seule fenêtre, ce qui limite la synchro de la vue présentateur, voir risques), garde la vue présentateur sur un second écran.
- **Quiz et sondages** : la slide affiche le **code à 6 caractères en grand** + l'adresse écrite (pas seulement un QR code, qu'on ne scanne pas depuis le même écran). Le co-animateur le colle dans le **chat**. Un participant en visio peut répondre depuis son téléphone ou depuis un autre onglet de son ordinateur.
- **Atelier en groupes (II et V)** : salles de sous-groupes de la plateforme de visio (3 à 5 personnes), avec une **fiche de groupe** à ouvrir (PDF du kit remis la veille). Retour en plénière, un rapporteur par groupe.
- **Vidéos enregistrées** : partager le **son** de la fenêtre ; sinon lire la vidéo depuis le lecteur du formateur.
- **Taille de groupe** : au-delà d'une douzaine de participants en visio, la pratique en mode A demande un second animateur actif (question 4).
- Un paramètre de session `lieu=visio` adapte les consignes (code en grand, « écrivez dans le chat », salles) ; à ne coder qu'à l'étape 7, après essai réel.

### 2.3 Deux animateurs : qui fait quoi

Hypothèse : **A = animateur principal** (parole, théorie, pilotage du deck), **B = co-animateur** (terrain, chat, technique, chronomètre). Les rôles s'**inversent par partie** pour reposer la voix et varier la présence.

| Séquence | A (principal) | B (co-animateur) |
|---|---|---|
| 1 Ouverture | Accueille, cadre, tour de table | Récolte les besoins notés, prépare les comptes d'outils, ouvre la session de quiz |
| 2-5 Partie I | I.1 et I.2 | I.3 et I.4 |
| 6-8 Partie II | Ouvre chaque cas, débrief | Circule / chat, **assiste les participants en difficulté**, relève les perles et les erreurs de l'IA à montrer |
| 9 Partie III | Responsabilité et données | Pilote l'exercice « faux message » (mise en scène) |
| 10 Partie IV | Cours + quiz | Garde le temps, ramasse les questions juridiques (« à vérifier » en séance) |
| 11 Partie V | Lance les groupes, mise en commun | Anime l'évaluation et la satisfaction ; émargement de l'organisme |

Techniquement : **rien de nouveau côté serveur**. On ajoute (a) un bloc `<Roles A="…" B="…" />` dans les `<Notes>` de chaque slide (HTML mort, compatible avec le clonage des notes, voir `PLAN-V3.md` §1), (b) une **page imprimable « déroulé à deux »** (horaires, rôles, matériel, plan B), générée depuis le frontmatter des modules.

---

## 3. État des lieux : ce qui est réutilisable (noms exacts)

### 3.1 Moteur et composants (réutilisables tels quels)

| Besoin | Fichier(s) | Verdict |
|---|---|---|
| Deck 16:9, étapes, clavier, plein écran, vue présentateur, notes, chrono | `components/presenter/Deck.tsx`, `Slide.tsx`, `Step.tsx`, `Notes.tsx`, `SessionContext.tsx`, `useDeckStore.ts`, `ModuleGate.tsx` ; `styles/deck.css`, `slides.css` | Oui |
| Quiz téléphone, sondage, nuage de mots, podium | `components/pedagogy/Quiz.tsx`, `Poll.tsx`, `WordCollect.tsx` ; `components/live/LiveHost.tsx` (`useLiveActivity`, `LiveJoin`, `Leaderboard`) ; `lib/live.ts` ; `app/jouer/PlayClient.tsx` ; `supabase/live-schema.sql` ; `scripts/live-load-test.mjs` | Oui (test de charge OK à 60 joueurs, `PROGRESS.md`) |
| Fiche de démo : 2 slides, étapes révélées, prompt à copier, plan B en notes | `components/demo/DemoSheet.tsx`, `CopyPrompt.tsx` ; collection `fiches` (`velite.config.ts`, `lib/content.ts` : `getFiche`, `getFiches`) ; `styles/demo.css` | Oui, **point de départ** de la fiche d'exercice. `DemoSheet` accepte déjà `formation="elus-socle"` : les fiches existantes se réutilisent sans copie |
| Direct ⇄ enregistré (touche D, global + par fiche, vidéo avec repli) | `components/demo/DemoStage.tsx`, `useDemoMode.ts` | Oui, **modèle** de l'interrupteur de pratique |
| Vote qui choisit les cas | `components/demo/DemoVote.tsx`, `DemoVoteClient.tsx`, `ChoiceGate.tsx` | Oui : base de la bibliothèque de cas |
| Mises en page, QR, captcha, carte d'arnaque, schémas | `components/pedagogy/Layout.tsx`, `Media.tsx`, `QRCode.tsx`, `ScamCard.tsx`, `Captcha.tsx` ; `components/diagrams/*` | Oui |
| Adaptation durée / public | `components/adapt/Level.tsx`, `Audience.tsx`, `Format.tsx` ; `lib/session.ts` (clé `elus` déjà présente) | Oui |
| Configurateur (`modules=`, case téléphone) | `app/formations/[slug]/configurer/SessionForm.tsx`, `page.tsx` | À étendre (paramètre `cas=`) |
| Impression A4 niveaux de gris, version élève / formateur | `styles/print.css`, `app/formations/[slug]/fiches/page.tsx`, `fiches/[fiche]/page.tsx`, `SheetControls.tsx` | Oui : base des livrables à emporter |
| Hub `/collectivites` | `app/collectivites/page.tsx`, `lib/collectivites.ts` | Pour mémoire ; un lien « Pour IFELC » est facultatif |

### 3.2 Contenu d'`elus-socle` : couverture réelle de la fiche 12

Modules existants dans `content/formations/elus-socle/modules/` ; fiches dans `fiches/`.

| Partie IFELC | Réutilisable | Écart |
|---|---|---|
| **Ouverture** | `01-accroche.mdx` (WordCollect, tour de table) | Ajouter le test de connexion, le mode de pratique, l'accroche IFELC |
| **I.1 Trois outils** | — | **À écrire** (aucune comparaison multi-outils). Les fiches `texte-reponse.mdx` et `conseil-resume.mdx` donnent le ton |
| **I.2 Sûre d'elle, fausse** | `06-ou-elle-se-trompe.mdx` (hallucinations, affaire Mata v. Avianca), `03-comment-ca-marche.mdx`, `03b-quiz-fonctionnement.mdx`, `02b-quiz-ia.mdx` ; fond : `offre/fond-theorie-n1.md` séquences 2-3 | Passer du « on regarde » au « on démasque » (exercice) |
| **I.3 Ce que vous tapez** | `13b-voix-et-regles.mdx` (3 règles d'or) ; fond : séquence 5 ; banque : `offre/evaluation.md` thème F | Séquence dédiée + exercice sur les réglages de confidentialité (défauts « à vérifier la veille », memo §2 et §8) |
| **I.4 La bonne demande** | Gabarit de prompt dans `evaluation.md` thème B ; `fiches/voeux.mdx` | Atelier avant / après à écrire |
| **II.a Tous les élus** | `fiches/conseil-resume.mdx`, `conseil-taches.mdx`, `conseil-mail.mdx`, `texte-reponse.mdx` (réponse à un habitant), `voeux.mdx` ; modules `08-histoire-conseil.mdx`, `09-voeux.mdx` | Discours (variante des vœux) ; passer en mode A |
| **II finances** | `fiches/finances.mdx` (règlement de subvention) ; kit `cas/finances-subventions.md` | « Chercher des financements puis **vérifier chaque piste** » absent en fiche |
| **II communication** | `fiches/affiche.mdx`, `image-village.mdx`, `musique-jingle.mdx`, `video-courte.mdx` ; `cas/affiches-ia.md` ; `12-creation.mdx` | **Bulletin municipal** et publication à écrire |
| **II urbanisme** | `fiches/urbanisme.mdx` (20 observations) ; kits `cas/urbanisme-plu.md` (flash 10 min), `urbanisme-enquete.md` | Fiche « traduire un document technique en langage clair » à tirer du kit PLU |
| **II enfance, écoles, solidarités** | `fiches/social.mdx` ; `fiches/vehicule-criteres.mdx` (cahier des charges) ; kits `cas/ecoles.md`, `social-ccas-jeunes.md`, `social-falc-canicule.md` | Fiche « cahier des charges / courrier aux familles, **sans confier les offres reçues** » à tirer de `ecoles.md` |
| **II associations, culture, sécurité** | `fiches/culture.mdx` ; kits `cas/planning-salles-culture.md`, `securite-tranquillite.md` | Fiche « note pour le conseil » et « s'inspirer d'autres communes » à tirer du kit sécurité |
| **Mécanisme de choix des cas** | `modules/11-tour-des-metiers.mdx` (`DemoVote` + `ChoiceGate`) | Généraliser en bibliothèque (§4.4) |
| **III Avant de signer** | `13-arnaques.mdx`, `13b-voix-et-regles.mdx`, `fiches/voix-clonee.mdx`, `ScamCard.tsx` ; banque `evaluation.md` thème G | **Responsabilité de l'élu** et « faux message au nom de la mairie : réflexes dans l'heure » à écrire. Base : memo §3 et §5 |
| **IV Qui fait quoi** | Rien en deck. Matière : `offre/memo-faits-a-verifier.md` §1, 2, 3, 4, 5, 7 (la **seule** source) ; `fiche-n3.md` (6 rubriques de charte) | **Presque tout à construire** (≈ 25 % de couverture selon la fiche) |
| **V Atelier final** | `15-cloture.mdx` (miroir de l'accroche), modèle de charte du N3 (`fiche-n3.md` §9, 6 rubriques : périmètre, usages permis, interdits, données, relecture et mention de l'IA, qui contacter) | Atelier en groupes, trame d'exercice, mise en commun à écrire |
| **Évaluation** | `offre/evaluation.md` : positionnement (§1), pré / post-test à 5 questions (§2), banque de 30 QCM (§3), attestation (§7) | À **relier** à ce qu'IFELC attend (question 8) |

### 3.3 Chiffres d'ensemble

18 modules et 17 fiches existent. Pour la fiche 12 : environ **9 fiches réutilisables** telles quelles ou presque (`conseil-resume`, `conseil-taches`, `conseil-mail`, `texte-reponse`, `voeux`, `finances`, `affiche`, `image-village`, `culture`), **3 modules** réutilisables avec retouches (`01`, `06`, `13b`), et **≈ 16 fiches à écrire** (§4.2).

---

## 4. Ce qui manque, et l'architecture proposée

### 4.1 Formation autonome `elus-ifelc` (recommandation) plutôt que `variantOf`

| | `variantOf: elus-socle` (ADR-015) | **Formation autonome `elus-ifelc`** (recommandé) |
|---|---|---|
| Fit avec le mécanisme | Prévu pour « V1 / V2 » d'un **même** cours, onglets dans le configurateur | Une journée **différente** (8 h, 5 parties, autre ordre) |
| Modules | Un dossier `elus-ifelc/modules/` de toute façon : **aucun partage de module** possible entre formations | Idem |
| Fiches | `DemoSheet formation="elus-socle"` marche dans les deux cas | Idem |
| Catalogue | Caché derrière l'original (`variantOf`) | Visible, sauf champ `unlisted` (à ajouter, 3 lignes dans `velite.config.ts` + `getCatalogueFormations`) |
| Risque | Onglets « V1 / V2 » trompeurs (la 7 h n'est pas une V1 de la 8 h) | Aucun |

Conséquence : on **copie et adapte** les 3 modules réutilisables (petits MDX), on **référence** les fiches existantes, on **écrit** le reste dans `content/formations/elus-ifelc/`. Les kits `.md` de `cas/` restent la source de rédaction (gelés une fois convertis, question 12 de `PLAN-V3.md`).

```
content/formations/elus-ifelc/
├─ index.mdx                    ← format unique `journee` (8 h), parcours: N1, unlisted
├─ modules/
│   00-ouverture … 11-atelier-final (voir §1) + 2 pauses
├─ fiches/                      ← nouvelles fiches (partie 4.2)
└─ (livrables)  modeles/ , trame/   ← source unique des livrables (§4.5)
```

Frontmatter de module : champs existants (`title`, `kind`, `duration`) + **`part`** (`ouverture`, `I`…`V`) + **`practiceMin`** (minutes de pratique, pour afficher et contrôler le « > 50 % » dans le déroulé) + **`roles`** (A / B).

### 4.2 Fiches à écrire (≈ 16)

| Séquence | Fiche | Notes |
|---|---|---|
| I.1 | `trois-outils` | Même question à 3 assistants. Question choisie pour **faire diverger** (un fait local vérifiable, une date, une référence). Les 3 outils : à choisir la veille (memo §8, offres changeantes). **Résultat non reproductible** → toujours une capture figée en plan B |
| I.2 | `demasquer` | Une réponse fausse mais sûre d'elle, à démasquer (source absente, chiffre précis) |
| I.3 | `ou-ca-part` | Trouver le réglage de confidentialité de son outil ; qui peut lire ? (défauts : à vérifier la veille) |
| I.4 | `bonne-demande` | Gabarit rôle / contexte / tâche / format / limites ; avant / après sur une demande réelle de l'élu |
| II.a | `discours` | Variante de `voeux` |
| II fin. | `finances-pistes` | Chercher des financements, puis **vérifier chaque piste** (source officielle). Tiré de `cas/finances-subventions.md` |
| II com. | `bulletin` | Bulletin municipal : articles, titres, relecture |
| II urb. | `urbanisme-clair` | Document technique en langage clair. Tiré de `cas/urbanisme-plu.md` |
| II éco. | `ecoles-courrier` | Courrier aux familles / cahier des charges ; **interdit : confier les offres reçues**. Tiré de `cas/ecoles.md` |
| II autres | `note-conseil` | Préparer une note pour le conseil |
| II sécu. | `autres-communes` | S'inspirer de ce que font d'autres communes, **avec vérification** (sécurité : sujets encore flous, voir `PROGRESS.md`) |
| III | `fichier-des-familles` | Tri rouge / orange / vert : fichier des familles, liste électorale, dossier d'agent. Version anonymisée jouable |
| III | `faux-message` | Mise en situation : un faux message au nom de la mairie circule ; les réflexes **dans l'heure** (qui prévenir, quoi conserver, quoi publier). Base : memo §5 (recours) et `13-arnaques.mdx` |
| IV | `checklist-logiciel` | Votre logiciel de mairie se dote d'IA : 8 à 10 questions avant d'acheter (réutilisation des données par le prestataire : CNIL 18/07/2024 ; DPD impliqué) |
| IV | `mention-habitants` | Cas à trancher : doit-on le dire ? (texte d'intérêt public, hypertrucage, courrier individuel) |
| V | `atelier-regles` | Trame de règles d'usage, 6 rubriques, rédaction en groupes |

Format de fiche : on **étend le schéma `fiches`** (`velite.config.ts`) plutôt qu'une nouvelle collection : `steps` (mode A), **`stepsPilot`** (mode B, optionnel : par défaut dérivé de `steps`), **`data`** (documents fournis, fictifs ou publics), **`models: true`** si le prompt va dans le livret, **`part`** (I à V), **`delegation`** (pour la bibliothèque), `planB` (déjà obligatoire).

### 4.3 Composants à créer ou à étendre

| Élément | Nature | Rôle |
|---|---|---|
| `PracticeSheet` (ou option de `DemoSheet`) | extension de `components/demo/` | Une fiche d'exercice : consigne (mode A) ou démo pilotée (mode B), données fournies, prompt à copier, temps imparti, « ce qu'on regarde » |
| `usePracticeMode` + interrupteur | client, même schéma que `useDemoMode.ts` | `practice-mode` global (`participants` / `ecran`) + surcharge par fiche, touche à choisir (P est déjà prise par le Deck, voir `PLAN-V3.md` §1) et bouton dans la barre présentateur |
| `Timer` de pratique | client | Minuteur visible, 5 / 10 / 15 min, fin discrète (le chrono présentateur existe) |
| `<Roles A B />` | serveur, dans `Notes` | Qui fait quoi, imprimé dans le déroulé |
| `CaseLibrary` | serveur + client | Voir §4.4 |
| `/formations/elus-ifelc/deroule` | page statique imprimable | Horaires, rôles, matériel, plan B, contrôle « > 50 % » |
| `JoinCode` grand format | extension de `LiveJoin` | Mode visio : code en gros + adresse écrite |

### 4.4 Partie II : une bibliothèque de cas, choisie avant la session

- **Étiquetage** : chaque fiche porte `delegation` (`tous`, `finances`, `communication`, `urbanisme`, `enfance`, `autres`) et `duration`. La bibliothèque = toutes les fiches de partie II.
- **Avant la session** (recueil des besoins) : dans le configurateur existant (`SessionForm.tsx`), cases à cocher **par délégation** → paramètre d'URL **`cas=resume-conseil,finances-pistes,…`** (même mécanique que `modules=`, ADR-003). Résultat : une URL de session par commune. Un **jeu par défaut** couvre « Tous les élus » (3 cas) + 2 cas de délégation.
- **Dans le deck** : `CaseLibrary` rend les fiches choisies, dans l'ordre des deux séquences II.b et II.c, en remplissant 90 min ; à l'ouverture de II.b, une slide « Votre carte des cas » rappelle le choix.
- **Le jour J** (« ajustés le jour de la formation ») : on **réutilise `DemoVote` + `ChoiceGate`** (ADR-021) sur la **liste restreinte** de la commune, pour trancher en séance (consultatif, le formateur décide).
- **Données de la commune** : cas sur « documents publics ou rendus anonymes ». Les documents de la commune (compte rendu de conseil, bulletin, règlement) sont **récoltés au recueil des besoins**, **anonymisés**, rangés **hors Git** (`private/communes/<slug>/`, dans `.gitignore`) et injectés dans les fiches par un identifiant. Sans documents de la commune, les fiches utilisent la commune fictive Valmont-sur-Aure.

### 4.5 Livrables à emporter (chaque élu repart avec)

1. **Livret de modèles de demandes** : 10 à 14 prompts testés, regroupés par délégation, chacun avec son gabarit et une ligne « à vérifier » (les prompts des fiches marquées `models: true`, **source unique**). Deux sorties : page web avec boutons Copier (QR code final) et **A4 imprimable** (`styles/print.css`, route sur le modèle de `fiches/page.tsx`).
2. **Trame de règles d'usage** : 1 à 2 pages à compléter, **6 rubriques** reprises du modèle de charte du N3 (périmètre ; ce que l'on peut faire ; ce qu'on ne tape jamais ; relecture, signature et mention de l'IA ; outils validés et logiciel de mairie ; qui contacter, DPD, révision). Une version **remplie en exemple** (commune fictive) et une version vierge. Sorties : A4 et **fichier Word modifiable** (les élus veulent la présenter au conseil, à produire avec la compétence docx, en dehors de la plateforme).
3. **Récap des 5 compétences** de la fiche (une page) et, si l'organisme le souhaite, le **post-test** (voir question 8).

---

## 5. Contenu de la partie IV (à construire, à partir du mémo)

Seule source : `offre/memo-faits-a-verifier.md` (consulté le 2 décembre 2026). **Tout ce qui n'y figure pas est marqué « à vérifier » et ne s'affiche pas comme un fait.** Revérifier la veille (liste du mémo, points 1, 2, 3, 5, 12).

| Sujet de la fiche | Ce qu'on peut dire (niveau du mémo) | « À vérifier » ou à ne pas dire |
|---|---|---|
| **Protection des données** | RGPD applicable aux collectivités ; **DPD obligatoire** pour une structure publique, mutualisable par convention (certain). Position CNIL du 18/07/2024 : partir d'un besoin, **lister usages autorisés et interdits**, vérifier la réutilisation des données par le prestataire, former (certain) | Pas de guide CNIL dédié aux collectivités trouvé (dire « à ma connaissance »). Ne pas dire « la CNIL interdit / autorise ChatGPT ». Le DPD n'est pas responsable en cas de fuite, la collectivité l'est |
| **Règlement européen** | Règlement (UE) 2024/1689 ; la commune est « déployeur » ; art. 4 **maîtrise de l'IA** (allégée en 2026) ; art. 50 transparence, applicable **depuis le 02/08/2026** ; haut risque reporté au **02/12/2027** ; usage courant (écrire, résumer) sans autorisation (certain, Commission européenne) | **Montant des amendes** : non vérifié, ne pas citer. Date transitoire du marquage technique (art. 50-2) : sources divergentes, ne pas citer. Règlement en simplification : dire « à ce jour » + date de la séance |
| **Mention de l'IA aux habitants** | Art. 50 : signaler hypertrucages ; **texte généré publié pour informer sur un sujet d'intérêt public**, sauf relecture humaine avec responsabilité éditoriale (certain). CRPA L. 311-3-1 : mention explicite pour une **décision individuelle** fondée sur un algorithme (probable) | **Pas d'obligation générale française** de mentionner « généré par IA » sur toute image ou tout texte (nuance du mémo). Courrier ordinaire écrit avec aide de l'IA : pas de règle trouvée → recommandation de bonne pratique, pas obligation. Article 226-8 : la mention n'a pas valeur de consentement |
| **Logiciel de mairie doté d'IA** | Questions de la CNIL (besoin concret, données réutilisées, DPD, formation, usages interdits) et art. 50 / haut risque si le logiciel décide (probable) | **Aucune section dédiée dans le mémo** : clauses du marché, hébergement, offre Copilot pour collectivités (« non recherchée »), seuil CRPA L. 312-1-3 (décret non vérifié) → tout **à vérifier**. La checklist est une aide de décision, pas un avis juridique |
| **Responsabilité de l'élu** (partie III) | « L'IA prépare, vous vérifiez et vous signez » ; la décision reste rattachée à une personne physique (Sénat, rapport n° 342, certain pour le principe ; conséquence : probable) | Régime exact (faute de service / personnelle) : dépend des faits. Aucune position de l'AMF ni jurisprudence trouvée. Ne pas citer d'article précis |
| **Règles communes élus / agents** | Reprise de la position CNIL (usages autorisés / interdits) et de l'art. 4 | Rien de spécifique aux élus dans la loi trouvée : c'est une **proposition à soumettre au conseil** |

Avertissement permanent sur les slides de la partie IV : « Ce n'est pas un avis juridique : renvoyer vers le DGS, le service juridique ou le DPD de la commune ». Mot du jour : **« à ce jour »**, avec la date de la séance.

---

## 6. Évaluation et animation « à deux » : rattachement à IFELC

La fiche attribue à l'**organisme** : positionnement (recueil + tour de table), questionnaire de connaissances en fin de session, satisfaction, émargement, attestation. Le deck **sert** ces moments, il ne les remplace pas.

- **Positionnement** : tour de table de l'ouverture (WordCollect) + feuille « Faisons connaissance » (`offre/evaluation.md` §1) si l'organisme n'en a pas.
- **Questionnaire de connaissances** : **quiz final de 10 questions sur téléphone** (banque `offre/evaluation.md` §3, thèmes A à G), en plus des mini-quiz de théorie (3 questions) aux séquences 3, 4, 9, 10. Les réponses du quiz téléphone sont **anonymes** (pseudos, purge à 48 h) : elles **ne constituent pas un relevé individuel** ; si IFELC veut une trace par personne, il faut un papier ou leur propre formulaire (question 8).
- **Satisfaction** : QR code vers le **formulaire de l'organisme** (`QRCode.tsx`), jamais le nôtre.
- **Pré / post-test** : les 5 questions de `evaluation.md` §2 peuvent servir de miroir d'ouverture / clôture, si l'organisme l'accepte.

---

## 7. Ordre de réalisation (étapes livrables)

Un commit par étape, branche de phase, chaque étape livrable seule. **Critère commun de fin d'étape** : `npm run build` et `npm run lint` sans erreur, **light et dark** vérifiés, vue **présentateur** (notes, bascule), vue **mobile** 375 px pour tout ce qui touche au téléphone (`/jouer`) ou à la navigation, `docs/PROGRESS.md` à jour. Estimations : développeur seul assisté par IA, relectures comprises.

| # | Étape | Ce qu'on voit | Vérification propre à l'étape | Durée |
|---|---|---|---|---|
| **0** | **Prérequis (formateur, hors code)** : valider ce plan, répondre aux questions §10, **mise en ligne Vercel** + variables Supabase (`docs/LIVE.md`), choisir les 3 outils d'IA de la partie I | Une adresse publique | QR code d'un quiz du pilote ouvert sur un vrai téléphone en 4G | 2-3 h |
| **1** | **Squelette `elus-ifelc`** : `index.mdx` (format `journee`, `unlisted`), 11 modules vides (`title`, `kind`, `duration`, `part`, `practiceMin`), page **`/deroule`** (horaires, total, **% de pratique calculé**), ADR-024 | La journée vue dans le configurateur et dans le déroulé, somme = 480 min, pratique ≥ 50 % | Build ; un module à `duration` fausse fait **échouer ou signaler** le total ; déroulé imprimable en A4, light et dark | 4-5 h |
| **2** | **Mode de pratique + fiche d'exercice** : `PracticeSheet`, `usePracticeMode`, interrupteur global + par fiche, champs `stepsPilot` / `data` / `part` dans le schéma, `Timer`, `<Roles>`, 1 fiche pilote (`bonne-demande`), ADR-025 | La même fiche en mode A puis B, un clic, dans les **deux** fenêtres | Synchro projeté ↔ présentateur ; notes avec rôles et plan B ; en mode B les étapes demandent « dictez » ; en mode A le texte reste lisible à 1280×720 réduit de moitié ; `prefers-reduced-motion` | 6-8 h |
| **3** | **Partie I** (ouverture, I.1 à I.4) : 4 modules + fiches `trois-outils`, `demasquer`, `ou-ca-part`, `bonne-demande` ; quiz téléphone 3 questions ×2 | Le **matin jusqu'à 11h30**, jouable | Test à 3 téléphones (QR, quiz, podium) ; **coupure du wifi** : mode salle / mains levées ; **capture de plan B** présente pour chaque fiche ; light / dark projetés | 10-14 h |
| **4** | **Partie II : bibliothèque de cas** : champs `delegation`, `CaseLibrary`, paramètre `cas=` dans `SessionForm.tsx`, slide « Votre carte des cas », vote du jour J (réemploi de `DemoVote`), **7 fiches** à écrire (`discours`, `finances-pistes`, `bulletin`, `urbanisme-clair`, `ecoles-courrier`, `note-conseil`, `autres-communes`) + adaptation en mode A des 9 fiches existantes, ADR-026 | Une URL par commune ; choix avant, ajustement en séance | `cas=` invalide → défaut + avertissement ; **le numéro de slide ne saute pas** après le vote (risque déjà identifié par `PLAN-V3.md`) ; 2 communes simulées aux cas différents | 14-20 h |
| **5** | **Parties III et IV** : modules, 5 fiches (`fichier-des-familles`, `faux-message`, `checklist-logiciel`, `mention-habitants`, plus la fiche de responsabilité), quiz ; **relecture de chaque fait contre le mémo** | L'après-midi jusqu'à 16h55 | Chaque fait de la partie IV porte son niveau (certain / probable / à vérifier) en notes ; **aucun montant, article ou date absent du mémo** ; relecture par le formateur (fait juridique) | 10-14 h |
| **6** | **Partie V + livrables** : `atelier-regles`, modules 11 (mise en commun, quiz final, QR satisfaction), **livret de modèles** et **trame de règles d'usage** (pages web, A4, `.docx`), ADR-027 | La journée entière + le dossier à emporter | Impression A4 **en niveaux de gris**, Chrome et Edge ; une trame tient en 2 pages ; chaque prompt du livret **testé** (résultat noté) ; trame relue par un non-juriste | 10-14 h |
| **7** | **Visio** : `lieu=visio` (code en grand, consignes « chat », salles), `JoinCode`, déroulé visio, fiches de groupe PDF | La même journée, pensée pour le partage d'écran | **Essai réel** avec 2-3 personnes sur la plateforme que l'organisme utilisera ; son partagé ; quiz depuis un onglet d'ordinateur | 5-7 h |
| **8** | **Répétition générale et durcissement** : journée chronométrée à deux (mode A puis mode B), projecteur, deux écrans, wifi coupé, checklist J-1, correctifs | Une journée sans toucher au code | Voir §8 ; écarts notés dans `PROGRESS.md` | 6-8 h |

**Total : ≈ 67 à 93 h** (dont ≈ 40 h de rédaction de contenu). **Ligne de coupe** si la date presse : étapes 0 à 3, 5, 6 et 8 en **mode B uniquement** pour la partie II (cas par défaut, sans `cas=` ni vote), livrables en A4 seulement (pas de Word), visio sans paramètre dédié (partage d'écran + code dans le chat à la main).

**Rien dans le plan n'ajoute de serveur, de compte ou de base** : ADR-001 et ADR-016 inchangés.

---

## 8. Risques et plan B hors ligne

| Risque | Gravité | Atténuation | Plan B |
|---|---|---|---|
| **Les participants n'ont pas tous un outil** (ordinateur, compte, forfait, limite d'usage gratuite) | Haute | Recueil des besoins : équipement, outil et compte la veille ; **binômes** ; trois outils d'avance connectés sur les portables des animateurs | **Mode B** en un clic, fiche par fiche |
| **Wifi de mairie saturé** (jusqu'à 40 appareils) | Haute | Test sur site ou 4G de partage ; consignes courtes ; quiz en mode salle si besoin | Mains levées ; IA en direct → **vidéos préenregistrées** (bascule globale) |
| **Un outil d'IA tombe, change de réponse ou de réglages** | Haute | C'est aussi une leçon ; **captures figées** par fiche ; trois outils au choix | Capture de plan B (obligatoire dans le schéma de fiche) ; vidéo |
| **Confidentialité** : un participant tape de vraies données dans son compte | Haute | Documents **fournis, fictifs ou anonymisés** ; règle posée dès l'ouverture ; « ne tapez que ce qui est à l'écran » | Le formateur reprend la main (mode B) |
| **Faits juridiques** faux ou périmés (partie IV) | Haute | Seule source = le mémo ; niveau de confiance en notes ; revérification la veille | Dire « à vérifier » plutôt qu'affirmer ; renvoyer au DGS / DPD |
| **Visio** : synchro présentateur ↔ projeté limitée à un navigateur ; pas de QR scannable | Moyenne | Fenêtre projetée partagée, code écrit en grand dans le chat ; essai réel en étape 7 | Piloter depuis la fenêtre projetée |
| **Site en ligne injoignable** | Haute | Déploiement testé 3 jours avant | `npm run build && npm start` sur le portable (statique) ; **mode téléphone indisponible** → mains levées |
| **Séquences II trop longues** (cas trop riches pour 20 min) | Moyenne | Durée par fiche affichée ; cas extensibles / réductibles | Couper un cas, reporter sur V |
| **Partie IV trop « cours »** | Moyenne | 25 min d'apport max, 3 exemples concrets, 15 min d'exercice | Passer à l'exercice, garder la théorie en livret |
| **Valeur juridique du quiz téléphone** (anonyme) | Moyenne | Cadrer avec l'organisme (question 8) | Questionnaire papier de l'organisme |
| **Dérive de périmètre** | Moyenne | Ce plan : mode de pratique, bibliothèque, livrables, visio, déroulé | Nouvelle version du PRD si le périmètre change (`CLAUDE.md`) |

**Plan B hors ligne** : (1) `npm run build && npm start` en local ; (2) vidéos dans `public/demos/elus-ifelc/` (hors Git) + bascule globale « enregistré » ; (3) **dossier papier** : déroulé à deux, fiches d'exercice A4, livret et trame imprimés par l'organisme, quiz papier (corrigés sur la fiche formateur) ; (4) mode B : tout passe par le portable du formateur, partage d'écran en visio ; (5) captures des résultats attendus dans les notes de chaque fiche. **Checklist J-1** : celle de `PLAN-V3.md` §6 + équipements confirmés par l'organisme, outils d'IA connectés et testés (3 comptes), documents de la commune anonymisés, mémo revérifié, `cas=` généré, déroulé imprimé, code de session testé en visio.

---

## 9. ADR à ouvrir (au moment du codage)

| ADR | Décision proposée |
|---|---|
| **ADR-024** | Formation autonome `elus-ifelc` (pas `variantOf`) ; champ `unlisted` ; modules copiés / adaptés, fiches référencées via `formation="elus-socle"` ; fiche 12 d'IFELC prévaut sur `programme-valide.md` |
| **ADR-025** | **Mode de pratique** (`practice-mode`, A « chacun manipule » / B « formateur pilote »), amende ADR-019 (« aucune IA dans les mains du public » devient le mode de repli) ; fiche d'exercice avec deux jeux d'étapes |
| **ADR-026** | **Bibliothèque de cas** par délégation, sélection par `cas=` dans l'URL, ajustement par vote le jour J ; documents de la commune hors Git |
| **ADR-027** | **Livrables à emporter** : source unique (prompts `models: true`, trame en MDX), sorties web + A4 + `.docx` |
| **ADR-028** | **Mode visio** (`lieu=visio`) et **rôles des deux animateurs** (`<Roles>`, page `/deroule`) |

---

## 10. Questions ouvertes pour le formateur

Recommandation entre parenthèses.

1. **Les 8 h** : pauses comprises ? Déjeuner hors décompte ? (hypothèse §1 ; à confirmer avec IFELC)
2. **Date de la première session** et **présentiel ou visio** pour celle-là (fixe la ligne de coupe).
3. **Outils d'IA** : quels trois pour « une même question » ? Compte gratuit suffisant ? Outil sans compte possible ? (à choisir la veille, memo §8)
4. **Co-animateur** : vos rôles A / B, un technicien ou un second pédagogue ? **Combien de participants maximum en visio** pour le mode A ? (12 à 15)
5. **Équipement en présentiel** : qui confirme, quand ? Y a-t-il un matériel de secours (portables prêtés) ? (recueil des besoins)
6. **Documents de la commune** : acceptez-vous de les demander à l'avance (compte rendu, bulletin, règlement) ? Qui les anonymise ? (vous, avec checklist)
7. **Qui possède les contenus** : le deck, les modèles et la trame restent-ils les vôtres, ou IFELC en demande la propriété / l'usage libre ? (à clarifier avant d'écrire les livrables)
8. **Évaluation** : IFELC attend-il le quiz sur son propre support ? Le quiz téléphone (anonyme) peut-il en tenir lieu ? Un pré / post-test est-il acceptable ? (papier IFELC pour la trace, quiz pour la dynamique)
9. **Trame de règles d'usage** : un fichier Word modifiable suffit-il ? IFELC veut-il son logo ou ses mentions ? (Word sans logo IFELC dans un premier temps)
10. **Partie IV** : qui relit les faits juridiques (vous seul, ou un juriste / DPD de l'organisme) ? Voulez-vous citer l'article du règlement, ou rester à « la loi européenne » ? (relecture externe + pas de numéro d'article à l'oral)
11. **Partie II** : combien de cas par commune (4 ou 5) et un jeu par défaut ? Garde-t-on le vote du jour J (consultatif) ? (jeu par défaut + vote court)
12. **Quiz** : podium et points (ambiance jeu) ou résultat de groupe seulement ? (groupe par défaut, podium désactivable)
13. **Visio** : quelle plateforme (Teams, Zoom, autre) et salles de sous-groupes disponibles ? (impose les consignes de l'étape 7)
14. **Le catalogue public** : `elus-ifelc` visible ou masqué (`unlisted`) ? (masqué)
15. **Branche** : une branche de phase `deck-ifelc` avec un commit par étape ? (oui)

---

## 11. Incohérences relevées entre les documents (à trancher, non tranchées ici)

1. `programme-valide.md` (7 h, « pas d'IA dans les mains des participants ») et `fiche-12-programme.md` (8 h, les participants pratiquent) : la fiche prévaut, mais `PLAN-V3.md`, ADR-019 et les kits `cas/` portent l'ancien principe (voir ADR-025 proposé).
2. `PLAN-V3.md` §7 question 8 et `evaluation.md` : le pré / post-test à 5 questions est écrit pour le N1 de 7 h ; la fiche 12 ne prévoit qu'un **questionnaire de fin** porté par l'organisme.
3. `docs/CATALOGUE.md`, `CONTENT_MODEL.md` §1 : la clé `elus` et le champ `parcours` n'y figurent pas encore (déjà noté dans `PROGRESS.md`) ; `TECH.md` annonce « aucune API route » alors que `app/api/editor` et `app/api/feedback` existent (relevé dans `cas/_integration-plateforme.md`).
4. Le mémo n'a **aucune section sur l'achat d'un logiciel doté d'IA** : toute la fiche `checklist-logiciel` reste « à vérifier » tant qu'elle n'est pas sourcée.
