# Spécification d'intégration : cas pratiques de l'après-midi (formation élus)

**Statut : proposition v0, à valider par le porteur de projet.** Aucun code écrit. Ce document ne modifie ni les kits de cas (`docs/formations/elus-socle/cas/*.md`) ni le dépôt. Si validé : nouvel ADR (proposé : ADR-018) et mise à jour de `docs/CONTENT_MODEL.md`, `docs/TECH.md`, `docs/PROGRESS.md`.

**Incohérences relevées dans les docs (à trancher, pas tranchées ici)**
- `docs/TECH.md` annonce « Aucune API route » en v1, alors que `app/api/editor` et `app/api/feedback` existent (ADR-014, ADR-017). Sans incidence ici : cette spec n'ajoute aucune route d'API.
- `docs/CONTENT_MODEL.md` §3 nomme le `kind` `recap`, alors que `velite.config.ts` déclare `recap` dans l'enum (OK) mais le §3 liste aussi `quiz`/`feedback`/`opening` : cohérent. En revanche `COLLECTIVITES.md` redéfinit `demi-journee` à 4 h alors que `CATALOGUE.md` et `lib/session.ts` la libellent « Demi-journée » sans durée : à harmoniser.
- `docs/LIVE.md` : le configurateur « V2 » est cité comme seul point d'entrée du mode téléphone ; la nouvelle formation devra y être branchée (voir §5).

---

## 1. Ce que la plateforme permet déjà

Lecture faite de : `velite.config.ts`, `lib/content.ts`, `lib/session.ts`, `lib/live.ts`, `components/mdx/components.tsx`, `components/pedagogy/*`, `components/presenter/*`, `components/live/LiveHost.tsx`, `docs/LIVE.md`, ADR-001/010/015/016/017, et le format de `content/formations/ia-generative-v2/`.

### 1.1 Briques existantes

| Brique | Fichier | Ce qu'elle fait |
|---|---|---|
| Collections de contenu | `velite.config.ts` | `formations` (`formations/*/index.mdx`) et `modules` (`formations/*/modules/*.mdx`), frontmatter validé au build. Aucune notion de « cas ». |
| Accès au contenu | `lib/content.ts` | `getFormation`, `getModules` (MDX + canvas JSON), `getFormationSlugs`. Tout est lu au build. |
| Session par URL | `lib/session.ts`, `app/formations/[slug]/session/page.tsx` | `niveau`, `public`, `format`, `modules`, `telephone=1`. Chaque module est rendu statiquement, filtré côté client par `ModuleGate`. |
| Moteur de slides | `components/presenter/Deck.tsx`, `Slide.tsx`, `Step.tsx`, `Notes.tsx` | Scène 16:9, clavier, plein écran, vue présentateur, étapes (`data-step`), numérotation auto. |
| Stockage de séance | `components/presenter/useDeckStore.ts`, `SessionContext.tsx` | Store clé/valeur par `deckId`, partagé entre fenêtre projetée et vue présentateur (ADR-012). |
| Mode téléphone | `components/live/LiveHost.tsx`, `lib/live.ts`, `app/jouer/PlayClient.tsx`, `supabase/live-schema.sql` | Séance à code de 6 caractères, activités `words` / `poll` / `quiz` ouvertes par la slide active, points côté serveur, purge à 48 h. `<Live>`, `<Live off>`, `<Leaderboard />`. |
| Interactions | `components/pedagogy/Poll.tsx`, `Quiz.tsx`, `WordCollect.tsx` | Bimodes salle / téléphone (ADR-010, ADR-016). |
| Mise en page | `components/pedagogy/Layout.tsx` | `Card`, `Columns`, `Points`, `Quote`, `Excerpt`, `Pillars`. |
| Adaptation | `components/adapt/Level.tsx`, `Audience.tsx`, `Format.tsx` | Affichage conditionnel par niveau / public / durée. |
| Autres | `components/pedagogy/Media.tsx`, `ScamCard.tsx`, `Captcha.tsx`, `QRCode.tsx` (+ `lib/qr.ts`) | Médias, fausse arnaque, QR code. |
| Retours de relecture | `components/feedback/FeedbackOverlay.tsx`, `app/api/feedback` | Surcouche de commentaires (à couper en session publique : `NEXT_PUBLIC_FEEDBACK` absent). |

### 1.2 Les 4 besoins, état des lieux

**(1) Fiche par cas, projetable et imprimable**
- Déjà possible : une slide de cas dans un module MDX (`Slide`, `Card`, `Columns`, `Points`, `Notes`). Projetable dans le `Deck`.
- Manque : aucune notion de cas structuré (cible, compétence, brief, données, étapes, prompts, résultat attendu) ; aucune page autonome hors du Deck ; **aucune règle `@media print`** (recherche faite dans `styles/*.css` et `app/globals.css`, zéro occurrence) ; pas de bouton « copier le prompt » réutilisable (il existe seulement `app/guides/ia-au-quotidien/CopyButton.tsx`, local à ce guide).

**(2) Quiz sur téléphone**
- Déjà possible, tel quel : `<Quiz question options answer explanation label id seconds />` (`components/pedagogy/Quiz.tsx`). Avec `telephone=1` + Supabase : QR code, compte à rebours de 20 s, réponses notées côté serveur, répartition révélée à l'étape suivante, `<Leaderboard />` en fin de séquence. Sans réseau : vote à main levée, la touche suivante révèle la réponse (plan B natif).
- Contrainte : **une activité par slide** (l'activité s'ouvre quand la slide devient active, `useSlideActive`) et `id` unique dans le deck. L'`id` par défaut est un hash de la question, donc stable, mais deux cas partageant une question identique entreraient en collision : on impose l'`id` explicite `<cas>-q1` à `<cas>-q4`.
- Manque : un moyen de produire les 4 slides de quiz depuis le frontmatter du cas, sans recopier les questions à la main dans un MDX.

**(3) Choix du cas par la salle (vote)**
- Déjà possible : `<Poll id options prompt />` (`components/pedagogy/Poll.tsx`) affiche des barres, accepte les votes téléphone (`useLiveActivity`, `kind: "poll"`) et les mains levées (+ / −). `options` est un `string[]` : on peut y mettre les titres des cas.
- Limite importante : le `Poll` **affiche** le résultat mais ne **décide** rien. Aucun composant ne dit « le cas gagnant est X » ni n'aiguille le Deck vers le bon cas. Les compteurs ne sont pas exposés hors du composant (fonctions `combine` / `percentages` internes).
- Aiguillage aujourd'hui possible uniquement à la main : `?modules=…` dans l'URL (`parseSessionConfig`) et `ModuleGate` (`moduleIds` de la session). Pas de saut vers un module en cours de séance.

**(4) Démos intégrées (outil codé par l'IA, essayable dans une page)**
- Déjà possible : rien de dédié. `Media` (`components/pedagogy/Media.tsx`) affiche des médias ; des fichiers statiques dans `public/` peuvent être servis.
- Manque : composant d'encadrement (iframe isolée), dossier de démos, consignes de sécurité. Aucune en-tête CSP configurée (`next.config.ts` n'en définit aucune).

### 1.3 Aucune obligation de backend

Tout ce qui suit reste **statique** (ADR-001) : les cas sont du contenu lu au build, les démos sont des fichiers statiques, le seul service dynamique reste Supabase `quiz-live` déjà décidé (ADR-016). **Aucune nouvelle table, aucune route d'API, aucun compte.**

---

## 2. Ce qu'il faut ajouter

### 2.1 Modèle de contenu : le cas = un fichier MDX

Emplacement : `content/formations/<formation>/cas/<id>.mdx` (`id` = kebab-case court, ex. `compte-rendu-reunion`). Un cas appartient à une formation (le socle ici) mais peut être réutilisé : voir `reuse` ci-dessous. Les kits Markdown du dossier `docs/formations/elus-socle/cas/` restent la **source de rédaction** ; un cas est converti en MDX (frontmatter + corps) avec l'aide de l'IA, relu par le formateur. Ne pas faire lire les `.md` de `docs/` par le site (docs et contenu restent séparés).

Nouvelle collection Velite `cases` (dans `velite.config.ts`) :

```
pattern: "formations/*/cas/*.mdx"
```

**Frontmatter d'un cas** (clés techniques en anglais, valeurs en français, comme le reste du dépôt) :

| Clé | Type | Rôle |
|---|---|---|
| `title` | string | Titre court projeté (« Le compte rendu de la réunion de quartier »). |
| `slug` | string | = `id` du fichier, unique dans la formation. |
| `number` | number | Ordre d'affichage dans le menu de vote. |
| `target` | string | **Cible** : à qui s'adresse le cas (« Élu en charge de la vie locale »). |
| `skill` | string | **Compétence travaillée** (une phrase, évaluable : « Demander à l'IA une synthèse structurée et la contrôler »). |
| `skillTags` | enum[] | `rediger`, `synthetiser`, `analyser`, `preparer`, `proteger`, `coder` : pour regrouper et filtrer. |
| `duration` | number | Minutes prévues pour le cas en séance. |
| `durations` | record format → number | Variantes par durée (2h / demi-journee / journee), comme `modules`. |
| `levels` | niveau[] | `decouverte`, `intermediaire`, `expert`. |
| `audiences` | public[] | Dont la nouvelle clé `elus` (voir §5). |
| `delegations` | string[] | Délégations concernées (`finances`, `urbanisme`, `culture`, `social`, `transition`, `vie-locale`, `rh-juridique`), `[]` = transverse. |
| `tools` | string[] | `chatgpt`, `claude`, `gemini`, `copilot`, ou `aucun`. |
| `brief` | string | **Scénario** : la situation en 3 à 5 phrases, lue à voix haute. |
| `data` | liste d'objets | **Données fictives** (voir ci-dessous). |
| `steps` | liste d'objets | **Étapes en live** (voir ci-dessous). |
| `prompts` | liste d'objets | **Prompts à copier** (voir ci-dessous). |
| `expected` | string | **Résultat attendu** (ce que la salle doit obtenir ; critère de réussite). |
| `quiz` | liste de 4 objets | **Quiz** : `question`, `options[]`, `answer` (index), `explanation`. Exactement 4 (validé par Velite). |
| `variants` | liste d'objets | **Variantes** : `label`, `change` (ce qui change), `when` (`plus-simple`, `plus-difficile`, `autre-delegation`, `sans-internet`). |
| `fallback` | string | Plan B du cas (capture, vidéo, résultat pré-généré). |
| `demo` | objet optionnel | `{ src, title, height, kind }` : démo intégrée (voir §2.4). |
| `prints` | string[] | Pièces à imprimer : `fiche`, `donnees`, `prompts` (voir §2.5). |
| `sources` | string | Chemin du kit rédactionnel, pour traçabilité (`docs/formations/elus-socle/cas/xxx.md`). |

Sous-structures :

```
data:    [{ id, label, kind: "transcript"|"table"|"letter"|"email"|"image"|"text", content, note? }]
steps:   [{ at: "0:00"|string, who: "formateur"|"binome"|"salle", action, tip? }]
prompts: [{ id, label, text, role?: "mauvais"|"bon"|"verification" }]
```

Règles :
- `data[].content` est du texte ou du Markdown tabulaire ; les images vont dans `content/formations/<f>/cas/assets/` (Velite copie vers `public/static/`).
- Tout nom, adresse, montant est **fictif et marqué comme tel** (« Données fictives ») : la fiche l'affiche en bandeau. Règle des « 3 règles d'or » du socle : le cas ne doit jamais contenir de donnée réelle d'habitant.
- Le **corps MDX** reste libre (notes de l'orateur, consignes détaillées) et peut utiliser les composants existants.

### 2.2 Composants à créer

Tous dans `components/cases/` (nouveau dossier ; mettre à jour la structure de `docs/TECH.md`), enregistrés dans `components/mdx/components.tsx` s'ils servent dans les MDX.

| Composant | Type | Rôle |
|---|---|---|
| `CaseCard` | serveur ou client léger | Fiche d'un cas rendue **depuis le frontmatter** : en-tête (cible, compétence, durée, niveau), brief, données, étapes, prompts, résultat attendu, variantes. Deux variantes d'affichage : `mode="slide"` (condensé, une slide par bloc) et `mode="sheet"` (page complète, imprimable). |
| `CasePrompt` | client | Bloc de prompt avec bouton **Copier** (`navigator.clipboard`), repli sélection manuelle si indisponible. Repris du `CopyButton.tsx` de `app/guides/ia-au-quotidien/` (à mutualiser, sans toucher au guide dans la même étape). Étiquette « mauvais / bon / vérification ». |
| `CaseData` | serveur | Rend une donnée fictive (transcript en bulles, tableau, courrier avec marge). Bandeau « Données fictives ». |
| `CaseSlides` | serveur | Génère les **slides** d'un cas dans le Deck : titre, brief, données, étapes (avec `Step`), prompts, résultat attendu. Évite de réécrire la même mise en page à la main pour 6 à 8 cas. |
| `CaseQuiz` | serveur | Génère **4 `<Slide>` contenant chacune un `<Quiz>`** existant, avec `id="<cas>-q<n>"`, `label="Question n / 4"`, `seconds` hérité, puis un `<Leaderboard />` optionnel. Aucune logique de quiz nouvelle. |
| `CaseVote` | client | Vote de la salle : voir 2.3. |
| `CaseGate` | client | Affiche un cas seulement s'il est choisi (ou si aucun vote n'a eu lieu), sur le modèle de `ModuleGate`. |
| `DemoFrame` | client | Cadre isolé d'une démo intégrée : voir 2.4. |
| `PrintSheet` | serveur | Mise en page A4 d'une pièce imprimable : voir 2.5. |

**Modifications d'existant** (minimes, à valider avant) :
- `components/pedagogy/Poll.tsx` : extraire le calcul des compteurs dans un hook exporté `usePollResults(id, options)` (renvoie `counts`, `total`, `leader`). Le rendu du `Poll` ne change pas. C'est le seul changement nécessaire dans un composant existant.
- `components/presenter/useDeckStore.ts` : aucune modification (on y stocke la clé `case-choice`).
- `components/presenter/Deck.tsx` : **à vérifier, pas supposé** : le Deck compte-t-il les slides par le DOM (`[data-slide]`) ? Si oui, `CaseSlides` / `CaseQuiz` peuvent émettre plusieurs `<Slide>` sans autre changement. Si le Deck dépend de l'enfant direct d'un `ModuleGate`, adapter.

### 2.3 Vote de la salle (`CaseVote` + `CaseGate`)

Principe : **ne pas inventer un second moteur de vote**. `CaseVote` enveloppe le `Poll` existant.

1. Le module « choix du cas » contient `<CaseVote id="vote-cas" formation="elus-socle" />`. Les `options` sont les `title` des cas éligibles (filtrés par niveau / public / délégations), l'ordre suit `number`.
2. Le vote passe par le `Poll` : téléphone si `telephone=1` (QR code, résultats en direct), sinon mains levées avec + / − (plan B identique à celui du reste de la plateforme).
3. `CaseVote` lit `usePollResults` et affiche, sous les barres, **« Cas en tête : X »** avec trois boutons de décision **pour le formateur** : *Valider X*, *Choisir un autre*, *Départager au hasard* (égalité). Le choix est écrit dans le deck store : `useDeckStore(deckId, "case-choice")`, valeur = `slug` du cas (ou liste ordonnée si la durée permet 2 cas).
4. `CaseGate id="<slug>"` n'affiche le contenu du cas que si `case-choice` le contient ; **si `case-choice` est vide** (vote non fait, store vidé), il affiche **tous** les cas dans l'ordre (rien ne disparaît par accident). Les slides non retenues ne sont pas montées, donc le Deck les saute.
5. Le formateur garde la main : le vote est **consultatif**, le bouton de validation est la décision (utile si le cas gagnant ne rentre pas dans le temps restant). Le choix est réversible depuis la vue présentateur.
6. Variante « un cas par sous-groupe » (hors v1) : les binômes choisissent leur cas, le formateur en démontre un seul. À noter, non spécifié ici.

Limite assumée : le Deck ne sait pas « sauter à un module » en cours de séance ; l'aiguillage passe par le masquage (`CaseGate`), donc il faut que la validation du choix arrive **avant** les slides des cas, dans la même séquence (le vote se place juste avant).

### 2.4 Démos intégrées (`DemoFrame`)

Exemple cité : un petit outil de planning codé par l'IA, que la salle peut essayer dans une page.

**Principe** : une démo est une **mini-application statique autonome** (un seul `index.html` + CSS/JS inline ou voisins, zéro dépendance externe) stockée dans `public/demos/<slug>/` et affichée dans une `iframe` isolée.

Props de `DemoFrame` : `src` (`/demos/planning-reunions/`), `title` (obligatoire, accessibilité), `height` (ratio ou px), `caption`, `fallbackImage` (capture), `allowFullscreen`.

Règles de sécurité et de robustesse (non négociables) :
- `sandbox="allow-scripts allow-forms"` **sans** `allow-same-origin` : le code de la démo n'accède ni au stockage du site, ni aux cookies, ni au deck store, ni à `localStorage`. Pas de `allow-top-navigation`, `allow-popups`, `allow-modals`.
- `referrerpolicy="no-referrer"`, `loading="lazy"`, `credentialless` si pris en charge.
- Aucune requête réseau dans la démo (données d'exemple intégrées) : fonctionne hors ligne et ne peut rien exfiltrer.
- **En-tête CSP** posée sur `/demos/*` (via `headers()` de `next.config.ts` ou `vercel.json`) : `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'`. C'est la ceinture en plus des bretelles de `sandbox`.
- Le code de la démo est **relu par le formateur avant commit** : il vient d'une IA, donc traité comme du code non fiable même s'il est servi par le site.
- Pas de saisie de donnée réelle : bandeau « Démo : n'y mettez aucune donnée réelle » dans le cadre.
- Aucun commentaire de la surcouche de relecture (`FeedbackOverlay`) à l'intérieur de l'iframe (elle ne s'y injecte pas, mais la page hôte l'affiche : sans effet).
- Fiche source : le prompt qui a servi à générer la démo est stocké avec elle (`public/demos/<slug>/PROMPT.txt`, ou mieux, dans `prompts[]` du cas) : la démo devient un **exemple de résultat attendu** reproductible en direct par le formateur.
- Accès : (a) dans une slide, via `<DemoFrame … />` ; (b) en page seule `/demos/<slug>` pour le téléphone (QR code vers la démo, sans passer par le Deck) ; (c) en plein écran projeté. Au téléphone, la mise en page de la démo doit être responsive (consigne dans le prompt de génération).

### 2.5 Routes à ajouter

Pas de route d'API. Toutes statiques (`generateStaticParams`), avec le motif déjà utilisé pour `session` (page statique, config en client).

| Route | Fichier | Contenu |
|---|---|---|
| `/formations/[slug]/cas` | `app/formations/[slug]/cas/page.tsx` | Index des cas de la formation (cartes : titre, cible, compétence, durée, niveau) + lien « Imprimer tout ». |
| `/formations/[slug]/cas/[cas]` | `app/formations/[slug]/cas/[cas]/page.tsx` | Fiche d'un cas (`CaseCard mode="sheet"`) : lisible à l'écran, projetable, **imprimable**. Boutons : *Imprimer*, *Copier les prompts*, *Voir la démo*. |
| `/formations/[slug]/cas/[cas]/imprimer` | `app/formations/[slug]/cas/[cas]/imprimer/page.tsx` | Pièces papier (A4) : fiche élève (brief + étapes + prompts + résultat attendu), **données fictives** (transcript, tableau, courrier à imprimer ou à projeter), fiche formateur (corrigé, variantes, plan B). Paramètre `?piece=fiche|donnees|formateur`. |
| `/demos/[slug]` | `public/demos/<slug>/index.html` (fichier statique, pas de route Next) | La démo seule, avec les en-têtes CSP. |
| Slides dans la session | `app/formations/[slug]/session/page.tsx` | Déjà générique : on ajoute les modules « cas » comme modules MDX normaux (voir 2.6). Aucun changement de route. |

Aucune des routes `cas` ne doit être listée dans un `sitemap` public ni indexée (`robots: { index: false }`, comme la page de session).

### 2.6 Intégration dans le Deck (modules)

La formation `elus-socle` suit le format existant (`index.mdx` + `modules/NN-….mdx`). Les cas arrivent par **trois modules** :

- `NN-choix-du-cas.mdx` (`kind: action`) : `<CaseVote … />` + consignes.
- `NN+1-cas.mdx` (`kind: core`) : `{ pour chaque cas } <CaseGate id="…"><CaseSlides cas="…" /></CaseGate>` (liste générée une fois ; ajouter un cas = une ligne).
- `NN+2-quiz-cas.mdx` (`kind: quiz`) : `<CaseGate id="…"><CaseQuiz cas="…" /></CaseGate>` + `<Leaderboard />`.

Les quiz du cas viennent **du frontmatter**, ce qui donne une seule source de vérité pour les questions (utilisées aussi dans la fiche imprimée du formateur).

### 2.7 Version imprimable (`@media print`)

Nouveau fichier `styles/print.css` (importé dans `app/globals.css`, comme `deck.css` et `slides.css`) :

- `@page { size: A4; margin: 14mm; }` ; police de lecture (Inter), taille 11 pt, interligne 1,4 ; titres en Poppins.
- **Couleurs : toujours via tokens.** En impression, forcer le thème clair avec des tokens, pas des valeurs en dur : redéfinir les variables sous `@media print { :root { … } }` à partir des tokens existants (`--bg`, `--text`, `--surface`…), fond blanc, texte sombre, orange réservé à la ponctuation (règle DA, jamais en aplat). Vérifier en niveaux de gris : l'information ne doit pas reposer sur la couleur.
- Masquer à l'impression : `ThemeToggle`, boutons (Copier, Imprimer), `FeedbackOverlay`, navigation, `DemoFrame` (remplacé par `fallbackImage` + URL texte).
- `break-inside: avoid` sur les blocs `prompt`, `data`, `step` ; `break-after: page` entre pièces ; en-tête et pied de page imprimés (nom de la formation, du cas, « Données fictives »).
- Pour l'impression des données : tableaux avec bordures fines, courriers en mise en page « courrier » (marge, en-tête fictif), transcripts en deux colonnes « locuteur / propos ».
- Lien « Imprimer » = `window.print()` ; enregistrement en PDF via l'impression du navigateur (aucune dépendance). **Pas de génération PDF côté serveur** (pas de backend).
- À vérifier : le Deck 16:9 (`styles/deck.css`, unités `cqw`) n'est **pas** concerné : l'impression se fait depuis les pages `/cas/…`, pas depuis la session. Prévoir tout de même `@media print` neutre sur la session pour éviter une impression illisible (une slide par page, option plus tard).
- Test : Chrome et Edge (aperçu avant impression), Firefox ; A4 et « Lettre » ; hors ligne (les polices sont auto-hébergées via `next/font`).

---

## 3. Ordre de réalisation en 5 étapes

Estimation pour **un développeur seul assisté par IA**, relecture et tests inclus. Une branche par étape (ou une branche `cas-pratiques` avec un commit par étape logique, conformément à `CLAUDE.md`). Chaque étape est livrable et testable seule. Chaque étape se termine par : light **et** dark vérifiés, contraste, `npm run build` et `npm run lint` sans erreur, mise à jour de `docs/PROGRESS.md`.

| # | Étape | Contenu | Livrable testable | Estimation |
|---|---|---|---|---|
| 1 | **Fondations contenu** | Clé de public `elus`, slugs et niveaux (§5) dans `velite.config.ts`, `lib/session.ts`, `docs/CONTENT_MODEL.md` ; collection `cases` + schéma de frontmatter ; 1 cas pilote converti en MDX ; `lib/cases.ts` (`getCases`, `getCase`) ; squelette `elus-socle/index.mdx` | `npm run build` valide un cas ; erreur claire si un champ manque (quiz ≠ 4 questions) | **4 à 5 h** |
| 2 | **Fiche projetable et imprimable** | `CaseCard`, `CaseData`, `CasePrompt`, `PrintSheet` ; routes `/cas`, `/cas/[cas]`, `/cas/[cas]/imprimer` ; `styles/print.css` ; bouton Copier mutualisé | Fiche affichée en clair et sombre, impression A4 correcte (aperçu navigateur), copie d'un prompt | **7 à 9 h** |
| 3 | **Cas dans le Deck + quiz téléphone** | `CaseSlides`, `CaseQuiz` (réutilise `Quiz`), modules MDX du socle ; vérification du comportement du `Deck` avec plusieurs `<Slide>` par composant ; essai `telephone=1` à 2-3 téléphones ; test de charge existant `node scripts/live-load-test.mjs 60 3` | Un cas se déroule en session ; quiz 4 questions sur téléphone + podium ; plan B main levée | **6 à 8 h** |
| 4 | **Vote de la salle** | Extraction `usePollResults` dans `Poll.tsx`, `CaseVote`, `CaseGate`, clé `case-choice` dans le deck store, boutons de décision du formateur | Vote par téléphone et par mains levées, cas en tête affiché, validation, retour arrière ; vote vide = tous les cas | **4 à 6 h** |
| 5 | **Démos intégrées + durcissement** | `DemoFrame`, `public/demos/<slug>/`, démo pilote (planning), CSP sur `/demos/*`, page seule + QR code, captures de secours, test hors ligne et sur vrai téléphone, répétition complète de l'après-midi | Démo jouable en cadre isolé et en page seule ; passage complet en conditions réelles (projecteur, 4G coupée) | **6 à 8 h** |

**Total : 27 à 36 h** (environ 4 à 5 jours). Ajouter ensuite **1 à 2 h par cas supplémentaire** (conversion du kit en MDX + relecture) et **2 à 4 h par démo** (génération par l'IA, relecture du code, captures).

Ordre pensé pour la date : après l'étape 3, on peut déjà **animer l'après-midi** (cas en slides, quiz téléphone, fiches imprimables) ; les étapes 4 et 5 sont des « plus ». Si l'échéance (première session sous un mois) se resserre : livrer 1 à 3, vote **à la main** (le formateur choisit en regardant le `Poll` seul, sans `CaseVote`), démo montrée en direct hors site.

---

## 4. Risques et plan B

| Risque | Gravité | Atténuation | Plan B |
|---|---|---|---|
| **Démo intégrée = code généré par une IA servi par le site** : script malveillant ou fuite | Moyenne | `sandbox` sans `allow-same-origin`, CSP stricte sur `/demos/*`, aucune requête réseau, relecture du code par le formateur, pas de donnée réelle | Capture ou vidéo de la démo (`fallbackImage`) ; ouverture du fichier en local sur la machine du formateur |
| **Iframe bloquée ou cassée** (navigateur de la mairie, vidéoprojecteur, réseau filtré) | Moyenne | Test sur Chrome/Edge/Firefox/Safari mobile ; lien « ouvrir dans un onglet » toujours présent | Page `/demos/<slug>` seule, puis capture |
| **Pas de réseau en salle** (mairie, wifi saturé) | Haute | Le mode salle (mains levées, + / −) est le comportement par défaut ; fiches et démos sont statiques ; captures de secours déjà prévues dans `niveau-1.md` | Fiches **imprimées la veille** + `npm run build` et export statique sur la machine du formateur ; quiz à main levée ; démos locales |
| **Mode hors ligne du site** : pas de service worker, le site n'est pas une PWA | Moyenne | Ne pas en promettre : charger les pages avant la séance et les garder ouvertes ; polices auto-hébergées (`next/font`) donc pas d'appel externe | `npm run build && npm run start` en local ; fiches PDF exportées à l'avance |
| **Performances** : beaucoup de cas × 4 quiz = nombreuses slides rendues d'un coup (le `session/page.tsx` rend **tous** les modules) | Moyenne | Limiter à 6 à 8 cas dans le socle ; `CaseGate` ne monte que le cas choisi (le reste n'est pas dans le DOM une fois choisi) ; images optimisées ; démos en `loading="lazy"` | Découper les cas en une formation par thème, ou réduire à 4 cas |
| **Limites Supabase gratuit** : 40 téléphones, purge à 48 h, projet partagé `quiz-live` | Faible à moyenne | Test de charge `scripts/live-load-test.mjs 60 3` avant la session ; règles du skill `supabase-quiz-live` | Quiz à main levée (le `Quiz` bascule seul quand le téléphone n'est pas configuré) |
| **Seniors et téléphone** : QR code, pseudo, petites polices | Moyenne | Binômes (déjà prévus), code à 6 caractères en grand sur la slide, consignes papier avec captures d'écran | Vote à main levée / cartons ; quiz papier (fiche formateur contient les corrigés) |
| **Collision d'identifiants d'activité** (deux cas, même question) | Faible | `id` explicite `<cas>-q<n>` imposé par `CaseQuiz` ; vérification au build (unicité) | — |
| **Vote qui ne rentre pas dans le temps restant** | Faible | Boutons de décision du formateur : le vote est consultatif | Choix direct par le formateur |
| **Impression : couleurs, fonds, pagination** | Faible | Tokens redéfinis pour l'impression, test en niveaux de gris | Export PDF depuis l'aperçu navigateur, impression par l'organisme de formation |
| **Données personnelles dans les cas ou les démos** | Haute si erreur | Données fictives obligatoires et bandeau ; la démo ne stocke rien (sandbox) | Relecture formateur de chaque cas avant publication |
| **Dérive de périmètre** (nouveaux types de cas, éditeur de cas, comptes) | Moyenne | Cette spec s'arrête à : MDX + frontmatter + 4 besoins | Nouvelle version du PRD si le périmètre change, comme l'impose `CLAUDE.md` |

---

## 5. Nomenclature des slugs, niveaux et publics

### 5.1 Slugs des formations : famille `elus-…`

Règle : `elus-<thème>`, kebab-case, sans accent, sans article, **une formation = un thème**. Le N1 est le socle ; les formations N2 portent la délégation ; le N3 porte le rôle.

| Slug | Niveau principal | Contenu | Vague |
|---|---|---|---|
| `elus-socle` | `decouverte` | Socle commun, journée de 7 h (2 h / 4 h / 7 h emboîtés) | 1 |
| `elus-finances` | `intermediaire` | Finances et budget, veille subventions | 2a |
| `elus-urbanisme` | `intermediaire` | Urbanisme et aménagement | 2a |
| `elus-culture` | `intermediaire` | Culture, patrimoine, tourisme | 2a |
| `elus-social` | `intermediaire` | Social, solidarités, seniors | 2a |
| `elus-transition` | `intermediaire` | Transition écologique, énergie, mobilités | 2b |
| `elus-vie-locale` | `intermediaire` | Vie locale, communication, citoyenneté | 2b |
| `elus-juridique` | `intermediaire` | RH, juridique, marchés publics | 2b |
| `elus-referent` | `expert` | Référent IA de la collectivité (N3) | 3 |

- Les slugs sont **stables** (utilisés dans l'URL, `deckId` et clés de `localStorage`) : ne jamais les renommer après la première session.
- Les versions parallèles gardent la convention existante (`variantOf`, `version`, ADR-015) : `elus-socle-v2` si besoin, jamais un suffixe de date.
- Chaque formation `elus-…` référence ses cas dans `content/formations/<slug>/cas/`. Un cas utile à plusieurs formations est **copié** (v1, simplicité) ou référencé via un champ `reuse: "<formation>/<cas>"` (v2, à décider plus tard : pas de dépendance croisée en v1).
- Les `id` de cas sont uniques **dans** la formation ; l'identifiant global est `<formation>/<cas>` (utilisé pour les `id` d'activité téléphone préfixés, par ex. `elus-socle-<cas>-q1`).

### 5.2 Clés de niveau

Pas de nouvelle clé : on garde l'enum existante (`velite.config.ts`, `lib/session.ts`), alignée sur l'offre :

| Clé technique | Libellé | Niveau de l'offre |
|---|---|---|
| `decouverte` | Découverte | N1 |
| `intermediaire` | Intermédiaire (libellé « Pratique » côté offre élus) | N2 |
| `expert` | Expert (libellé « Maîtrise » côté offre élus) | N3 |

Point à trancher : `COLLECTIVITES.md` nomme les niveaux « Découverte / Pratique / Maîtrise » alors que `LABELS.level` dit « Découverte / Intermédiaire / Expert ». Deux options : (a) garder les libellés actuels partout ; (b) surcharger le libellé quand `audience = elus` (petite table `LABELS.levelByAudience`). **Recommandation : (b)**, sans changer les clés techniques, pour que le vocabulaire affiché aux élus colle à l'offre commerciale.

### 5.3 Clé de public `elus`

À ajouter **aux trois endroits qui portent l'enum**, dans le même commit :
1. `velite.config.ts` : `const audience = s.enum(["jeunes", "actifs", "managers", "dirigeants", "seniors", "tech", "elus"])`.
2. `lib/session.ts` : `AUDIENCES` et `LABELS.audience` (`elus: "Élus"`).
3. `docs/CONTENT_MODEL.md` §1 (tableau des clés) et §5 (`<Audience is="elus">`).

Effets de bord à vérifier : `components/adapt/Audience.tsx`, le configurateur `app/formations/[slug]/configurer/SessionForm.tsx` (liste des publics), et les formations existantes qui listent leurs `audiences` (aucune n'est cassée : l'ajout est rétrocompatible, `elus` n'apparaît que sur les formations qui le déclarent).

Convention d'usage : `audiences: [elus]` (et `seniors` en complément si pertinent) dans `elus-*/index.mdx` ; les cas portent aussi `audiences` pour que `<Audience is="elus">` serve à adapter un exemple (commune rurale vs métropole) dans les slides partagées avec `ia-generative-v2`.

### 5.4 Formats

Aucune nouvelle clé : `2h`, `demi-journee` (redéfini à 4 h dans `COLLECTIVITES.md`), `journee` (7 h) existent déjà. Un cas déclare sa durée par format via `durations`. Le **nombre de cas joués** dépend du format : 2 h = pas de cas (ou démo unique), 4 h = 1 cas, 7 h = 2 à 3 cas ; à régler dans la liste `formats` de `index.mdx` (modules cas présents ou non), donc sans code.

---

## 6. Décisions demandées au porteur de projet avant de coder

1. Valider le principe « un cas = un MDX en frontmatter structuré dans `content/formations/<f>/cas/` » (les `.md` de `docs/` restant la source de rédaction).
2. Valider le vote **consultatif** (le formateur valide), plutôt qu'automatique.
3. Valider les démos en **iframe sandbox + CSP**, sans réseau, relues avant commit.
4. Libellés de niveau pour les élus : option (a) ou (b) du §5.2.
5. Nombre de cas visés pour la première session (conditionne l'étape 1 : 1 cas pilote ou 6 à 8).
6. Ouvrir ADR-018 (cas pratiques) et ADR-019 (démos isolées) ; et, si le périmètre est confirmé, proposer le PRD v0.5 conformément à `CLAUDE.md`.
