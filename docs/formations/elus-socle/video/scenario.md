# Scénario — teaser « Bienvenue dans la formation »

**Version 2 (02/12/2026), mise à jour V1 (03/12/2026)** : décision du formateur, **pas de vidéo générée par IA**. Les plans IA-01 à IA-08 sont remplacés par des **vidéos libres de droits (Pexels)** et des **maquettes en motion design** à la place des captures. **`storyboard.md` fait foi pour les plans** ; les mentions « IA-xx » et « C-xx » plus bas sont historiques. Changement de cap demandé par le formateur : un **teaser en POV**, qui parle au participant (« vous ») et fait vivre la journée. Contenu : `../programme-valide.md`. DA : `docs/DA.md`, `styles/tokens.css`. Détail image par image : `storyboard.md`. Prompts d'images IA : `prompts-ia.md`.

## Pitch en 3 phrases
Vous entrez dans une salle de formation : l'IA, on vous en parle partout mais personne ne vous a dit par où commencer. Ici vous ne tapez rien : le formateur tient la machine, un volontaire dicte, la salle vote, et vous voyez en direct ce que l'IA sait faire, où elle se trompe, comment l'utiliser pour votre mairie. Vous repartez avec une habitude simple à refaire dès lundi.

## Public
1. **Les participants** (élus, souvent seniors, débutants) : ils doivent se projeter dans la salle et se sentir à l'aise.
2. **Les responsables d'organismes de formation** : ils doivent comprendre le parcours, la méthode et le sérieux de l'animation. La vidéo accompagne le PDF de programme.

## Objectif
Donner envie de suivre (et de proposer) la formation en faisant **vivre** la journée : méthode, matin (théorie, quiz), après-midi (cas en direct), niveaux, formats. Durée cible **2 min 48**, plafond 3 min.

## Ton
Rassurant, concret, un peu ludique, sans jargon (« consigne » plutôt que « prompt »). Adresse « vous ». Aucun chiffre, prix, client ou référence inventé. Cas fictifs uniquement.

## Trois sources d'image (V1)
| Source | Rôle |
|---|---|
| **Motion design** (Remotion) | Fil conducteur : titres, capsules, maquettes d'écran animées (rôles, schéma « mot suivant », quiz, erreur de l'IA, résumé du conseil, documents, voix clonée, niveaux) |
| **Vidéos libres de droits** (Pexels) | L'ambiance humaine : salle de formation, volontaire au micro, conseil, appel suspect, sortie de salle (voir `credits.md`) |
| **Captures de la plateforme** | Plus tard : remplacent les maquettes quand le contenu collectivités et le hub V3 existent |

Les personnes des vidéos libres **ne sont pas des élus** ; la vidéo le dit en fin (« Images d'illustration, cas fictifs »).

## Découpage (durées issues de la voix off provisoire)
| # | Scène | Durée | Cumul |
|---|---|---|---|
| 1 | Bienvenue | 24 s | 0:24 |
| 2 | La règle : vous ne tapez rien | 25 s | 0:49 |
| 3 | Le matin : comprendre | 25 s | 1:13 |
| 4 | Le matin : voir et douter | 21 s | 1:34 |
| 5 | L'après-midi : le conseil | 25 s | 1:59 |
| 6 | L'après-midi : le tour | 22 s | 2:21 |
| 7 | Ce que vous retenez | 18 s | 2:39 |
| 8 | On commence ? | 9 s | 2:48 |

Les durées sont recalculées sur la voix à chaque génération (`npm run voices`).

---

### 1 — Bienvenue (0:00 – 0:24)
- **On voit** : plan IA-01 (la salle de formation le matin, caméra qui avance lentement vers l'écran projeté) en fond assombri ; au-dessus, motion : le titre « L'IA pour les collectivités. » s'écrit, puis quatre capsules (« Dans les journaux », « Au conseil », « À la maison », « Par où commencer ? »).
- **Voix** : voir `voix-off.md` §1. **À l'écran** : « BIENVENUE » · « L'IA pour les collectivités. »
- **Son** : nappe douce, légèrement tendue, qui s'ouvre sur « Bonne nouvelle ».
- **Transition** : balayage de lumière cobalt vers la droite (0,5 s).

### 2 — La règle (0:24 – 0:49)
- **On voit** : IA-02 (un élu volontaire dicte à voix haute, de dos ou de trois quarts, écran flou derrière) puis IA-03 (la salle lève des téléphones pour voter) ; capture C-01 (mode présentation, vue présentateur) ; motion : trois nœuds reliés par une courbe fine, « formateur → volontaire → salle », point orange sur « La salle vote ».
- **À l'écran** : « LA RÈGLE · Vous ne tapez rien. » ; capsules ; « 7 heures · salle ou visio ».
- **Son** : la musique prend de l'énergie ; « clic » à chaque nœud ; bip doux de vote.
- **Transition** : zoom 0,6 s dans la capture projetée.

### 3 — Le matin : comprendre (0:49 – 1:13)
- **On voit** : C-02 (schéma « mot suivant » en mode présentation, zoom sur la barre de probabilités), C-03 (quiz sur téléphone et résultats qui se remplissent) ; motion : Chatbot → IA générative → Agent en trois cartes.
- **À l'écran** : « LE MATIN · COMPRENDRE » ; « Chatbot », « IA générative », « Agent », « Quiz sur téléphone ».
- **Son** : musique stable ; « ding » à la réponse du quiz.
- **Transition** : fondu enchaîné, le soleil (cercle cyan) devient lune.

### 4 — Voir et douter (1:13 – 1:34)
- **On voit** : C-04 (séquence « où elle se trompe », zoom sur un raté) ; IA-07 (image volontairement ratée) avec cercles cyan pointillés sur les défauts ; motion : Texte, Image, Voix, Musique, Vidéo qui s'allument.
- **À l'écran** : « On montre aussi les ratés. » ; point orange sur « Où elle se trompe ».
- **Son** : une note par modalité ; « bloc » discret sur le défaut ; la musique baisse.
- **Transition** : balayage « MATIN » vers « APRÈS-MIDI ».

### 5 — Le conseil (1:34 – 1:59)
- **On voit** : IA-04 (conseil municipal en séance, micros de table), onde sonore qui devient trois cartes (résumé, décisions, tâches) ; capture C-05 (le résultat dans la plateforme) ; IA-05 (minibus devant la mairie) puis deux documents : cahier des charges, comparatif.
- **À l'écran** : « L'APRÈS-MIDI · CAS EN DIRECT » ; « Cas fictif » en petit.
- **Son** : musique entraînante ; murmure de salle sous la voix ; « pop » à chaque carte.
- **Transition** : documents qui glissent hors champ, coupe nette.

### 6 — Le tour (1:59 – 2:21)
- **On voit** : mosaïque rapide de cartes (discours, cinq métiers, affiche, musique, vidéo) puis IA-06 (une élue reçoit un appel inquiétant, gros plan téléphone) et une onde qui se dédouble (voix clonée) ; trois étoiles pour les règles d'or.
- **À l'écran** : « Du discours aux arnaques. » ; « 3 règles d'or ».
- **Son** : tempo qui accélère puis retombe sur un son grave bref à « arnaques » ; reprise douce.
- **Transition** : fusion des cartes en un arc qui monte.

### 7 — Ce que vous retenez (2:21 – 2:39)
- **On voit** : IA-08 (sortie de salle en fin de journée, lumière chaude), calendrier avec « lundi » entouré d'orange ; capture C-06 (parcours N1 · N2 · N3 du hub) ; motion : escalier à trois marches.
- **À l'écran** : « Une habitude, dès lundi. » ; N1 · N2 · N3 avec leurs noms.
- **Son** : montée chaleureuse, accord majeur.
- **Transition** : l'arc remplit l'écran puis se fond dans la nuit.

### 8 — On commence ? (2:39 – 2:48)
- **On voit** : fond nuit, halo ; logotype « Building things. » (point orange), « J'explore. J'imagine. Je construis. », capsule `[contact à compléter]` ; en petit : « Images d'illustration (Pexels), cas fictifs. »
- **Son** : accord final tenu, fondu 1,5 s. **Transition** : fondu au noir.

## Version sans son (réseaux)
Mêmes images, sous-titres incrustés (déjà dans la composition), sans audio : `npm run render:silent`.

## Points à valider
1. Le ton « vous / POV » et le texte de `voix-off.md`.
2. La mention de fin « Images d'illustration, cas fictifs » en scène 8 : OK ?
3. Niveaux N2 et N3 cités sans durée ni prix : OK ?
3 bis. Vidéos d'illustration libres (Pexels) : les plans te conviennent-ils ? Voir `credits.md`.
4. Les captures C-05 et C-06 dépendent du hub V3 (en cours) : en attendant, captures du pilote `ia-generative` ou maquettes.
5. `[contact à compléter]` et nom de l'organisme.
