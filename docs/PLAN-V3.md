# PLAN-V3 — Hub de formation centré collectivités

**Statut : plan v0 du 02/12/2026, à valider par le porteur de projet. Aucun code n'a été écrit, rien n'a été exécuté (lecture seule du dépôt).** Branche de travail : `claude/hub-v3-collectivites-398146`.
Sources : `docs/formations/elus-socle/programme-valide.md` (source de vérité), `cas/_integration-plateforme.md` (spec challengée au §5), `README.md`, `docs/LIVE.md`, et le code cité ci-dessous.

**Si on ne lit qu'un paragraphe.** Le moteur (Deck, quiz et sondages sur téléphone, notes, vue présentateur, catalogue) couvre déjà environ 60 % du besoin. Il manque quatre briques : une **fiche de démo** (unité de contenu, projetée et imprimée depuis la même source), la **bascule direct / préenregistré**, le **vote qui choisit un cas**, et la **version imprimable**. Plus un **hub `/collectivites`**. Le plus gros du travail n'est pas le moteur (≈ 35 à 47 h) mais le **contenu** (15 séquences, une quinzaine de fiches, des vidéos : ≈ 25 à 35 h). Deux prérequis hors code bloquent le mode téléphone : **la mise en ligne Vercel** (pas faite) et un déroulé à 2-3 téléphones (pas fait).

---

## 1. État des lieux : ce que le moteur permet déjà

| Besoin | Ce qui existe (fichier) | Suffit ? |
|---|---|---|
| Projeter un cours 16:9, étapes, clavier, plein écran | `components/presenter/Deck.tsx` : slides repérées dans le DOM (`[data-slide]`, `[data-step]`), `MutationObserver` sur le décompte, touches `→ ← espace R T F B P Fin Échap` ; `Slide.tsx`, `Step.tsx` ; styles `styles/deck.css`, `styles/slides.css` | Oui |
| Vue présentateur, notes, chrono | `PresenterPanel` dans `Deck.tsx` (`?vue=presentateur`), `Notes.tsx` (`<aside data-notes hidden>`), synchro des deux fenêtres par `localStorage` (`useDeckStore.ts`, ADR-012) | Oui (même navigateur seulement) |
| Quiz sur téléphone | `components/pedagogy/Quiz.tsx` (props `id`, `seconds`, `label`), `components/live/LiveHost.tsx` (`useLiveActivity`, `LiveJoin`, `Leaderboard`), `lib/live.ts`, `app/jouer/PlayClient.tsx`, `supabase/live-schema.sql` ; test de charge OK à 60 joueurs (PROGRESS, 22/11) | Oui, tel quel |
| Vote / sondage | `components/pedagogy/Poll.tsx` : barres, vote téléphone (`kind: "poll"`) ou mains levées (+ / −). Les compteurs ne sont pas exposés (`combine`, `percentages` internes) | Affiche, ne décide pas |
| Nuage de mots, miroir début / fin | `WordCollect.tsx` (bimode) | Oui (accroche, clôture) |
| Mises en page de slide | `components/pedagogy/Layout.tsx` (`Card`, `Columns`, `Points`, `Quote`, `Excerpt`, `Pillars`), `Media.tsx` (placeholder si pas d'image), `ScamCard.tsx`, `Captcha.tsx`, `QRCode.tsx`, schémas `components/diagrams/*` (`NextWord`, `Embeddings3D`, `Rings`…) | Oui, réutilisables pour la théorie |
| Adapter niveau / public / durée | `components/adapt/Level.tsx`, `Audience.tsx`, `Format.tsx` ; `lib/session.ts` (`LEVELS`, `AUDIENCES`, `FORMATS`, `LABELS`, URL `niveau/public/format/modules/telephone`) | Oui, sauf la clé `elus` |
| Contenu : collections typées | `velite.config.ts` (`formations`, `modules`), `lib/content.ts` (`getFormation`, `getModules`, `getCatalogueFormations`, `getVersions`) | À étendre |
| MDX rendu côté serveur | `components/mdx/MDXContent.tsx` (pas de `"use client"`) + `components/mdx/components.tsx` (liste des composants MDX) : un composant serveur peut donc lire Velite | Oui, point clé de l'architecture |
| Page de session et configurateur | `app/formations/[slug]/session/page.tsx` (rend **tous** les modules, `ModuleGate` filtre côté client), `configurer/page.tsx`, `configurer/SessionForm.tsx` (case « Réponses par téléphone ») | Générique, rien à changer pour `elus-socle` |
| Catalogue « streaming » | `components/catalogue/Catalogue.tsx` (rangées par pilier, rangée « grand public » par tag `grand-public` ou public `seniors`), `Poster.tsx` (une composition par pilier), `app/formations/page.tsx` | À enrichir (rangée Collectivités) |
| Accueil | `app/page.tsx` : bloc « Positionnement » provisoire, CTA « Se former », lien « Formation pilote » | À remplacer / compléter |
| Copier un prompt | `app/guides/ia-au-quotidien/CopyButton.tsx` (local à ce guide) | À mutualiser |
| Impression | **Rien** : aucune occurrence de `print` dans `styles/*.css` ni `app/globals.css` | À créer |
| Vidéo préenregistrée | **Rien** de dédié (`Media.tsx` ne sait que les images) | À créer |

**Ce qui est vérifié et qui conditionne l'architecture**
- Le Deck compte les slides **dans le DOM** : un composant qui émet plusieurs `<Slide>` fonctionne sans changer le Deck. Un `ModuleGate` (ou un futur `ChoiceGate`) qui ne rend rien fait simplement disparaître les slides du décompte.
- `Notes` est **cloné** (`cloneNode`) dans le panneau présentateur : tout ce qui est dedans est du HTML mort, **sans gestionnaire React**. Un bouton « Copier » ne peut donc pas y vivre en React (voir §3.4).
- Les slides non actives sont `inert` : seul le contenu de la slide courante réagit aux clics.
- Une activité téléphone s'ouvre quand sa slide est active (`useSlideActive`) : **une activité (quiz, sondage, mots) par slide**, `id` unique dans le deck.
- Les touches `espace` et `Entrée` avancent le Deck sauf si la cible est un `button` ou un lien (`onButton`) : un `<video>` ayant le focus déclencherait « suivant ». À corriger pour la vidéo.
- La synchro présentateur ↔ projeté repose sur `localStorage` : **même navigateur, même profil**. Suffisant pour un portable + projecteur, à tester en visio (partage d'une seule fenêtre).
- Le QR code pointe vers `NEXT_PUBLIC_SITE_URL` (`lib/live.ts`) : sans site en ligne, **pas de mode téléphone** (téléphone et Supabase ont besoin d'internet).

---

## 2. Ce qui manque

1. La clé de public `elus` (aux trois endroits, voir §3.1) et un champ pour situer une formation dans l'offre (N1 / N2 / N3).
2. La **fiche de démo** comme unité de contenu : collection Velite, composant projeté, composant imprimé.
3. Le **bouton Copier** générique, qui marche aussi dans le panneau de notes.
4. La **bascule direct ⇄ préenregistré** (un clic, une touche, interrupteur global) et un lecteur vidéo qui ne casse pas les touches du Deck.
5. Le **vote qui décide** (`usePollResults`, choix du cas par le formateur, masquage des cas non choisis).
6. La **version imprimable** A4 (`styles/print.css`, routes).
7. Le **hub `/collectivites`** : accueil V3, parcours N1 → N2 → N3, délégations, formats présentiel / visio.
8. Le **contenu** : 15 séquences, ≈ 15 fiches, vidéos. Cartographie des trous au §3.7.
9. **Hors code** : mise en ligne Vercel + variables d'environnement, déroulé à 2-3 téléphones, vidéos à enregistrer.

---

## 3. Architecture proposée

Principe : **rien de nouveau côté serveur** (ADR-001 / ADR-016 inchangés), un seul nouveau type de contenu (la fiche), des composants qui s'appuient sur `Slide`, `Step`, `Poll`, `Quiz`, `useDeckStore` tels quels.

### 3.1 Frontmatter

**Clé `elus`** (même commit, trois endroits) : `velite.config.ts` (enum `audience`), `lib/session.ts` (`AUDIENCES` + `LABELS.audience.elus = "Élus"` : le `satisfies` de TypeScript l'imposera, et `Catalogue.tsx` lit `LABELS.audience`), `docs/CONTENT_MODEL.md` §1 et §5.

**Formation `content/formations/elus-socle/index.mdx`** (champs existants + un nouveau) :

```yaml
title: L'IA au quotidien
subtitle: pour les élus
slug: elus-socle
pillar: impact              # à confirmer (question 10)
status: pilote
number: 15                  # suite de CATALOGUE.md
tags: [collectivites]       # alimente la rangée « Collectivités » du catalogue
audiences: [elus, seniors]
levels: [decouverte]        # N1 ; N2 = intermediaire, N3 = expert (aucun libellé spécial)
formats:
  journee: ["01", "02", …]  # un seul format : la journée de 7 h
parcours: N1                # NOUVEAU, optionnel : N1 | N2 | N3, utilisé par le hub
```

On garde `levels` pour la mécanique (`<Level>`, configurateur) et `parcours` pour l'offre commerciale : pas de table de libellés par public (l'option « b » de la spec est abandonnée, on évite un second vocabulaire).

**Module** : mêmes champs (`title`, `kind`, `duration`, `durations`, `levels`). Deux valeurs ajoutées à l'enum `kind` : `demo` (séquence de fiches) et `pause` (slide « retour à 10h45 » avec l'heure de reprise).

**Fiche de démo** `content/formations/elus-socle/fiches/<id>.mdx`, nouvelle collection Velite `fiches` (motif `formations/*/fiches/*.mdx`). C'est la traduction directe de la demande : *objectif, étapes numérotées, prompt à copier, ce qu'on observe, question à la salle, plan B*.

```yaml
title: Résumer le conseil en 5 lignes
order: 1
duration: 10                       # minutes en salle
tool: Assistant IA (texte)         # une ligne, affichée sur la fiche
objective: Voir qu'une IA résume un long texte, et où il faut relire.
steps:                             # numérotées automatiquement, 3 à 6, verbes à l'impératif
  - Le formateur colle le compte rendu du conseil (fictif).
  - Un élu dicte la consigne à voix haute.
  - Le formateur lance, la salle lit la réponse.
prompts:                           # 1 à 3, chacun avec un bouton Copier
  - label: La consigne
    text: "Tu es l'assistant du maire. Résume ce compte rendu en 5 lignes…"
observe:                           # ce qu'on regarde dans la réponse
  - Les décisions sont-elles toutes là ?
  - Un chiffre a-t-il changé ?
question: Que changeriez-vous dans cette consigne ?   # posée à la salle
planB: Capture d'écran du résultat attendu (vidéo hors ligne si l'outil tombe).
video: mini-bus-resume.mp4         # optionnel, fichier dans public/demos/elus-socle/
```

Le **corps MDX** de la fiche porte, si besoin, les **données fictives** (transcript, courrier, tableau) : elles s'affichent dans un bloc « Données fictives » et s'impriment. Les noms propres sont ceux de la commune fictive Valmont-sur-Aure des kits.

Validation au build (Velite) : 3 à 6 `steps`, au moins 1 `prompt`, `objective`, `question` et `planB` obligatoires. Un oubli fait échouer le build avec le nom du champ.

> **Ce que le formateur voit en projection** : objectif, étapes, prompt, observation, question. **Ce qu'il garde pour lui** : le plan B et le détail « ce qu'on observe » vont dans les notes du présentateur (et sur la fiche imprimée « formateur »). À confirmer (question 4).

### 3.2 Composants (nouveaux dossiers `components/demo/`, `components/hub/`)

| Composant | Serveur / client | Rôle |
|---|---|---|
| `DemoSheet` | serveur | `<DemoSheet id="mini-bus-resume" />` dans un module MDX. Lit la fiche (`lib/content.ts` : `getFiche`, `getFiches`) et émet **2 slides** : **A « La démo »** (objectif, étapes révélées une à une avec `Step`, prompt avec Copier, bascule direct / enregistré) et **B « On regarde »** (observation, puis question à la salle). Génère aussi le bloc `<Notes>` (plan B, données, script). Enregistré dans `components/mdx/components.tsx`. |
| `CopyPrompt` | client | Bouton Copier (`navigator.clipboard`, repli : sélection du texte). Fonctionne par **attribut** `data-copy` et un seul écouteur de clic délégué monté par le Deck, donc aussi dans le panneau de notes cloné. Remplace `CopyButton.tsx` du guide dans un second temps (sans toucher le guide à cette étape). |
| `DemoModeToggle` | client | Interrupteur « Direct ⇄ Enregistré » sur la slide A (visible seulement en vue projetée, jamais à l'impression). Touche **D**. Valeur dans le store : clé `demo-mode:<id>`, avec une valeur globale `demo-mode` (interrupteur « Toutes les démos : enregistrées » dans la barre présentateur). |
| `DemoVideo` | client | `<video controls preload="metadata">` sur `/demos/elus-socle/<fichier>`. Fichier absent ou erreur : bloc « Vidéo à enregistrer » (comme le placeholder de `Media.tsx`), jamais d'écran cassé. |
| `DemoVote` | serveur + client | `<DemoVote id="tour-metiers" fiches={["finances", "culture", …]} />` : titres lus dans les fiches, bascule sur `Poll` (téléphone ou mains levées), puis « Cas en tête : X » et trois boutons pour le formateur : *Jouer X*, *Choisir un autre*, *Tirer au sort* (égalité). Écrit la clé `demo-choice:<id>`. |
| `ChoiceGate` | client | `<ChoiceGate vote="tour-metiers" fiche="finances">` n'affiche ses slides que si la fiche est choisie ; **choix vide = tout s'affiche** (rien ne disparaît par accident). |
| `PrintSheet` | serveur | Mise en page A4 d'une fiche (voir 3.5). |
| `HubParcours`, `HubDelegations`, `HubJournee` | serveur | Sections de la page `/collectivites` (voir 3.6). |

**Modifications d'existant (petites, listées pour validation)**
- `components/pedagogy/Poll.tsx` : extraire `usePollResults(id, options)` → `{ counts, total, leader }`. Le rendu du `Poll` ne change pas.
- `components/presenter/Deck.tsx` : (a) ne pas traiter `espace` / `Entrée` / flèches quand la cible est un `VIDEO` ; (b) écouteur de clic délégué pour `[data-copy]` ; (c) touche `D` ; (d) bouton « Démos : direct / enregistrées » dans `PresenterPanel`. Aucune autre logique de navigation touchée.
- `velite.config.ts` : clé `elus`, `parcours`, `kind` (+ `demo`, `pause`), collection `fiches`.
- `lib/session.ts` : clé `elus` et libellé.
- `components/catalogue/Catalogue.tsx` : rangée « Collectivités » (par tag `collectivites`, sur le modèle de la rangée grand public).

### 3.3 Routes

Toutes statiques (`generateStaticParams`), `robots: { index: false }` sauf le hub. **Aucune route d'API.**

| Route | Fichier | Contenu |
|---|---|---|
| `/collectivites` | `app/collectivites/page.tsx` | Hub V3 (3.6) |
| `/formations/[slug]/session` | existant | La journée projetée. Aucun changement |
| `/formations/[slug]/fiches` | `app/formations/[slug]/fiches/page.tsx` | Index des fiches (titre, durée, outil) + « Imprimer toutes les fiches » |
| `/formations/[slug]/fiches/[fiche]` | `app/formations/[slug]/fiches/[fiche]/page.tsx` | Une fiche en page A4, lisible à l'écran, imprimable. `?version=eleve` masque la partie formateur |

On **abandonne** la route `/imprimer` à trois pièces de la spec : une seule page par fiche, deux versions par un paramètre.

### 3.4 Mode téléphone

Rien de nouveau dans le schéma ni dans `lib/live.ts` (ADR-016 inchangé). Usage prévu :

- **Théorie du matin** : `<Quiz seconds={30} … />` (la valeur par défaut de 20 s est courte pour un public senior), 2 à 4 quiz par séquence, un `<Leaderboard />` au quiz d'étape de 3h00. Le podium peut mal passer auprès d'élus : option pour le masquer (question 8).
- **Vote du cas** : `Poll` avec `prompt` (le téléphone affiche la question).
- **Jeu « Humain ou IA ? »** : version téléphone déjà décrite dans `cas/jeu-humain-ou-ia.md` §8.
- **Démos** : aucune activité téléphone (les téléphones affichent « regardez l'écran », `LiveIdle`). C'est voulu : *on ne met pas l'IA dans les mains*.
- **Case « Réponses par téléphone »** cochée par défaut pour `elus-socle` si Supabase est configuré (petit paramètre du configurateur, à valider).
- **Visio** : `LiveJoin` affiche déjà le code à 6 caractères et l'adresse en texte à côté du QR code, utilisables depuis un partage d'écran. Les consignes de la journée sont dans `niveau-1.md` (« En visio »).
- **Plan B natif** : sans réseau ou sans Supabase, `Quiz` et `Poll` repassent en mains levées (+ / −, touche suivante pour révéler). Aucun développement.

**Plan de la journée en modules** (`programme-valide.md` §3, 15 modules) et état du contenu source :

| Module | Séquence | Min | Mécanique | Source existante | Trou |
|---|---|---|---|---|---|
| 01 | Accroche | 20 | `WordCollect`, `Poll` | `niveau-1.md` | non |
| 02 | C'est quoi l'IA | 40 | théorie + 3-4 `Quiz` | `offre/fond-theorie-n1.md` | slides à écrire |
| 03 | Comment elle fonctionne | 30 | schémas du pilote + 2-3 `Quiz` | `components/diagrams/*` | slides à écrire |
| 04 | Pause | 15 | slide `pause` | — | non |
| 05 | Ce qu'elle sait faire | 45 | 5 fiches (texte, image, voix, musique, vidéo) | `affiches-ia.md` (image) | **voix, musique, vidéo : pas de kit** |
| 06 | Où elle se trompe | 30 | 2-3 fiches « ratés » | pièges dispersés dans les kits | **fiches à écrire** |
| 07 | Quiz d'étape + Humain ou IA ? | 30 | `Quiz`, `Leaderboard`, `Media` | `jeu-humain-ou-ia.md` | médias à produire |
| 08 | Histoire : du conseil au véhicule | 45 | 2-3 fiches | `mini-bus-dgs.md` (6 prompts) | converti en fiches |
| 09 | Discours / vœux | 15 | 1 fiche | — | **pas de kit** |
| 10 | Pause | 15 | `pause` | — | non |
| 11 | Tour des métiers (5 cas flash) | 50 | **vote** + 5 fiches de 10 min | `finances-subventions`, `planning-salles-culture`, `social-falc-canicule`, `urbanisme-enquete`, `mail-agenda-connecte` | kits de **60 min** à ramener à 10 min ; urbanisme et social « à refaire » (programme §4) |
| 12 | Création : affiche, musique, vidéo | 25 | 1-2 fiches | `affiches-ia.md` | musique, vidéo : pas de kit |
| 13 | Arnaques, voix clonée, 3 règles d'or | 30 | `ScamCard`, `Captcha`, 1 fiche voix | `ScamCard` du pilote ; mémo faits §12 | **fiche voix clonée à écrire** |
| 14 | Questions libres | 15 | slide d'attente | — | non |
| 15 | Clôture : une habitude | 15 | `Pillars`, miroir, avis `Poll` | pilote (récap, miroir, avis) | adapter |

### 3.5 Impression

- Nouveau `styles/print.css`, importé dans `app/globals.css` (comme `deck.css`). `@page { size: A4; margin: 14mm }`, corps 11 pt, titres Poppins.
- **Aucune couleur en dur** : sous `@media print`, on redéfinit les variables sémantiques (`--bg`, `--text`, `--surface`, `--border`) à partir des tokens existants, fond blanc, orange réservé à la ponctuation. Vérifier en niveaux de gris : l'information ne repose jamais sur la couleur seule.
- Masqués à l'impression : bascule direct / enregistré, boutons Copier, `ThemeToggle`, `FeedbackOverlay`, vidéo (remplacée par la mention « vidéo : <fichier> »).
- `break-inside: avoid` sur les étapes, prompts et blocs de données ; en-tête / pied de page : nom de la formation, de la fiche, « Données fictives ».
- Enregistrement en PDF par l'impression du navigateur. Pas de génération côté serveur.
- Le Deck 16:9 n'est pas concerné ; on ajoute seulement un `@media print` neutre (une slide par page) pour qu'un Ctrl+P accidentel soit lisible.

### 3.6 Hub `/collectivites` (V3)

- **Décision recommandée** : une **nouvelle page `/collectivites`**, plus un CTA « Collectivités » sur l'accueil, plutôt que de remplacer `app/page.tsx` tout de suite (question 2). Le catalogue `/formations` gagne une rangée « Collectivités ».
- **Contenu** (DA « Building things. », light et dark, aucune couleur en dur) :
  1. En-tête : « IA pour les élus », promesse en une phrase, le principe « on ne met pas l'IA dans les mains : le formateur pilote, un élu dicte, la salle vote ».
  2. **Parcours** en trois cartes reliées par le système de lignes de la DA : **N1 L'IA au quotidien** (disponible, boutons *Voir la journée*, *Lancer la session*, *Fiches imprimables*) → **N2 une formation par délégation** → **N3 Référent IA**.
  3. **N2 par délégation** : grille de 9 tuiles d'après `programme-valide.md` §4 (Finances, Culture et patrimoine, Vie locale, Urbanisme, Social, Transition écologique, RH-juridique-marchés, Écoles, Sécurité), chacune avec un statut honnête : *cas défini*, *en construction*, *nouvelle*, *optionnelle*, *à confirmer*. Source : un petit module typé `lib/collectivites.ts` (pas 9 fichiers MDX vides) ; une délégation qui devient une vraie formation `elus-<délégation>` y pointe.
  4. **La journée** : frise des 15 séquences avec les minutes, lue dans les modules (même logique que `episodesOf` dans `app/formations/page.tsx`), matin = théorie et quiz, après-midi = cas en direct.
  5. **Formats** : 7 h, présentiel ou visio, même programme, 5 à 40 personnes, ce qu'il faut côté salle (téléphone, feuille, stylo) ou côté visio.
- Aucune donnée commerciale (prix, agrément : `[à compléter]` dans le programme) sur le site public tant qu'elle n'est pas validée.
- **Visio** : pas de nouvelle clé de format. Un paramètre facultatif `lieu=visio` (page de session) n'est ajouté que si la répétition générale en montre le besoin (§4, étape 8).

### 3.7 Vidéos préenregistrées : où elles vivent

Les vidéos sont lourdes et ne doivent pas gonfler Git. Proposition : dossier `public/demos/elus-socle/`, **ignoré par Git** (`.gitignore`, avec un fichier `README` qui liste les noms attendus), servi par le build local pour la journée. `DemoVideo` gère l'absence de fichier. En ligne, elles ne seront disponibles que si le formateur les dépose (Vercel Blob est déjà une dépendance, mais exige du réseau : hors sujet pour le plan B). Décision à acter dans un ADR (question 5).

---

## 4. Ordre de réalisation

Une phase « V3 collectivités », un commit par étape logique (Conventional Commits), chaque étape livrable seule. **Chaque étape se termine par** : light **et** dark vérifiés, `npm run build` et `npm run lint` sans erreur, `docs/PROGRESS.md` à jour. Les durées sont celles d'un développeur seul assisté par IA, relectures et tests compris.

| # | Étape | Ce qu'on pourra voir | Critère de vérification | Durée |
|---|---|---|---|---|
| **0** | **Prérequis (formateur, hors code)** : valider ce plan, répondre aux questions §7, **mettre le site en ligne sur Vercel** avec `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` (`docs/LIVE.md`) | Une adresse publique | Le QR code d'un quiz du pilote ouvre `/jouer` sur un vrai téléphone en 4G | 2-3 h |
| **1** | **Fondations contenu** : clé `elus`, `parcours`, `kind`, collection `fiches` + `getFiche(s)`, squelette `elus-socle` (index + 15 modules vides à `title` / `kind` / `duration`), 1 fiche pilote (mini-bus : résumé du conseil) | `elus-socle` dans le catalogue et le configurateur ; un build qui échoue proprement si une fiche est incomplète | `npm run build` OK ; test volontaire : retirer `planB` → erreur nommant le champ ; light / dark du catalogue avec le public « Élus » | 4-5 h |
| **2** | **Fiche projetée** : `DemoSheet` (2 slides + notes), `CopyPrompt` + écouteur délégué, `styles/demo.css`, ADR-019 | La fiche pilote dans la session : étapes qui se révèlent, prompt copiable, slide « On regarde » | Light **et** dark ; **présentateur** : notes avec plan B, bouton Copier fonctionnel dans le panneau cloné ; **mobile** : la page de session ne casse pas ; lisibilité : capture 1280×720 réduite de moitié, étapes et prompt encore lisibles ; `prefers-reduced-motion` | 6-8 h |
| **3** | **Direct ⇄ préenregistré** : `DemoModeToggle`, touche D, interrupteur global dans la barre présentateur, `DemoVideo`, garde-fou clavier du Deck, `.gitignore` des vidéos, ADR-020 | Un clic (ou D) fait passer la slide de la fiche à la vidéo, et inversement, dans les deux fenêtres | Bascule synchronisée fenêtre projetée ↔ présentateur ; fichier absent → placeholder ; espace sur la vidéo ne change pas de slide ; **plan B réel** : `npm run build && npm start` avec wifi coupé, vidéo qui se lit | 3-4 h |
| **4** | **Théorie avec quiz téléphone** : modules 01 à 03 (+ 07 en squelette) avec `Quiz seconds={30}`, `Poll`, `WordCollect`, `Leaderboard` ; essai à 2-3 téléphones ; `node scripts/live-load-test.mjs 60 3` | La matinée jouable jusqu'à 1h30 avec quiz sur téléphone | Test de charge : 0 erreur, réponses en ≈ 300 ms ; déroulé complet à 3 téléphones (QR, quiz, révélation, podium) ; coupure du réseau d'un téléphone : le mode salle prend le relais ; projeté en light et dark, QR lisible du fond de la salle | 4-6 h + contenu |
| **5** | **Vote de la salle** : `usePollResults`, `DemoVote`, `ChoiceGate`, clé `demo-choice`, ADR-021 | Le module « Tour des métiers » : la salle vote, le formateur valide, seuls les cas retenus se jouent | Vote téléphone **et** mains levées ; égalité → tirage au sort ; retour arrière réversible depuis le présentateur ; choix vide → tous les cas ; **le numéro de slide ne saute pas** après validation (l'index du Deck est sauvegardé : à tester) | 4-6 h |
| **6** | **Version imprimable** : `PrintSheet`, `styles/print.css`, routes `/fiches` et `/fiches/[fiche]`, ADR-022 | Une fiche en A4, version élève et version formateur, PDF par l'impression du navigateur | Aperçu avant impression Chrome et Edge, A4 et Lettre ; **niveaux de gris** ; une fiche tient sur 1 page (2 avec les données) ; rien d'interactif visible ; light et dark sans effet sur le papier | 5-7 h |
| **7** | **Hub V3** : `/collectivites`, `lib/collectivites.ts`, rangée « Collectivités », CTA sur l'accueil, ADR-023 | La page d'accueil collectivités complète : parcours, 9 délégations avec statut, la journée, présentiel / visio | Light et dark ; **mobile** 375 px (cartes empilées, aucune coupure) ; focus clavier visible ; contraste (pas de texte orange ni cyan sur fond clair) ; aucun lien mort | 6-8 h |
| **8** | **Répétition générale et durcissement** : journée complète chronométrée, deux écrans, projecteur, wifi coupé, 3 téléphones ; checklist J-1 ; `lieu=visio` si nécessaire ; correctifs | Une journée de 7 h qui se déroule sans toucher au code | Voir la checklist §6 ; tous les écarts notés dans `PROGRESS.md` | 4-6 h |

**Total moteur : ≈ 38 à 52 h** (étapes 0 à 8). **Contenu** : ≈ 1,5 à 2 h par séquence (15) + ≈ 1 h par fiche (≈ 15, dont ≈ 6 sans kit de départ) + ≈ 2 h par vidéo préenregistrée (≈ 8) ≈ **45 à 60 h** si on veut tout ; on peut viser moins pour la première session.

**Ligne de coupe si la date presse** : étapes 0 à 5 + 8 donnent une journée projetable avec quiz, démos et vote. L'impression se fait alors en **Ctrl+P sur la page de fiche** (étape 6 allégée), le hub (étape 7) peut arriver après la première session, les vidéos sont enregistrées pour les 3 démos les plus risquées (voix, musique, vidéo).

**Hors plan, repoussé** : démos « outil codé par l'IA » dans un cadre isolé (`DemoFrame`, iframe sandbox + CSP, spec §2.4) ; conversion en format canvas (ADR-014, E5) ; N2 et N3 rédigés (autres phases) ; hub côté « organisme ».

---

## 5. Ce que la spec d'intégration doit changer (challenge)

La spec `cas/_integration-plateforme.md` est solide sur les risques mais elle **précède le programme validé** et n'a pas lu `README.md`. Points retenus, modifiés ou abandonnés :

| Point de la spec | Verdict | Pourquoi |
|---|---|---|
| Formats « 2 h / 4 h / 7 h emboîtés », « 1 à 3 cas par journée », `demi-journee` = 4 h | **Obsolète** | `programme-valide.md` : une seule formation de 7 h ; 5 cas flash de 10 min + une histoire de 45 min. `elus-socle` = format `journee` seul |
| Unité de contenu = « cas » à ~20 champs (`skillTags`, `variants`, `durations`, `quiz` ×4, `data`…) et slides générées (`CaseSlides`, `CaseQuiz`) | **Simplifié** | Les kits n'ont pas tous cette forme (`connexions-et-appareils.md` n'a pas de données, `jeu-humain-ou-ia.md` est un jeu de 12 éléments, `mail-agenda-connecte.md` a 7 prompts). La demande exprimée est une **fiche de démo** à six champs, plus facile à écrire à la main et à relire. Les données fictives restent dans le corps MDX |
| Quiz par cas (4 questions) | **Abandonné** | Les quiz sont dans la **théorie** du matin (programme §1 : « la théorie est animée avec des quiz sur téléphone »), pas à la fin des cas |
| `CaseVote` + `CaseGate` + vote consultatif + `usePollResults` | **Gardé** | Seul vrai changement dans un composant existant (`Poll.tsx`) ; confirmé par la lecture du code. On ajoute le tirage au sort et le test de l'index de slide |
| Une collection `cases` + les `.md` de `docs/` comme « source de rédaction » | **Gardé, avec une règle** | Deux copies du même contenu dérivent. Après conversion d'un kit en fiche, l'en-tête du `.md` indique « converti, la fiche fait foi » (question 12) |
| Routes `/cas`, `/cas/[cas]`, `/cas/[cas]/imprimer?piece=` | **Réduit** | `/fiches` et `/fiches/[fiche]?version=eleve`. Une page par fiche suffit |
| Table des slugs N2 : 7 formations `elus-*` | **Corrigé** | Le programme compte **9 délégations** (Écoles et Sécurité sont nouvelles, Urbanisme et Social « à refaire »). Le hub lit une liste typée, pas 7 formations vides |
| Libellés de niveau « Pratique / Maîtrise » pour les élus (option b) | **Abandonné** | `programme-valide.md` parle de N1 / N2 / N3 ; `parcours` suffit |
| `DemoFrame` (iframe sandbox + CSP) | **Repoussé** | Utile pour montrer un outil codé par l'IA, mais hors du besoin du jour J. Le formateur peut ouvrir le fichier en local |
| Estimation 27 à 36 h | **Revue** | Notre périmètre est plus large (bascule vidéo, hub, 15 séquences) : §4 |

**Vérifié dans le code, la spec avait raison** : pas d'`@media print`, le Deck compte les slides par le DOM, le `CopyButton` est local au guide, un `Poll` n'expose pas ses compteurs.
**Non vu par la spec** : les notes sont clonées (donc non interactives), `espace` sur une vidéo, la synchro limitée à un même navigateur, le QR code qui dépend de `NEXT_PUBLIC_SITE_URL` et d'un site pas encore en ligne, l'index de slide sauvegardé (un `ChoiceGate` qui bascule change le nombre de slides).

**Incohérences entre docs (signalées, pas tranchées)**
- `README.md` : « Mode QR code : en cours » alors que `PROGRESS.md` le donne fait (ADR-016) ; formats annoncés « 1 h, 2 h, demi-journée » ; « 16 séquences » (le pilote V2 en a 17) ; ne parle ni du guide, ni de l'éditeur, ni du mode téléphone.
- `docs/TECH.md` : « Aucune API route » alors que `app/api/editor` et `app/api/feedback` existent ; l'arborescence ne cite ni `app/guides`, `app/jouer`, `app/editeur`, ni `components/live`, `components/feedback`.
- `docs/LIVE.md` : « Configurateur de la formation (V2) » : formulation datée.
- `docs/CONTENT_MODEL.md` (v0) : pas de clé `elus`, pas de fiche de démo. `docs/CATALOGUE.md` : aucune formation `elus-*`. `docs/PRD.md` (v0.4) : la cible collectivités n'y figure pas (voir §8).
- `docs/COLLECTIVITES.md` redéfinit `demi-journee` à 4 h ; `niveau-1.md` propose une journée différente de celle de `programme-valide.md` §3 (déjeuner, ordre des séquences). Le programme valide prévaut (il le dit lui-même).
- `docs/PROGRESS.md` : le mémo `memo-faits-a-verifier.md` est noté « pas encore dans le dépôt » alors qu'il y est (commit `36d77e9`).

---

## 6. Risques et plan B hors ligne

| Risque | Gravité | Atténuation | Plan B |
|---|---|---|---|
| **Pas d'internet en salle** (wifi de mairie) | Haute | Partage de connexion 4G du portable ; test la veille | Quiz et vote **à main levée** (natif) ; l'IA en direct impossible → **vidéos préenregistrées** (bascule globale) |
| **Site en ligne injoignable ou pas encore déployé** | Haute (étape 0) | Déploiement Vercel testé 3 jours avant | `npm run build && npm start` sur le portable (statique, polices auto-hébergées) ; **le mode téléphone ne marche pas** sans le site en ligne (QR vers `NEXT_PUBLIC_SITE_URL`) : mains levées |
| **L'outil d'IA répond autrement, ou tombe en panne, ou limite d'usage** | Haute | C'est aussi une leçon (« voir les ratés », programme §2) ; compte payant du formateur ; une fiche par démo avec **capture du résultat attendu** | Bascule en un clic sur la vidéo ; plan B écrit sur chaque fiche |
| **Vidéos absentes, trop lourdes, sans son** | Moyenne | Hors Git, dépôt local ; placeholder explicite ; en visio, **partager le son** de la fenêtre | Capture d'écran de la réponse ; lecture hors page |
| **Seniors et téléphone** (QR, pseudo, petits caractères) | Moyenne | Binômes (déjà prévus), code en grand sur la slide, 30 s par question | Mains levées ; quiz papier (corrigés sur la fiche formateur) |
| **Synchro présentateur ↔ projeté** limitée à un navigateur | Moyenne | Même profil de navigateur ; test en visio (partage d'une seule fenêtre) | Piloter depuis la fenêtre projetée (touches) |
| **Index de slide qui se décale après un vote** | Moyenne | Test dédié en étape 5 | Revenir manuellement ; la vue présentateur montre le décompte |
| **Données personnelles dans les fiches** | Haute si erreur | Données fictives obligatoires et bandeau « Données fictives » | Relecture de chaque fiche avant commit |
| **Faits à vérifier** (permis minibus, connexions, offres gratuites…) | Moyenne | `offre/memo-faits-a-verifier.md` à relire la veille | Annoncer « à vérifier » plutôt que d'affirmer |
| **Surcouche de relecture visible devant la salle** | Faible | `NEXT_PUBLIC_FEEDBACK` absent le jour J | Alt+C ne fait rien si elle est retirée |
| **Supabase gratuit** (40 téléphones, purge 48 h, projet partagé) | Faible | Test de charge avant la session | Mains levées |
| **Dérive de périmètre** | Moyenne | Ce plan s'arrête à : fiche, bascule, vote, impression, hub | Nouvelle version du PRD si le périmètre bouge (`CLAUDE.md`) |

**Checklist J-1 (à intégrer à l'étape 8)** : site en ligne qui répond ; QR code testé sur un téléphone en 4G ; `node scripts/live-load-test.mjs` récent ; copie locale `npm run build && npm start` qui démarre wifi coupé ; vidéos présentes dans `public/demos/elus-socle/` et lues avec le son ; fiches imprimées (ou PDF) ; compte de l'outil d'IA connecté ; mémo des faits relu ; `NEXT_PUBLIC_FEEDBACK` retiré ; deux fenêtres (projetée + présentateur) dans le même navigateur ; thème choisi pour la salle (T).

---

## 7. Questions ouvertes pour le formateur

Pour chacune, ma recommandation entre parenthèses.

1. **Date de la première session ?** Elle fixe la ligne de coupe du §4 (la spec parlait de « sous un mois »).
2. **Hub** : une page `/collectivites` à côté de l'accueil actuel, ou remplacer `/` ? (nouvelle page d'abord, CTA sur l'accueil, on tranche après la première session)
3. **Le « tableau »** : projecteur relié au portable qui fait aussi tourner l'outil d'IA ? Pendant une démo directe, que voit la salle : la **fiche** ou l'**outil d'IA** ? (fiche projetée pour poser la démo, puis tu passes à l'outil ; la fiche reste dans la vue présentateur sur ton écran)
4. **Plan B et « ce qu'on observe »** : visibles par la salle ou réservés au formateur ? (observation visible après coup, plan B réservé)
5. **Vidéos** : qui les enregistre, avec ou sans son, durée maximale, stockage hors Git sur ton portable ? (hors Git, 60 à 90 s, avec son)
6. **Vote** : consultatif (tu valides) ou automatique ? Téléphone ou mains levées par défaut ? (consultatif ; téléphone si le réseau est bon, sinon mains)
7. **Combien de fiches pour la première session**, et lesquelles ? Les kits couvrent l'histoire du conseil, l'image, 5 métiers (en 60 min, à raccourcir) ; **à écrire** : voix, musique, vidéo, ratés, discours / vœux, voix clonée.
8. **Quiz avec des élus** : 30 s par question ? Podium et points (ambiance « jeu ») ou résultat de groupe seulement, sans classement individuel ? (30 s ; podium désactivable, groupe par défaut)
9. **Impression** : qui imprime (toi, l'organisme) ? Les participants repartent-ils avec les fiches ? Version « élève » seule, ou aussi « formateur » ? (les deux versions, impression par l'organisme)
10. **Catalogue** : `pillar: impact` pour `elus-socle` et une affiche propre (`Poster.tsx` : une composition par pilier) ? (impact, affiche générée comme les autres)
11. **N1 / N2 / N3** : `parcours` suffit-il, sans libellés « Pratique / Maîtrise » ? (oui)
12. **Source de rédaction** : après conversion d'un kit en fiche, les `.md` de `docs/formations/elus-socle/cas/` sont-ils gelés ? (oui, avec un bandeau « converti »)
13. **Visio** : un simple partage d'écran suffit-il, ou veux-tu un paramètre `lieu=visio` qui adapte les consignes (code à écrire dans le chat) ? (attendre la répétition de l'étape 8)
14. **Pseudos** : prénom, pseudo libre ou numéro ? Faut-il le mentionner à l'organisme (RGPD, purge à 48 h) ? (pseudo libre, mention dans la fiche programme)
15. **Branches** : une branche de phase « V3 collectivités » avec un commit par étape (convention `CLAUDE.md`), ou une branche par étape ? (une branche de phase)

---

## 8. ADR et documents à ouvrir au moment du codage

La dernière décision enregistrée est ADR-017. À ouvrir (dans cet ordre, au fil des étapes) :

| ADR | Sujet | Étape |
|---|---|---|
| **ADR-018** | Parcours collectivités à trois niveaux : clé `elus`, nomenclature `elus-*`, champ `parcours`, correspondance N1 / N2 / N3 ↔ `decouverte` / `intermediaire` / `expert`, une seule formation de 7 h (`journee`) | 1 |
| **ADR-019** | Principe « le formateur pilote » et **fiche de démo** comme unité de contenu : collection `fiches`, six champs, une seule source pour la projection et l'impression, notes pour la partie formateur | 2 |
| **ADR-020** | Démo **direct ⇄ préenregistré** : état dans le store, interrupteur global, vidéos hors Git, comportement si le fichier manque | 3 |
| **ADR-021** | **Vote de la salle** consultatif : `Poll` + `ChoiceGate`, choix vide = tout, décision du formateur | 5 |
| **ADR-022** | **Impression** par CSS du navigateur, pas de PDF serveur ; tokens redéfinis sous `@media print` | 6 |
| **ADR-023** | **Hub `/collectivites`** et adaptation seniors (durée des quiz, tailles de texte, podium optionnel) | 7 |

Autres mises à jour : `docs/PRD.md` → **proposer une v0.5** (public collectivités, fiches de démo, hub) plutôt que de modifier la v0.4 en silence ; `docs/CONTENT_MODEL.md` (clé `elus`, `parcours`, fiche de démo, `kind` `demo` / `pause`) ; `docs/CATALOGUE.md` (formation `elus-socle`, rangée Collectivités) ; `docs/TECH.md` (nouveaux dossiers, correction de la mention « aucune API route ») ; `README.md` (état du mode téléphone, formats, fonctionnalités collectivités) ; `docs/PROGRESS.md` à chaque étape.

---

## 9. Ce qui ne change pas

Aucune couleur en dur (tokens et classes mappées uniquement, ADR-006 / ADR-007) ; light **et** dark vérifiés pour chaque composant ; orange en ponctuation, jamais en aplat ; contenu en français, code en anglais ; pas de compte, pas de nouvelle route d'API, une seule base hébergée (Supabase `quiz-live`, ADR-016) ; données fictives uniquement, commune de Valmont-sur-Aure.
