> **Non utilisé en V1 (03/12/2026)** : le formateur a décidé de ne pas générer de vidéo par IA. Ce fichier est conservé au cas où des images générées seraient ajoutées plus tard.

# Prompts de génération d'images et de clips (à confier à un autre LLM / générateur)

Je n'ai pas d'outil de génération d'images : ces prompts sont prêts à copier dans le générateur de votre choix. Objectif : **photographie documentaire très réaliste**, personnages **fictifs**, aucune consommation de génération vidéo avant validation des images fixes.

## Méthode économique (à suivre dans l'ordre)
1. **Image fixe d'abord** (peu coûteux) pour chacun des 8 plans, 3 à 4 variantes, choix du meilleur.
2. **Validation** de la série par le formateur (cohérence, réalisme, aucun texte lisible, aucun visage connu).
3. **Animation image → vidéo** seulement pour les plans validés, 5 à 8 s, mouvement de caméra **très lent** (c'est ce qui paraît le plus réaliste et coûte le moins en retouches).
4. Un seul outil pour toute la série (cohérence) ; garder l'identifiant de style et la graine (« seed ») si l'outil la propose.
5. En secours, un plan peut rester une **image fixe animée par Remotion** (zoom lent, léger parallaxe) : le clip vidéo n'est jamais obligatoire.

## Bloc de style commun (à ajouter à tous les prompts)
> Documentary photography, shot on a full-frame mirrorless camera, 35mm lens, natural window light, soft daylight, realistic skin texture and imperfections, subtle film grain, neutral muted colors with a slightly cool blue cast, shallow depth of field, candid unposed moment, French municipal setting, 16:9, 1920x1080, photorealistic.

## Négatifs communs (si l'outil accepte un « negative prompt »)
> text, readable letters, logos, watermark, coat of arms, French flag, tricolor sash, recognizable celebrity or politician, cartoon, illustration, 3d render, plastic skin, extra fingers, deformed hands, distorted faces, oversaturated, HDR, stock-photo smile, studio lighting.

(Pour les outils sans négatif : ajouter « no readable text, no logos, no flags » à la fin du prompt.)

## Personnages fictifs (pour la cohérence entre plans)
Décrire les mêmes personnes dans les prompts qui les concernent. Aucune ressemblance avec une personne réelle.
- **Michèle**, 62 ans, maire d'une petite commune : cheveux gris courts, lunettes à fine monture, gilet bleu marine.
- **Bernard**, 67 ans, adjoint : barbe poivre et sel, veste en tweed gris, mains posées sur la table.
- **Hélène**, 48 ans, conseillère : cheveux châtains mi-longs, chemisier clair, carnet à la main.
- **Karim**, 34 ans, conseiller : barbe courte, pull gris, téléphone à la main.
- Foule : élus de 35 à 75 ans, hommes et femmes, tenues civiles (pas d'uniforme, pas de signe officiel).

---

## IA-01 — La salle de formation, le matin (scène 1)
**Image** : `Wide shot of a bright municipal training room in a small French town, about twenty people (ages 35 to 75, mixed genders, casual business clothes) seated at tables arranged in a U shape, facing a large projection screen showing an abstract blue gradient with no readable text, a trainer's silhouette standing near the screen, morning light through tall windows, coffee cups and notebooks on tables, welcoming atmosphere.` + bloc de style.
**Mouvement** : `Very slow dolly-in toward the screen, subtle handheld breathing, people shifting slightly and turning pages, no sudden movement.` Durée 8 s.

## IA-02 — Le volontaire dicte (scène 2)
**Image** : `Over-the-shoulder shot of an elected official, a 62-year-old woman with short gray hair and thin glasses (Michèle), standing in a training room, speaking confidently into a handheld microphone toward a large projected screen in front of her, screen blurred and without readable text, other participants blurred in the background listening, attentive and amused expressions.` + bloc de style.
**Mouvement** : `Slow push-in from behind her right shoulder, she gestures slightly with her free hand while speaking.` 6 à 8 s.

## IA-03 — La salle vote (scène 2)
**Image** : `Rear view from the back of a training room: several seated participants raising smartphones in the air to vote, screens facing away from camera, a projected screen at the front showing an abstract bar chart without any text, warm laughter on a few faces visible in profile.` + bloc de style.
**Mouvement** : `Slow lateral tracking shot left to right, a few phones lowered and others raised, natural movement.` 6 à 8 s.

## IA-04 — Le conseil en séance (scène 5)
**Image** : `Wide shot of a small-town municipal council meeting in a traditional French council chamber with wooden tables arranged in a horseshoe, desk microphones in front of each seat, eight elected officials of varied ages (including Michèle at the center, Bernard, Hélène, Karim) engaged in discussion, a smartphone resting on the central table recording audio, papers and water glasses, a tall window with daylight, no flags, no coat of arms, no readable text.` + bloc de style.
**Mouvement** : `Slow dolly-in toward the center table, a participant speaks and gestures, others nod, subtle ambient motion.` 8 s.

## IA-05 — Le minibus (scène 5)
**Image** : `A small white municipal minibus parked in front of a modest stone town hall building in a French village, mid-morning light, a few trees, a few people chatting nearby out of focus, no readable text or license plate, no logos.` + bloc de style.
**Mouvement** : `Slow parallax push-in, leaves moving slightly in the wind, a person walking by in the background.` 6 s. (Image fixe animée par Remotion si le clip n'est pas convaincant.)

## IA-06 — L'appel suspect, voix clonée (scène 6)
**Image** : `Close-up of a 48-year-old woman (Hélène) at her office desk holding a smartphone to her ear, a worried and uncertain expression, soft cool light from a window, blurred office background with paperwork, the phone screen not visible, tense but realistic, not melodramatic.` + bloc de style.
**Mouvement** : `Very slow push-in on her face, she frowns and glances away, a slight hesitation, no dramatic movement.` 6 à 8 s.

## IA-07 — L'image volontairement ratée (scène 4)
**Image** : `Realistic photograph of a mayor handing a bouquet to a child at a village fête, shot looking like an AI-generated image with subtle flaws: one hand with six fingers, illegible signage in the background, slightly inconsistent shadows.` Les défauts sont **voulus et lisibles**, pour illustrer « on montre les ratés ». Vérifier qu'ils sont visibles à l'œil à 1920×1080 ; sinon régénérer. Image fixe uniquement. Si le générateur refuse le défaut voulu, le dessiner en SVG dans Remotion.

## IA-08 — Fin de journée (scène 7)
**Image** : `Four or five elected officials of varied ages standing and chatting in a municipal building lobby after a training day, relaxed smiles, jackets over arms, a few holding notebooks, warm late-afternoon sunlight from large windows, sense of satisfaction and ease, backs and profiles mostly, faces natural and not posed.` + bloc de style.
**Mouvement** : `Slow lateral drift, people talking and walking toward the door, light flare from windows, calm pace.` 6 à 8 s.

---

## Contrôle qualité avant import
- [ ] Aucun texte lisible, aucun logo, aucun drapeau ou blason.
- [ ] Visages naturels, mains correctes (sauf IA-07), pas de ressemblance avec une personne réelle.
- [ ] Même grain, même lumière froide, même cadrage « documentaire » sur les 8 plans.
- [ ] 1920×1080 ou plus, 16:9, clips 5 à 8 s, sans audio utile.
- [ ] Nommage `IA-01.mp4` (ou `.png`) dans `video/public/ia/`, puis ajout dans `video/src/media.ts`.
- [ ] Vérifier les conditions d'usage commercial et de crédit de l'outil de génération utilisé.
