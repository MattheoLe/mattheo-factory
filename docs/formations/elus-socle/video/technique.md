# Technique — Remotion et ElevenLabs

Mise à jour v2 (02/12/2026). Le projet existe et rend : `video/` à la racine du dépôt (exclu de `tsconfig` et d'ESLint du site, `node_modules`, `out`, voix générées et `.env` ignorés par git).

## État au 03/12/2026 : teaser V3 de 32 s
Le teaser actuel est court et marketing (voir `scenario.md`). Le mixage `npm run mix` ajoute la voix, des effets synthétisés et une **musique de fond synthétisée** (`scripts/make-music.mjs`, réglable avec `MUSIC_GAIN`, baissée sous la voix par sidechain). Les chiffres de durée et de plans plus bas décrivent la V1 de 2 min 48 : à relire en conséquence.

## V1 (03/12/2026) : sans IA générative
Décision du formateur : **aucune vidéo ni image générée par IA**. Plans = vidéos libres de droits **Pexels** (`video/stock.json`, `credits.md`) + maquettes motion (`video/src/Mocks.tsx`). Voix = Windows (Hortense) en attendant ElevenLabs. La clé `VIDEO_GEN_API_KEY` de `.env` n'est plus utile.

## Utilisation
```powershell
cd video
npm install          # une seule fois
npm run stock        # télécharge les vidéos Pexels dans public/stock (non versionné)
npm run voices       # génère les voix (provisoire : Windows, gratuit) et recalcule les durées
npm run studio       # prévisualisation Remotion
npm run render       # rend sans audio puis mixe la voix avec ffmpeg : out/teaser.mp4 et out/teaser-sans-son.mp4
npm run render:muted # seulement le rendu image (out/video-only.mp4)
npm run mix          # seulement le mixage (voix) si le rendu image existe
```
Remotion n'était pas installé globalement : il est installé dans `video/` (Remotion 4.0.548, Node 24, ffmpeg déjà présent).

## Résultat V1
Rendu de contrôle : **167,97 s**, H.264 1920×1080 30 i/s, audio AAC (crête -3,3 dB), sous-titres incrustés, mention de fin « Images d'illustration (Pexels), cas fictifs ». Le mixage audio natif de Remotion a échoué sous Windows (dossier temporaire manquant) : le mixage est donc fait par `scripts/mix-audio.mjs` (ffmpeg), ce qui fonctionnera aussi avec les voix ElevenLabs. Un rendu complet prend environ 14 min.

## Ce qui est fait
- **Composition** `Teaser` et `TeaserSilent`, 1920×1080, 30 i/s, durée calculée à partir de la voix (actuellement **168 s = 5 039 images**).
- **DA** : `styles/tokens.css` importé tel quel, `data-theme="dark"`, **aucune couleur en dur** ; Poppins 800/600 et Inter via `@remotion/google-fonts`.
- **Scènes pilotées par les données** (`src/script.json` : titres, capsules, textes, plans) ; sous-titres incrustés générés depuis le texte et la durée de la voix.
- **Cartes d'attente** étiquetées pour chaque plan IA et capture manquants : la vidéo se rend déjà. Pour brancher un fichier réel : le déposer dans `video/public/ia/` ou `video/public/captures/` et l'ajouter dans `src/media.ts`.
- **Voix** : `scripts/make-voices.mjs`, un fichier par scène ; fournisseur `windows` (voix Hortense, brouillon) ou `elevenlabs` (écrit mais **non testé** faute de clé). Une scène seule : `node scripts/make-voices.mjs s3-matin`.
- Contrôle visuel : quatre images de test rendues (scène 1, 2, 5), thème sombre OK.

## Ce qui reste (tâches)
| # | Tâche | Dépend de |
|---|---|---|
| 1 | Valider scénario v2 et voix off (le formateur) | — |
| 2 | Animations de schémas propres à chaque scène (nœuds, cartes Chatbot → Agent, escalier N1/N2/N3, onde dédoublée, carrousel) en SVG animés, à la place du gabarit commun | 1 |
| 3 | ~~Générer les images IA~~ : abandonné (V1 avec vidéos libres Pexels) | — |
| 4 | Capturer C-01 à C-03 (possibles maintenant), puis C-04 à C-06 | contenu `elus-socle`, hub V3 |
| 5 | Intégrer médias réels, zooms et recadrages dans Remotion | 3, 4 |
| 6 | Musique et effets sonores : choisir, vérifier la licence, mixer (voix prioritaire, musique en retrait) | 1 |
| 7 | Voix ElevenLabs : choisir la voix, générer, recaler les durées, corriger la prononciation | clé ElevenLabs |
| 8 | Transitions entre scènes (balayages, zoom, fondus) et recalage final | 2 à 7 |
| 9 | Rendus final et sans son, relecture en mode sombre, contrôle ≤ 180 s | 8 |

## Accès et décisions à demander au formateur
1. **Clé ElevenLabs** et choix de la voix : à placer dans `video/.env` (copier `video/.env.example` ; **jamais commité**). Pas de clonage de la voix du formateur sans son accord explicite.
2. **Clé de l'outil de génération image/vidéo** retenu (ou « je génère moi-même avec les prompts »). Le champ `VIDEO_GEN_API_KEY` est réservé dans `.env.example`, aucun script ne l'utilise encore : à brancher une fois l'outil connu.
3. **Musique** : morceau libre de droits à valider (licence lue avant usage).
4. **Contact** `[contact à compléter]` et nom de l'organisme.
5. **Licence Remotion** : vérifier qu'elle couvre un usage commercial indépendant (à contrôler sur le site de Remotion).
6. **Planches DA** `da-light.png` / `da-dark.png` (dossier `docs/assets/` vide dans ce dépôt).
7. **Captures** : quand le contenu collectivités et le hub V3 sont prêts.

## Contrôles avant livraison
Durée ≤ 180 s · voix off ≤ 380 mots (304) · pas de texte orange ou cyan sur fond clair (vidéo entièrement sombre) · aucun chiffre, prix, client inventé · aucune vraie donnée ni personne réelle · mention « images générées par IA » en scène 8 · cohérence avec `programme-valide.md`.
