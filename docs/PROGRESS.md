# PROGRESS.md — Avancement

_Dernière mise à jour : 02/12/2026_

## 🔄 En cours — Écosystème Collectivités (branche `collectivites-cadrage`, PR #1)
Offre : formations de **7 h** (présentiel ou visio) pour élus, 3 niveaux (N1 base, N2 par délégation, N3 référent), théorie puis pratique. Plan : `docs/COLLECTIVITES.md` (v1, **à valider**).
- [x] Questionnaire de cadrage, plan v1, relecture par 12 experts
- [x] Déroulé du N1 : `docs/formations/elus-socle/niveau-1.md`
- [x] 9 kits de cas pratiques (commune fictive Valmont-sur-Aure), jeu « Humain ou IA ? » avec grille imprimable : `docs/formations/elus-socle/cas/`
- [x] Dossier pour l'organisme : fiches programme N1, N2 (7 délégations), N3, référentiel de compétences, proposition commerciale, fond théorique du N1, évaluation et satisfaction : `docs/formations/elus-socle/offre/`
- [x] Pages de synthèse (`docs/collectivites-programme.html`) ; deck et document de déroulé publiés comme artefacts
- [x] PDF de présentation du programme pour l'organisme (6 pages, DA claire) : `docs/formations/elus-socle/pdf/programme.html` → `programme-formation-ia-elus.pdf`. Reste à compléter : profil du formateur, contact, lien vidéo, nom de l'organisme
- [x] **Teaser vidéo V3 rendu** (03/12/2026) : vrai teaser marketing de 32 s, sur la demande du formateur (punchy, pas de détail ni de ratés) : « Bienvenue dans la formation sur l'IA générative », expert, constat, ce qu'on gagne, appel à l'action. Voix Windows provisoire, musique de fond et effets synthétisés (voix prioritaire par sidechain), sous-titres incrustés, version sans son. Vidéos libres Pexels (`video/stock.json`, `docs/formations/elus-socle/video/credits.md`). Fichiers dans `video/out/` (non versionnés ; `npm run stock && npm run voices && npm run render`). Reste : valider le texte, voix ElevenLabs, contact, éventuellement allonger
- [x] Mémo des faits à vérifier : `offre/memo-faits-a-verifier.md` (à relire, 14 points à revérifier la veille d'une séance)
- [x] 4 kits « mini-parcours » pour les délégations à refaire (02-03/12/2026), chacun en version flash 10 min et complète 45 min : `cas/urbanisme-plu.md`, `cas/social-ccas-jeunes.md`, `cas/ecoles.md`, `cas/securite-tranquillite.md`. Non relus ; sources web partielles, « à vérifier » (cadre d'usage de l'IA à l'école, caméras augmentées, seuil du conseil local de sécurité). Écoles et sécurité à valider avec le formateur : sujets jugés importants mais encore flous
- [ ] Relecture critique du dossier (regard « responsable qualité de l'organisme »)
- [ ] Relire les kits et fiches : contenu généré, non relu ; plusieurs faits « à vérifier » (permis minibus, connexions des assistants, dates des appareils, indicateurs de la certification qualité, financement des élus)
- [ ] Trancher : première session via l'organisme ou en direct ; tarifs et modèle de collaboration ; agents hors périmètre ou non ; rangée « Collectivités » dans le catalogue
- [x] **Plan V3 du hub collectivités** : `docs/PLAN-V3.md` (état des lieux, architecture, 9 étapes, ADR-018 à 023, risques, 15 questions). **À valider avant tout code.**
- [ ] Phase 2 : support projeté (deck) et contenu `elus-socle` sur la plateforme (spec : `cas/_integration-plateforme.md`, 27 à 36 h estimées), fausses données, visuels et logos
- [ ] Ouvrir les ADR : parcours à trois niveaux, adaptation seniors, nomenclature `elus-` ; ajouter la clé de public `elus` ; corriger CATALOGUE.md et CONTENT_MODEL.md

## ✅ Fait
- Docs de pilotage initiales (CLAUDE.md, DA, PRD v0.1.1, TECH, DECISIONS, CATALOGUE)
- Choix de stack : Next.js (ADR-005)
- **Phase 1 : fondations** (branche `phase-1-fondations`)
  - [x] Dépôt git + docs rangés dans `docs/`
  - [x] Next.js 16.4 (App Router) + TypeScript strict + Tailwind 4.3 + ESLint (ADR-006, ADR-009)
  - [x] `styles/tokens.css` light/dark, Tailwind mappé uniquement sur les tokens (ADR-006, ADR-007)
  - [x] next-themes (`data-theme`, défaut `system`, sans flash) + `ThemeToggle` (Clair / Sombre / Système)
  - [x] Poppins 600/800 et Inter via next/font (`--font-poppins`, `--font-inter`)
  - [x] Composants brand : Logotype, Halo, Grid, Lines, DottedArc, SignalDot, TechStar, Tag, Texture, Arc, SectionLabel, DotMatrix
  - [x] Page `/styleguide` : palette, tokens, typo, logotype, assets, dégradés, contrastes calculés en direct
  - [x] Accueil provisoire : bloc « Positionnement »
  - [x] Focus double anneau (ADR-008), `prefers-reduced-motion`, navigation clavier
- PRD v0.2 : mode présentateur, effet miroir, quiz/avis bimodes, vote téléphone en v1.1 (ADR-010)
- Réorganisation : pilote d'abord, catalogue ensuite (ADR-011)
- `docs/CONTENT_MODEL.md` reconstruit (v0, à valider)
- **Pilote `ia-generative` v0 projetable de bout en bout** (« fonce, on itérera après ») : phases 2 à 4 menées d'un bloc
  - [x] Velite + schémas formation / module ; moteur de présentation (ADR-012)
  - [x] Mode présentation (clavier, plein écran, écran masqué) + vue présentateur synchronisée (notes, slide suivante, chrono)
  - [x] Composants : Slide (5 mises en page), Step/Points, Quiz, Poll, WordCollect (effet miroir), Stat, QRCode, Quote, Excerpt, Pillars, Card/Columns ; schémas NextWord, Rings, Pipeline, Timeline
  - [x] `<Level>` / `<Audience>` + configurateur de session (`/formations/ia-generative/configurer`)
  - [x] Cours en MDX, notes de l'orateur, quiz final de 10 questions
- **Itération 1 sur le pilote** (retours du formateur)
  - [x] IA / ML / DL / IA générative / IA agentique ; animation des vecteurs (roi − homme + femme ≈ reine, dézoom)
  - [x] Vecteurs en **3D plein écran et interactifs** : arrivée en plongée, 4 temps de caméra, rotation à la souris, zoom molette, vol vers un mot, 2e analogie Paris − France + Italie ≈ Rome
  - [x] Multimodalité, exemples en images, démos texte / image / vidéo
  - [x] Nouvelle séquence « Ce qu'elle rend possible » (santé, science, accessibilité)
  - [x] Nouvelle séquence « Prévention » (énergie, coûts cachés, 3 arnaques réelles, loi SREN)
  - [x] Atelier deepfake (demi-journée) ; vote d'arbitrage bénéfices / risques
  - [x] Numérotation automatique des séquences, durées par format (2h = 114 min, 1h = 53 min, demi-journée = 3h09), séquences décochables
- **Catalogue « streaming »** (PRD v0.3, ADR-013)
  - [x] CTA « Se former » + intro animée avec son original synthétisé, rejouée à chaque « Se former »
  - [x] Raccourci `R` en session : retour au début du deck
  - [x] Next.js 16.4.0 → 16.4.3 (correctif de sécurité)
  - [x] Tête d'affiche, rangées défilantes, tuiles qui s'agrandissent, top 10, ma liste, reprendre, fiche avec épisodes
  - [x] Affiches SVG pour les 14 formations ; fiches Velite des 13 autres formations (métadonnées)

## 🔄 En cours — Phase 3 : éditeur visuel (branche `phase-3-editeur`, ADR-014)
- [x] **E1 Fondations** : format canvas (JSON), rendu dans le moteur de présentation, page éditeur `/editeur` (séquences, slides, canvas 16:9, sélection simple et multiple, déplacer / redimensionner / pivoter, guides magnétiques, alignements, texte / rectangle / ellipse / ligne, panneau de style avec presets typographiques de la DA, couleurs DA + libres, contrôle du contraste en direct, verrouillage, premier / arrière-plan, notes, raccourcis clavier, annuler / rétablir, enregistrement automatique, bouton Publier)
  - [x] Correctifs après tests : boîtes de dialogue intégrées (les navigateurs bloquaient `prompt()` / `confirm()`), focus automatique dans le texte au double-clic, écriture atomique des fichiers, cache disque Turbopack désactivé en dev (styles périmés)
  - [ ] À tester par le formateur : le bouton **Publier** (commit + push) n'a pas été déclenché pendant le développement
- [ ] **E2 Bibliothèque** : assets de la DA et nouveaux (vagues, formes, icônes, images), modèles de slides, polices et couleurs libres
- [ ] **E3 Blocs interactifs** : quiz, sondages, nuage de mots, schémas… ; notes ; visibilité niveau / public / format
- [ ] **E4 Animations** : entrées, ordre de révélation, transitions, aperçu
- [ ] **E5 Formations** : création depuis le catalogue ; conversion du pilote au format canvas

## ✅ Outil de relecture (30/11/2026)
- [x] **Surcouche de commentaires** (`components/feedback/FeedbackOverlay.tsx`, `styles/feedback.css`) : bouton « Commenter » (ou `Alt+C`), survol et clic sur l'élément exact, commentaire enregistré avec page, séquence, slide, étape, sélecteur, texte, thème et taille de fenêtre ; épingles numérotées ; liste ; bouton **« Copier les correctifs pour Claude »** (prompt Markdown prêt à coller). Stockage local (`localStorage`), actif en dev ou avec `NEXT_PUBLIC_FEEDBACK=1`. Pas de backend (ADR-001).
- [x] **Retours partagés (ADR-017)** : stockage dans Vercel Blob (`app/api/feedback`), code d'accès `FEEDBACK_KEY`, auteur, cible décrite (« bouton "Supprimer" »). À activer sur Vercel : store Blob relié au projet, `FEEDBACK_KEY`, `NEXT_PUBLIC_FEEDBACK=1`.

## ⏸️ En pause
- (Mode QR code repris par ADR-016)

## 🔄 En cours — Itérations sur le pilote (branche `phase-2-conception`)
- [ ] Relecture du cours par le formateur (fond, ton, exemples, anecdotes personnelles)
- [x] Fact-check complet (`docs/formations/ia-generative/analyse/09-fact-check.md`) : Mata v. Avianca, SREN, Arup, MASAI, AIE confirmés ou mis à jour ; Sora, DALL·E et indices visuels obsolètes corrigés dans les MDX (11/11/2026)
- [ ] Reste à valider : chiffres AIE 2026 du module 07 (`draft`), nom « Vibe » de l'assistant Mistral (non recoupé)
- [x] **Analyse critique par 9 experts** (11/11/2026) : synthèse `docs/formations/ia-generative/analyse/00-synthese.md`
- [x] Plan de refonte P0 validé : `docs/formations/ia-generative/plan-refonte-p0.md`
- [x] **V2 du pilote** (`ia-generative-v2`, branche `pilote-v2`, ADR-015) : 17 séquences, 60 / 117 / 210 min ; « L'IA dans ma vie », atelier « À vous de demander », arnaques 2026, retour au positif, récap actif, carte d'engagement ; onglets V1 / V2 dans le configurateur ; composant `<Format>` ; canaux `reseau` et `web` pour `ScamCard`. Storyboard : `docs/formations/ia-generative/storyboard-v2.md`, cartes à imprimer : `cartes-scenarios.md`
- [x] Retours du formateur sur la V2 (12/11/2026) : titres courts et explicites, slide « tâches » retirée, démos fixées (image, chanson, caméra), vrai captcha, chatbot / assistant / agent / IA agentique, clavier du téléphone expliqué, « comment faire un bon prompt », réflexes illustrés, 3 arnaques max, slide « retour sur l'atelier » retirée
- [x] Page publique `/guides/ia-au-quotidien` : 12 cas pas à pas (étapes, prompt à copier, outils, vérifications, liens officiels), QR code en fin de séquence 04 (`QRCode path=…` + `NEXT_PUBLIC_SITE_URL`)
- [x] 10 images libres de droits intégrées (crédits : `docs/formations/ia-generative/medias.md`)
- [ ] Médias à fournir : faux Pentagone, salon « après », vidéo générée, voix clonée (liste dans `medias.md`)
- [x] **Mode téléphone type Kahoot** (ADR-016) : schéma `supabase/live-schema.sql` (testé en local : 31 vérifications), page `/jouer`, QR code et résultats en direct sur nuages de mots, sondages et quiz, points et podium, case « Réponses par téléphone » au configurateur, code de séance dans la vue présentateur, test de charge `scripts/live-load-test.mjs`. Guide : `docs/LIVE.md`
- [x] Projet Supabase `quiz-live` créé (gratuit, Paris, partagé par toutes les présentations) et schéma appliqué : colonne `deck` par séance, purge à 48 h (déclencheur + `pg_cron`). Skill utilisateur `supabase-quiz-live` (règles d'usage) (22/11/2026)
- [x] Site branché sur `quiz-live` : `.env.local` rempli, `deck` transmis à `live_create_session`. Test de charge à 60 joueurs / 3 questions (22/11/2026) : 0 erreur, médiane 114 ms, p95 487 ms, max 740 ms
- [ ] Déroulé complet avec 2-3 téléphones (nécessite la mise en ligne Vercel pour les QR codes)
- [ ] Mise en ligne (Vercel) : indispensable pour que les QR codes marchent sur les téléphones
- [ ] P1 (PRD v0.5 à proposer) : quiz final en situations et micro-quiz, kit de démarrage et page `/kit` (QR code), menu de démos et minuteur en composants, presets de session, clés de public `etudiants` / `juniors`, cartes « feu tricolore »
- [ ] Slide « Qui suis-je » : nom et accroches à valider
- [ ] Images à fournir (`public/formations/ia-generative/`) : exemples multimodaux, photo réelle/générée, images virales
- [ ] « Humain ou IA ? » : remplacer/compléter les extraits
- [ ] Lien du formulaire d'avis (QR code séquence 15)
- [x] Son d'intro original, synthétisé dans le navigateur (remplaçable par `public/sounds/intro.mp3`)
- [ ] Aperçu de toutes les variantes (ADR-004)
- [ ] Test de projection en conditions réelles (16:9, light et dark, deux écrans)

## ⏸️ En attente du porteur de projet
- ⚠️ **Planches `docs/assets/da-light.png` et `da-dark.png` absentes** : fidélité aux planches non vérifiée.
- Validation de `docs/CONTENT_MODEL.md` v0
- Points ⚠️ de DA.md : nom de `#0B0F14`, dégradé `#0B3DFF`, `--grad-deep`/`--grad-signal` en light (ADR-007)
- Questions ouvertes du PRD (domaine, export PDF, mention onepoint)

## ✅ Review du formateur (30/10/2026) — voir `docs/REVIEW-2026-10-30.md`
- [x] Tête d'affiche : boutons qui chevauchaient « Top 10 », « g » de « générative » collé au sous-titre
- [x] Logo sur une ligne (DA.md mise à jour), cliquable vers l'accueil sur toutes les pages
- [x] Réponses : niveaux et publics, formats, Vercel, QR codes ; liste des visuels ; améliorations proposées (à choisir)
- [x] `creativite-augmentee` amorcée : 13 séquences, 2 h et demi-journée (storyboard `docs/formations/creativite-augmentee/storyboard.md`)
- [ ] Relecture de `creativite-augmentee` et vérification des références ⚠️

## 📋 Catalogue : suite
- [ ] Filtres par niveau et public (PRD v0.3)
- [ ] Rédiger les formations `v1` (art du prompt, prototyper, créativité augmentée, IA responsable)

## 📋 v1.1
- [ ] Mode « téléphone » pour Quiz et Poll via service temps réel hébergé (ADR dédié)

## 💡 Idées pour plus tard
- Récap envoyé aux participants après la session
- Export PDF du support

## 🔄 En cours — Deck formateurs IFELC, fiche 12 (8 h) (09/12/2026)
- [x] **Plan** : `docs/PLAN-DECK-IFELC.md` (journée de 8 h, deux modes de pratique, visio, deux animateurs, réutilisable / manquant, 9 étapes, ADR-024 à 028 proposés, risques, 15 questions). **À valider avant tout code.**
- [x] **Correctifs elus-socle (09/12/2026), branche `claude/deck-formateurs-ifelc-37fed3`** : (1) `AgentStage` (culture, conseil enregistré) ; (2) ressources par cas, pages imprimables et téléchargements ; (3) choix des cas (`cas=`, menu C) ; (4) carte du hub et ligne « À la une : collectivités » ; (5) passe éditoriale. ADR-029 à 031.
- [ ] Reste à faire sur ces correctifs : médias du jeu « Humain ou IA ? » (éléments 3 à 12), validation du token `--danger`, report sur `elus-ifelc`, relecture en vrai sur grand écran et fenêtre présentateur.
- [ ] Étapes 0 à 8 du plan (prérequis : mise en ligne Vercel + Supabase)

## ✅ V3 collectivités (02/12/2026) — voir `docs/PLAN-V3.md`
- [x] Moteur : audience `elus`, collection `fiches`, DemoSheet, bascule direct/enregistré, vote de la salle, impression
- [x] Contenu `elus-socle` : 18 modules, 17 fiches de démo
- [x] Hub `/collectivites`, ligne catalogue, lien accueil ; build 59 pages, lint OK
- [ ] Enregistrer les vidéos dans `public/demos/elus-socle/`
- [ ] Déployer sur Vercel + variables Supabase pour le mode téléphone, test à 2–3 téléphones
- [ ] Jeu « Humain ou IA ? » : fournir les médias ; choisir les outils musique/vidéo
- [ ] Vérifier les faits (mémo `docs/collectivites/`) ; proposer PRD v0.5
- [ ] En-tête mobile du hub : le bouton de thème déborde légèrement à 375 px
- [x] Sécurité (02/12/2026) : Next.js 16.4.3 → 16.5.0 (+ eslint-config-next), alerte SecurityFatalError disparue ; build et lint OK
