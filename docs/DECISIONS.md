# DECISIONS.md — Journal des décisions (ADR)

Format : contexte → décision → conséquences. On ajoute, on ne réécrit pas. Une décision remplacée est marquée « Remplacée par ADR-XXX ».

---

## ADR-001 — Site statique, sans comptes (v1) — *Amendée par ADR-010*
**Contexte** : les formations sont animées par le formateur. Le site est un support, pas une plateforme e-learning.
**Décision** : aucun compte, aucun backend, aucune base de données en v1.
**Conséquences** : hébergement simple et gratuit, pas de RGPD lourd. Le suivi des participants et le vote en direct devront attendre une v2 avec backend.

## ADR-002 — Astro + MDX + React islands — *Remplacée par ADR-005*
**Contexte** : beaucoup de contenu rédactionnel, de l'interactivité ciblée, une DA exigeante.
**Décision** : Astro pour le site, MDX pour le contenu, React pour les composants interactifs.
**Conséquences** : le contenu reste lisible et éditable par une IA en Markdown. Performances élevées.

## ADR-003 — Configuration de session par URL
**Contexte** : le formateur configure avant la session, sans compte.
**Décision** : niveau, public, format et modules passent en paramètres d'URL.
**Conséquences** : une session se prépare à l'avance, se met en favori, se partage. Aucun état serveur.

## ADR-004 — Un contenu source, des variantes conditionnelles
**Contexte** : chaque formation doit s'adapter à plusieurs niveaux et publics.
**Décision** : composants `<Level>` et `<Audience>` dans le MDX plutôt que des fichiers dupliqués.
**Conséquences** : maintenance simple. Il faudra un mode « aperçu de toutes les variantes » pour relire.

## ADR-005 — Next.js (App Router) + Velite + MDX
**Contexte** : forte part d'interactivité (mode présentation, quiz, configurateur), préférence du porteur de projet pour Next.js, et travail en agentic coding.
**Décision** : Next.js App Router, contenu MDX géré par Velite, Tailwind mappé sur les tokens, next-themes pour le light/dark, hébergement Vercel. Remplace ADR-002.
**Conséquences** : écosystème très bien connu des agents de code. Catalogue et fiches générés statiquement. La page session lit sa config côté client.

## ADR-006 — Tailwind CSS v4, configuration CSS-first
**Contexte** : la phase 1 démarre avec Tailwind 4.3 (dernière stable), qui n'a plus de `tailwind.config` : le thème se déclare en CSS (`@theme`).
**Décision** : `app/globals.css` vide la palette par défaut (`--color-*: initial`) et les ombres par défaut (qui embarquent des couleurs), puis mappe uniquement les tokens de `styles/tokens.css` (`bg-surface`, `text-text-muted`, `bg-brand-cobalt`…). Les dégradés et rôles typographiques sont exposés en utilitaires (`bg-grad-main`, `text-grad-main`, `type-display`, `type-subtitle`, `type-eyebrow`). Les valeurs arbitraires de couleur (`bg-(--x)`, ex-`bg-[--x]` en v3) restent interdites ; dans les SVG, les couleurs passent par `style={{ fill: "var(--token)" }}`.
**Conséquences** : impossible d'utiliser une couleur Tailwind hors charte (la classe n'existe pas). Les rayons (`rounded-card` 20px, `rounded-pill`) sont des constantes de thème Tailwind, pas des tokens de couleur.

## ADR-007 — Nommage des tokens et valeurs dérivées
**Contexte** : trois conventions coexistaient (`--color-…` dans CLAUDE.md, `--c-…` pour la palette, `--bg`/`--text`… pour les sémantiques). Plusieurs besoins de la phase 1 n'avaient pas de token. Les planches n'étaient pas disponibles pour trancher.
**Décision** :
- Palette brute `--c-*` (inchangée), tokens sémantiques `--bg`, `--text`… qui **référencent** la palette au lieu de répéter les hex. Côté Tailwind : `--color-<sémantique>` et `--color-brand-<nom>`. CLAUDE.md corrigé.
- `--grad-deep` et `--grad-signal` définis aussi en light, avec les valeurs dark (à confirmer avec les planches, cf. ⚠️ DA.md).
- Tokens dérivés ajoutés : `--on-primary` (blanc cassé sur cobalt, ~5.2:1), `--on-accent` (nuit sur orange, ~6.7:1), `--star` (cobalt en light, **cyan** en dark), `--line-1`/`--line-2`, `--grid-line`, `--dot-matrix`, `--signal-glow`, `--texture-opacity`, `--focus-inner`/`--focus-outer`, `--mask` (masques alpha uniquement).
- Aucune valeur dérivée de DA.md n'a été modifiée.
**Conséquences** : une seule source (`styles/tokens.css`). Le styleguide lit les valeurs en direct et ne duplique aucun hex.

## ADR-008 — Indicateur de focus à double anneau
**Contexte** : DA.md réserve l'orange au focus, mais l'orange sur `--bg` light ne fait que ~2.7:1 (WCAG 2.2 demande 3:1 pour un indicateur de focus).
**Décision** : `:focus-visible` = anneau intérieur 2px en `--focus-inner` (`--text`) + anneau extérieur 2px orange (`--accent`). L'anneau intérieur assure ≥ 3:1 dans les deux thèmes, l'orange garde la signature.
**Conséquences** : focus visible et conforme partout, sans style de focus spécifique par composant.

## ADR-009 — Périmètre technique de la phase 1
**Contexte** : PROGRESS.md prévoyait Velite en phase 1, alors que la phase 1 exclut tout contenu de formation.
**Décision** :
- Velite est reporté en phase 2 (avec les schémas de contenu). Motion n'est pas installé : les seules animations (pulsation du point signal) sont en CSS.
- Les réglages par défaut de `create-next-app` 16.4 sont conservés : `cacheComponents` et `partialPrefetching` activés, ESLint en flat config lancé via `eslint` (`next lint` n'existe plus en Next 16). `noUncheckedIndexedAccess` est activé en plus de `strict`.
- `prefers-reduced-motion` : garde globale CSS dans `globals.css` (Motion `useReducedMotion` viendra avec Motion).
**Conséquences** : dépendances minimales ; `cacheComponents` impose d'envelopper toute lecture dynamique (`useSearchParams` de la page session) dans `<Suspense>`, ce que prévoyait déjà TECH.md.

## ADR-010 — Quiz et avis bimodes, vote par téléphone en v1.1
**Contexte** : le formateur veut que le quiz final et l'avis global fonctionnent avec **et** sans téléphone. ADR-001 exclut tout backend en v1.
**Décision** :
- Les composants d'interaction (`Quiz`, `Poll`/avis, baromètre) ont deux modes dès leur conception : **« salle »** (main levée ou réponse orale, révélation par le formateur) et **« téléphone »**.
- v1 : seul le mode « salle » est actif. L'avis global peut passer par un QR code vers un formulaire externe.
- v1.1 (juste après le pilote) : mode « téléphone » via un **service temps réel hébergé** (choix du service dans un ADR dédié : Supabase, Firebase, PartyKit…), votes **anonymes**, page de vote mobile à la DA du site, résultats animés dans les slides.
- Le site reste statique : aucun serveur propre, le service hébergé est le seul composant dynamique. ADR-001 reste valable pour les comptes (aucun compte participant).
**Conséquences** : l'API des composants doit prévoir une source de réponses interchangeable (saisie formateur ou flux temps réel). Le mode « salle » sert de solution de repli si le réseau tombe.

## ADR-011 — Pilote d'abord, catalogue ensuite
**Contexte** : le cœur du produit est le support de présentation. Le formateur veut construire un premier cours en profondeur, qui servira de modèle aux autres.
**Décision** : formation pilote = `ia-generative`. Ordre des phases : conception du cours (storyboard + modèle de contenu) → moteur de présentation et composants → rédaction MDX du pilote + configurateur → catalogue et fiches des autres formations. MDX + Velite est confirmé (ADR-005).
**Conséquences** : les composants sont tirés d'un vrai cours. Le catalogue public arrive plus tard.

## ADR-012 — Architecture du moteur de présentation
**Contexte** : le pilote doit être projetable de bout en bout (PRD v0.2) avec révélations, mode présentateur synchronisé, effet miroir, sans backend.
**Décision** :
- **Contenu** : Velite compile chaque séquence (`content/formations/<slug>/modules/*.mdx`) ; toutes les séquences sont rendues statiquement. Le format, le niveau et le public (URL) sont appliqués côté client par `ModuleGate`, `<Level>`, `<Audience>`.
- **Slides pilotées par le DOM** : `<Deck>` repère les `[data-slide]` et `[data-step]` dans l'ordre du document et pose des attributs (`data-state`, `data-shown`) ; l'affichage et les révélations sont en CSS. Les listes dans `<Points>` deviennent des étapes.
- **Format 16:9 unique** : chaque slide est un conteneur CSS ; toutes les tailles sont en `cqw`, le rendu est identique sur projecteur, portable et aperçu présentateur.
- **Synchronisation sans serveur** : position, chrono, écran masqué et réponses de la salle sont stockés dans `localStorage` ; la fenêtre présentateur et la fenêtre projetée se synchronisent via l'événement `storage` (même navigateur).
- **Animations** : CSS uniquement (entrée de slide, révélations, nuage de mots), neutralisées par `prefers-reduced-motion`. Motion reste disponible si un besoin dépasse le CSS.
- **Quiz** : révélation en CSS pur (`:has`), sans JavaScript.
**Conséquences** : aucune dépendance lourde, aucune donnée envoyée. Limite : la synchronisation ne fonctionne qu'entre fenêtres du même navigateur (suffisant pour le duo écran portable + projecteur). Le mode téléphone (v1.1) se branchera sur la même API de stockage.

## ADR-013 — Catalogue « streaming »
**Contexte** : le porteur de projet veut que le catalogue reprenne les codes d'une plateforme de streaming (« voir une formation comme une série »), avec une intro animée, des affiches, des favoris.
**Décision** :
- On reprend les **codes d'expérience** (tête d'affiche, rangées horizontales, tuile qui s'agrandit au survol, top 10, ma liste, reprendre, fiche avec épisodes), **jamais les éléments de marque** d'un tiers : ni logo, ni couleur, ni son. L'intro est un « ident » propre à la DA (logotype, rubans cobalt/cyan, plongée dans le point orange) ; le son est un fichier optionnel `public/sounds/intro.mp3` **original ou sous licence**.
- **Affiches générées en SVG** à partir des assets de la DA, une composition par pilier, variée par le numéro de la formation. Les surfaces « cinéma » (affiches, tête d'affiche, intro) utilisent toujours les tokens sombres (`data-theme="dark"`), la page suit le thème.
- **Favoris et reprise** dans `localStorage` (même store que le moteur de présentation, ADR-012) : confort du visiteur, aucun compte (ADR-001).
- Les 13 autres formations ont une fiche Velite (métadonnées de `CATALOGUE.md`) sans séquences ; seules les formations avec séquences sont configurables.
**Conséquences** : la page `/formations` remplace le catalogue « liste + filtres » prévu ; les filtres par niveau et public restent à ajouter (PRD v0.3).

## ADR-014 — Éditeur visuel intégré, local, format « canvas »
**Contexte** : le formateur veut créer et modifier ses formations à la souris (façon Canva / Figma) avec sa DA en bibliothèque. Les slides MDX ne sont pas modifiables visuellement. Options étudiées : éditeur intégré, outil externe + conversion (perte de l'interactivité et de l'adaptation), éditeur commercial (licences, dépendance).
**Décision** :
- **Éditeur intégré au site** (option A), rendu en HTML/CSS identique à la projection. Manipulation avec les bibliothèques MIT **Moveable** (déplacer, redimensionner, pivoter, guides magnétiques) et **Selecto** (sélection multiple).
- **Format « canvas »** : une séquence est un fichier JSON (`content/formations/<slug>/modules/NN-nom.json`) ; une slide est une liste d'éléments positionnés sur une scène logique de 1600 × 900, avec style, animation et visibilité. Les séquences MDX existantes restent lisibles pendant la transition ; **le pilote sera converti** (étape E5).
- **Édition locale uniquement** : l'éditeur et ses routes d'API n'existent qu'en développement (`npm run dev`), écrivent dans les fichiers du projet, et un bouton « Publier » fait le commit et le push sur GitHub. En production, le site reste statique et sans compte (ADR-001 inchangé).
- **Couleurs et polices** : la DA par défaut (tokens, qui s'adaptent au clair et au sombre ; Poppins et Inter), et un choix libre possible (couleur personnalisée, police Google) **stocké dans le contenu**, jamais dans le code, avec un **avertissement de contraste** calculé en direct. La règle « jamais de couleur en dur » reste valable pour le code.
- **Mode QR code (ADR-010) mis en pause** : la couche `lib/live.ts` reste en place, non branchée.
**Conséquences** : chantier en 5 étapes (E1 fondations, E2 bibliothèque, E3 blocs interactifs, E4 animations, E5 formations et conversion du pilote). Le contenu devient éditable sans code ; l'historique des versions est assuré par Git.

## ADR-015 — Versions d'une formation côte à côte (V1 / V2)
**Contexte** : la refonte P0 du pilote (`docs/formations/ia-generative/plan-refonte-p0.md`) change l'ordre, les formats et une bonne partie du contenu. Le formateur veut développer la V2 à part et **garder la V1** pour comparer.
**Décision** :
- Une nouvelle version est une **formation à part entière** (`content/formations/<slug>-v2/`), avec deux champs de frontmatter : `version` (libellé de l'onglet, ex. « V2 ») et `variantOf` (slug de l'original).
- Le **catalogue n'affiche que l'original** (`getCatalogueFormations`) : pas de doublon d'affiche ni d'épisodes.
- Le **configurateur** affiche des onglets V1 / V2 (`getVersions`) qui mènent d'une version à l'autre. Chaque version a son URL de session et son propre stockage local (position, nuage de mots, sondages).
- Nouveau composant `<Format is|not>`, sur le modèle de `<Level>` / `<Audience>`, pour faire varier des slides selon la durée (une démo de plus en 2 h, une slide en demi-journée seulement).
**Conséquences** : la V1 reste intacte et projetable. Quand la V2 sera validée, elle remplacera la V1 (renommage du dossier, ou bascule de `variantOf`), et la V1 pourra être archivée. La conversion canvas (ADR-014, E5) portera sur la version retenue.

## ADR-016 — Mode téléphone intégré aux slides (reprise d'ADR-010)
**Contexte** : le formateur veut des interactions « comme Kahoot » : QR code, réponses depuis les téléphones, résultats en direct, podium. ADR-010 l'avait prévu en v1.1, ADR-014 l'avait mis en pause. Le skill `createur-de-quiz` fournit un kit de quiz autonome (Supabase + Vercel) éprouvé, mais limité aux quiz et extérieur au support.
**Décision** :
- **Intégré aux slides**, pas une page séparée : les composants existants `WordCollect`, `Poll` et `Quiz` passent en mode téléphone quand la session est lancée avec `telephone=1` (case du configurateur) et que Supabase est configuré. Sinon, mode salle inchangé.
- **Schéma générique** `supabase/live-schema.sql`, repris du modèle de sécurité du kit : une séance (code à 6 caractères) et des activités (mots, sondage, quiz) ouvertes par l'écran projeté quand la slide s'affiche. Secrets, réponses et corrigés sans politique RLS ; tout passe par des fonctions `security definer` ; points calculés côté serveur (`1000 × (1 − t/durée/2)`) ; corrigé envoyé à l'ouverture et jamais lisible par les téléphones.
- Page téléphone `/jouer?code=…` : pseudo, puis l'activité en cours, suivie en temps réel (Supabase Realtime) avec un rafraîchissement de secours.
- Nouveaux composants MDX : `<Live>` / `<Live off>` (contenu selon le mode) et `<Leaderboard />` (podium). Prop `prompt` pour la question affichée sur les téléphones.
- Seul l'écran projeté ouvre et révèle les activités ; la vue présentateur affiche le code et « Nouveau code ».
**Conséquences** : le site reste sans compte utilisateur ; une seule base hébergée, sans clé secrète côté site. Les QR codes ne marchent qu'une fois le site en ligne (`NEXT_PUBLIC_SITE_URL`). Le formateur crée lui-même les projets Supabase et Vercel (docs/LIVE.md). L'ancienne table `responses` d'ADR-010 est abandonnée.

## ADR-017 — Retours de relecture partagés (surcouche de commentaires sur Vercel Blob)
**Contexte** : le formateur relit le site directement dans le navigateur et veut des retours précis (« supprime ce bouton ») qui se collent dans un prompt, y compris à plusieurs relecteurs. La première version stockait tout dans le navigateur (`localStorage`), donc non partageable. ADR-001 exclut tout backend pour le contenu pédagogique.
**Décision** :
- La surcouche `components/feedback/FeedbackOverlay.tsx` couvre toute la plateforme (montée dans `app/layout.tsx`) : clic sur un élément, description lisible de la cible (« bouton "Supprimer" »), page, séquence, slide, étape, sélecteur, thème, taille de fenêtre, auteur. « Copier les correctifs pour Claude » produit un prompt Markdown.
- **Stockage partagé dans Vercel Blob** via une route `app/api/feedback` : un fichier JSON par commentaire (`feedback/<horodatage>-<id>.json`), donc pas de conflit d'écriture ; lecture régulière toutes les 10 s.
- **Protégée par un code d'accès partagé** (`FEEDBACK_KEY`, en-tête `x-feedback-key`) : sans ce code ou sans `BLOB_READ_WRITE_TOKEN`, la route répond 404 et la surcouche retombe sur `localStorage`. Le code est demandé une fois, puis mémorisé dans le navigateur.
- Visible en dev, ou en production avec `NEXT_PUBLIC_FEEDBACK=1` (à retirer pour une session devant public).
**Conséquences** : c'est la première route d'API active en production, strictement limitée à la relecture ; aucun compte, aucun contenu participant. Les fichiers Blob sont en accès public par URL non devinable : ne rien écrire de confidentiel dans un commentaire. Supprimer les commentaires les supprime pour tous.

## ADR-018 — Formation `elus-socle` : audience `elus`, parcours N1/N2/N3
- Décision : nouvelle audience `elus` ; champ optionnel `parcours` (N1/N2/N3) sur les formations ; `kind` étendu à `demo` et `pause`. Modules quiz avec suffixe de lettre (02b, 03b, 13b).
- Pourquoi : une journée de 7 h pour les élus, déclinée en trois niveaux, sans casser les formations existantes.

## ADR-019 — Fiche de démo : une source, projection + impression
- Décision : collection Velite `fiches` ; `<DemoSheet id>` rend deux slides (« La démo », « On regarde ») ; plan B et script en notes ; pages `/formations/[slug]/fiches` pour l'impression (version formateur / participants).
- Principe : le formateur pilote, un élu dicte, la salle vote. Aucune IA dans les mains du public.

## ADR-020 — Démo en direct ⇄ enregistrée
- Décision : état `demo-mode` (global `all` + surcharge par fiche), touche D et bouton dans la barre présentateur. Vidéos hors Git (`public/demos/<formation>/`), placeholder si absente.

## ADR-021 — Vote de la salle pour choisir un cas
- Décision : `DemoVote` (sondage `demo-choice:<id>`) et `ChoiceGate` qui n'affiche que la démo choisie ; consultatif, un choix vide montre tout.

## ADR-022 — Impression via `@media print`
- Décision : `styles/print.css` redéfinit les tokens depuis les variables de palette (clair, sans aplat orange) ; pas de couleur en dur.

## ADR-023 — Hub `/collectivites`
- Décision : page d'entrée V3 (principe, parcours N1/N2/N3, journée matin/après-midi, délégations dans `lib/collectivites.ts`, formats salle/visio), lien depuis l'accueil et ligne « Collectivités » du catalogue.

## ADR-029 — Bibliothèque de cas : on choisit les cas, pas une suite fixe
- Décision : tous les cas de `elus-socle` vivent dans un seul module (`08-les-cas`, composant `CaseLibrary`). Le formateur choisit et ordonne les cas au configurateur ; le choix voyage dans l'URL (`cas=conseil,culture,…`, cohérent avec l'ADR-003). La session ne contient que ces cas ; la touche C ouvre un menu pour sauter à un cas.
- Pourquoi : la durée et l'intérêt varient selon le public ; une suite fixe obligeait à sauter des modules à la main.
- Conséquences : `lib/cases.ts` est la source des cas, durées et pause. La pause se place d'elle-même vers la mi-journée.
- Numérotation : les ADR proposés dans `PLAN-DECK-IFELC.md` (024 à 028) restent à renuméroter à partir de 032.

## ADR-030 — `AgentStage` : une scène d'agents réutilisable
- Décision : composant `AgentStage` + scènes de données dans `lib/agent-scenes.ts` (couloirs d'agents nommés, tableau salles × jours ou 4 colonnes, brouillons). Animation par étapes (`Step`) en CSS seul, désactivée sous `prefers-reduced-motion`. Deux scènes : `culture-planning`, `conseil-enregistre`.
- Nouveau token `--danger` (rouge des conflits), clair et sombre, **dérivé, à valider** (voir `DA.md`).

## ADR-031 — Ressources des cas générées depuis les kits
- Décision : `scripts/build-resources.mjs` lit `docs/formations/elus-socle/cas/*.md` (section « Données fournies ») et produit `public/ressources/<formation>/<groupe>/*.txt|csv` et `lib/resources.generated.ts`. Pages imprimables `/formations/<slug>/ressources[/<groupe>]` (CSS d'impression `styles/print.css`). Le script retire tout contenu réservé au formateur (corrigés, « raté », versions de référence).
- À relancer après toute modification des kits. Données entièrement fictives.
