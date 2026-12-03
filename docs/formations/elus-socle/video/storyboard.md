> **Historique (V1, 2 min 48)** : ce storyboard décrit la version détaillée, remplacée le 03/12/2026 par le teaser de 32 s (voir `scenario.md`).

# Storyboard — teaser « Bienvenue dans la formation »

## V1 (03/12/2026) : plans réellement utilisés
Pas de vidéo générée par IA. Les clés **A1, B1, C2…** sont des vidéos Pexels (`credits.md`, `video/stock.json`) ; **M-xxx** sont des maquettes motion (`video/src/Mocks.tsx`). Les plans changent de l'un à l'autre pendant la scène.

| Scène | Plans (dans l'ordre) |
|---|---|
| 1 Bienvenue | F3 (salle de formation, plein cadre assombri) |
| 2 La règle | C2 (volontaire au micro) → A1 (formateur et participants) → M-pres (trois rôles, vote) |
| 3 Le matin | B2 (formateur et élèves seniors) → M-nextword (mot suivant) → M-quiz (quiz sur téléphone) |
| 4 Voir et douter | B1 (orateur au pupitre) → M-error (erreur de l'IA entourée) |
| 5 Le conseil | C3 (micros de table) → M-resume (résumé, décisions, tâches) → D2 (véhicule) → M-docs (cahier des charges, comparatif) |
| 6 Le tour | E1 (appel suspect) → M-voice (voix clonée) |
| 7 Retenir | F1 (couloir, discussion) → M-niveaux (N1 N2 N3) |
| 8 On commence ? | Logotype, contact |

Les sections ci-dessous (plans IA-xx, captures C-xx) sont la **cible pour une V2** : captures réelles de la plateforme à la place des maquettes.


Chaque plan a un identifiant. **IA-xx** = image ou clip généré par IA (prompts dans `prompts-ia.md`). **C-xx** = capture de la plateforme. **M** = motion design Remotion (rien à fournir). Les fichiers livrés sont déposés dans `video/public/ia/` et `video/public/captures/`, puis déclarés dans `video/src/media.ts`.

Format de tous les médias : 16:9, 1920×1080 minimum. Les clips IA durent 5 à 8 s (la composition les coupe ou les ralentit). Pas de son utile dans les clips (la voix off et la musique sont ajoutées par ailleurs).

## Plans, scène par scène

| Scène | Plan | Type | Contenu | Durée à l'écran |
|---|---|---|---|---|
| 1 Bienvenue | S1-a | IA-01 | Salle de formation de mairie, le matin, élus assis en U, écran projeté ; travelling avant lent | 24 s (fond assombri, titre par-dessus) |
| 1 | S1-b | M | Titre qui s'écrit, 4 capsules | 24 s |
| 2 La règle | S2-a | IA-02 | Un élu volontaire, debout, dicte à voix haute vers un écran ; plan de trois quarts arrière | 8 s |
| 2 | S2-b | IA-03 | La salle lève des téléphones pour voter, vue par-dessus l'épaule | 8 s |
| 2 | S2-c | C-01 | Mode présentation plein écran, puis zoom sur la vue présentateur | 8 s |
| 2 | S2-d | M | Schéma 3 nœuds formateur → volontaire → salle, point orange sur « La salle vote » | 25 s |
| 3 Matin | S3-a | C-02 | Schéma « mot suivant » : zoom sur les mots candidats et leurs barres | 12 s |
| 3 | S3-b | C-03 | Quiz sur téléphone : question, réponses qui arrivent, résultats projetés | 12 s |
| 3 | S3-c | M | Cartes Chatbot → IA générative → Agent | 25 s |
| 4 Voir et douter | S4-a | C-04 | Séquence « Où elle se trompe » : zoom sur une erreur | 10 s |
| 4 | S4-b | IA-07 | Image volontairement ratée (détail faux), cercles cyan pointillés | 10 s |
| 4 | S4-c | M | Cinq icônes : texte, image, voix, musique, vidéo | 21 s |
| 5 Conseil | S5-a | IA-04 | Conseil municipal en séance, micros de table, plan large puis lent rapprochement | 8 s |
| 5 | S5-b | C-05 | Résultat : résumé, décisions, tâches triées par priorité | 9 s |
| 5 | S5-c | IA-05 | Minibus communal garé devant une petite mairie | 8 s |
| 5 | S5-d | M | Onde → 3 cartes ; 2 documents (cahier des charges, comparatif) | 25 s |
| 6 Tour | S6-a | M | Mosaïque rapide : discours, 5 métiers, affiche, musique, vidéo | 12 s |
| 6 | S6-b | IA-06 | Une élue au bureau reçoit un appel, gros plan sur le téléphone, expression inquiète | 8 s |
| 6 | S6-c | M | Onde qui se dédouble ; 3 étoiles « règles d'or » | 10 s |
| 7 Retenir | S7-a | IA-08 | Sortie de salle en fin de journée, élus qui discutent, lumière chaude | 7 s |
| 7 | S7-b | C-06 | Parcours N1 · N2 · N3 du hub | 6 s |
| 7 | S7-c | M | Calendrier avec « lundi » orange ; escalier à 3 marches | 18 s |
| 8 CTA | S8 | M | Logotype, devise, contact, mention « images générées par IA » | 9 s |

## Liste des captures de la plateforme (C-xx)

Principes : navigateur en **plein écran 1920×1080, thème sombre**, zoom du navigateur à 100 %, sans barre d'adresse ni onglets visibles, **aucune donnée réelle** (fausses données, commune fictive « Valmont-sur-Aure »). Deux formats : **PNG** pour les images fixes (un zoom est fait ensuite dans Remotion), **MP4 ou WebM de 8 à 15 s** pour les moments animés (apparition étape par étape, quiz qui se remplit). Nommer `C-02.png`, `C-02.mp4`, etc.

| ID | Moment | Où le capturer | Format | Disponibilité |
|---|---|---|---|---|
| C-01 | Mode présentation, puis vue présentateur (notes, slide suivante, chrono) | `/formations/ia-generative/session` | vidéo | Possible maintenant (pilote) |
| C-02 | Schéma « mot suivant » (composant `NextWord`) : révélation pas à pas | Cours `ia-generative` en mode présentation | vidéo | Possible maintenant |
| C-03 | Quiz : question projetée + écran de téléphone avec les réponses qui arrivent + résultats | `/jouer` ou composant `Quiz` en session ; téléphone via les outils de développement du navigateur | vidéo | Possible maintenant (vote téléphone en v1.1 : à vérifier) |
| C-04 | « Où elle se trompe » : slide avec un raté d'IA | Contenu collectivités à créer, ou slide équivalente du pilote | image + vidéo | À faire avec le contenu `elus-socle` |
| C-05 | Résumé, décisions, tâches du conseil (cas fictif) | Contenu `elus-socle` (cas 1 : conseil et véhicule) | image | À faire (hub V3 / contenu cas) |
| C-06 | Parcours à trois niveaux du hub collectivités | Hub V3 (en cours dans une autre session) | image | À faire après le hub V3 |

En attendant C-04 à C-06, la vidéo affiche des cartes d'attente étiquetées. Si les captures tardent, option : maquettes dessinées en motion (même rendu, aucune dépendance).

## Mention « images générées par IA »
Scène 8, en petit : « Personnes et images générées par IA, cas fictifs. » Recommandé : cohérent avec le contenu de la formation (« Humain ou IA ? ») et protège le formateur.

## Règles de réalisme pour les plans IA
- Les personnes sont **fictives**, d'âges et de profils variés, **jamais** un élu ou un lieu identifiable (mairie réelle, blason, écharpe tricolore officielle, texte lisible).
- Aucun texte lisible dans l'image (les générateurs écrivent mal) : écrans de dos, floutés, ou affiches illisibles.
- Même univers visuel pour les 8 plans : lumière naturelle, tons neutres, palette froide légèrement bleutée pour s'accorder à la DA, grain léger, photographie documentaire (voir `prompts-ia.md`).
