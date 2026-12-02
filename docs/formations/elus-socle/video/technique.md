# Technique — produire la vidéo avec Remotion et ElevenLabs

Statut : plan de production, rien n'est rendu. Les accès seront fournis plus tard par le formateur.

## 1. Paramètres de la composition
- Remotion (React + TypeScript). Un dossier à part dans le dépôt, par exemple `video/` à la racine, avec son propre `package.json` pour ne pas toucher à l'application Next.js.
- **1920×1080, 30 images par seconde.**
- Durée totale : **175 s = 5 250 images** (plafond : 5 400 images pour 3 minutes).
- Composition principale `Presentation` en 8 séquences (`<Series>` ou `<Sequence>` avec chevauchement de 10 à 18 images pour les transitions) :

| Scène | Début (image) | Durée (images) |
|---|---|---|
| 1 Le problème | 0 | 540 |
| 2 La méthode | 540 | 720 |
| 3 Matin : comprendre | 1 260 | 660 |
| 4 Matin : voir et douter | 1 920 | 660 |
| 5 Conseil | 2 580 | 900 |
| 6 Reste du tour | 3 480 | 720 |
| 7 Retenir et suite | 4 200 | 660 |
| 8 Appel à l'action | 4 860 | 390 |

Total : 5 250 images. Les durées finales seront recalées sur la durée réelle de chaque piste de voix (voir §3).
- Tokens de `styles/tokens.css` copiés dans un fichier `theme.ts` unique (aucune couleur en dur ailleurs) ; polices Poppins et Inter chargées avec `@remotion/google-fonts`.
- Animations : `spring()` et `interpolate()`, easing doux ; schémas en SVG animés.
- Composants à écrire : `Scene`, `SurTitre`, `Card`, `Capsule`, `Logotype`, `Halo`, `Grid`, `DottedArc`, `SignalDot`, `Subtitles`, puis un composant par scène.

## 2. Voix off avec ElevenLabs
1. Préparer **8 textes**, un par scène, tirés de `voix-off.md` (indications de pause converties en balises du modèle utilisé).
2. Choisir une voix française posée (voir `assets.md`), régler stabilité élevée, vitesse un peu lente ; garder le **même réglage** pour toutes les scènes.
3. Générer **un fichier audio par scène** (`scene-1.mp3` … `scene-8.mp3`) : cela permet de régénérer une seule scène et de caler chaque scène sur sa durée.
4. Mesurer la durée de chaque piste ; ajuster la durée de scène si besoin, tout en restant sous 3 minutes (chaque scène = durée de voix + 1 à 2 s).
5. Écouter à voix haute, corriger la prononciation (« IA », « chatbot »), régénérer.
6. Mixer dans Remotion avec `<Audio>` : voix à 100 %, musique baissée sous la voix, fondu de 1,5 s à la fin. Plafond de crête : -1 dBFS.

## 3. Sous-titres incrustés
- Sous-titres **toujours générés**, affichés en bas, Inter 600, fond `--surface` semi-transparent, 2 lignes maximum, environ 42 caractères par ligne, marge de 120 px.
- Source : le texte de `voix-off.md` découpé en phrases, minutage tiré des durées des pistes (ou de l'horodatage des mots fourni par ElevenLabs si l'option est disponible sur l'offre du formateur).
- Format intermédiaire : `subtitles.json` (texte, début et fin en images). Composant `Subtitles` qui le lit. Export additionnel en `.srt` pour les plateformes.
- Les sous-titres sont **incrustés** dans la version « réseaux » et **désactivables** (fichier `.srt` à part) dans la version « organisme ».

## 4. Deux sorties
| Sortie | Contenu | Usage |
|---|---|---|
| `presentation-organisme.mp4` | H.264, voix + musique, sous-titres incrustés optionnels, `.srt` séparé | Joint au PDF de programme |
| `presentation-reseaux-sans-son.mp4` | Sans audio, **sous-titres incrustés obligatoires**, textes à l'écran lisibles seuls | Réseaux sociaux (lecture muette) |

Option à valider : un format vertical (1080×1920) pour les réseaux. **Non prévu** en v1 : à demander au formateur.
Rendu : `npx remotion render Presentation out/presentation-organisme.mp4` ; paramètre `--props` pour activer ou non le son et les sous-titres. Contrôle : durée ≤ 180 s, poids raisonnable pour l'envoi par mail (à viser par réglage du CRF).

## 5. Accès et éléments à demander au formateur
1. **Compte ElevenLabs** : abonnement et clé d'API (à stocker dans un `.env` hors dépôt, jamais commitée), nombre de caractères nécessaires (texte de 277 mots, quelques milliers de caractères par essai) ; **choix de la voix**. Clonage de la voix du formateur : uniquement si le formateur le souhaite explicitement.
2. **Licence Remotion** : vérifier que l'usage (indépendant, usage commercial) entre dans les conditions de licence actuelles de Remotion ; à confirmer sur leur site avant le rendu final.
3. **Logo « Building things. »** en SVG, si un fichier existe en plus du composant du site.
4. **Contact** : `[contact à compléter]` (adresse mail, téléphone, site) et **nom de l'organisme** s'il peut figurer.
5. **Musique** : validation du morceau retenu et de sa licence ; compte éventuel sur la bibliothèque musicale.
6. **Planches DA** `da-light.png` et `da-dark.png` (absentes du dépôt).
7. **Validation** du scénario (points ouverts en bas de `scenario.md`), puis du minutage et de la voix.
8. Une machine capable de rendre (Node 20 ou plus, ffmpeg installé par Remotion ; aucun accès supplémentaire).

## 6. Découpage en tâches (ordre, estimations indicatives à valider)
| # | Tâche | Dépend de | Estimation |
|---|---|---|---|
| 1 | Valider scénario, voix off, ton, durée (le formateur) | — | 1 échange |
| 2 | Initialiser le projet Remotion, `theme.ts`, polices, composants de base | 1 | 0,5 j |
| 3 | Fixer les décisions des assets (musique, voix, image ratée) | 1 | 0,5 j |
| 4 | Générer les voix off par scène, vérifier la durée | accès ElevenLabs, 1 | 0,5 j |
| 5 | Scènes 1 et 2 | 2 | 1 j |
| 6 | Scènes 3 et 4 | 2 | 1 j |
| 7 | Scène 5 (la plus riche) | 2 | 1 j |
| 8 | Scènes 6 et 7 | 2 | 1 j |
| 9 | Scène 8, logotype animé, contact | 2, contact fourni | 0,5 j |
| 10 | Sous-titres (`subtitles.json`, composant, `.srt`) | 4 | 0,5 j |
| 11 | Musique, effets, mixage | 3, 4 | 0,5 j |
| 12 | Montage final, recalage, transitions | 5 à 11 | 0,5 j |
| 13 | Rendus : version organisme, version réseaux sans son ; relecture en mode dark | 12 | 0,5 j |
| 14 | Relecture finale par le formateur, corrections, livraison | 13 | 1 échange + 0,5 j |

Total indicatif : environ 8 jours de travail, hors aller-retour de validation. Ces estimations sont des ordres de grandeur, à confirmer.

## 7. Contrôles avant livraison
- Durée totale ≤ 180 s.
- Voix off ≤ 380 mots (actuellement 277).
- Contraste : aucun texte orange ou cyan sur fond clair (la vidéo est entièrement dark) ; cobalt jamais en texte courant sur nuit.
- Aucun chiffre, prix, client ou référence inventé ; aucune vraie donnée d'habitant ; cas fictifs étiquetés.
- Cohérence avec `programme-valide.md` : 7 h, présentiel ou visio, 3 niveaux, matin (comprendre) puis après-midi (cas en direct), principe « on ne met pas l'IA dans les mains ».
