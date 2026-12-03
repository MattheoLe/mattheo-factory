# Analyse pédagogique — « Comprendre l'IA générative sans jargon » (`ia-generative`)

**Date** : novembre 2026 · **Statut** : analyse critique, à discuter avec le formateur. Ce document ne modifie rien : c'est une proposition.
**Périmètre lu** : `index.mdx`, les 16 modules `modules/01…16-*.mdx` (slides et notes), `storyboard.md`, `CONTENT_MODEL.md`, `CATALOGUE.md`.
**Point de départ** : le retour du formateur. La formation manque de pratique, ou au moins de cas d'usage concrets du quotidien. Les cinq objectifs sont : embarquer, donner des perspectives, faire comprendre comment ça marche, sensibiliser aux arnaques, et ouvrir avec des clés d'usage et de la curiosité.

---

## Sommaire

1. Diagnostic
2. Ce que dit la recherche (sources citées)
3. Introduire de la pratique sûre
4. Nouvelle architecture par format
5. Recommandations priorisées (P0 / P1 / P2)
6. Incohérences relevées entre les documents
7. Annexes : banque de cas d'usage du quotidien, cartes-scénarios

---

## 1. Diagnostic

### 1.1 Méthode d'estimation

Pour chaque module, j'ai classé le temps prévu (frontmatter `duration` / `durations`) en trois catégories :

- **Exposé** : le formateur parle et montre, la salle écoute. Les démos jouées par le formateur comptent ici quand la salle ne décide de rien.
- **Interaction** : la salle répond, vote, réagit ou débat. Je distingue l'interaction **réactive** (lever la main, choisir A ou B) de l'interaction **générative** (formuler, proposer, produire), parce qu'elles n'ont pas le même effet sur la mémoire (voir §2, effet de génération).
- **Pratique** : les participants **font eux-mêmes la tâche visée**, c'est-à-dire formuler une demande à une IA, juger une réponse ou repérer une arnaque, avec un retour sur ce qu'ils ont produit.

### 1.2 Ratios par format (estimations)

| Format | Durée prévue (somme des modules) | Exposé | Interaction (dont générative) | Pratique |
|---|---|---|---|---|
| **1h** (01, 03, 06, 07, 10, 11, 12, 16) | **53 min** | ~25 min (47 %) | ~28 min (53 %), dont ~6 générative | **0 min** |
| **2h** (tous sauf 08) | **114 min** | ~56 min (49 %) | ~57 min (50 %), dont ~12 générative | **~1 min** (la salle propose un sujet pour la démo image) |
| **Demi-journée** (tous) | **189 min** (pas de pause prévue) | ~85 min (45 %) | ~90 min (48 %), dont ~20 générative | **~10 min** (atelier deepfake : la salle choisit la phrase et vote) |

Détail pour le 2h (minutes : exposé / interaction / pratique) : 01 2/6/0 · 02 5/3/0 · 03 9/5/0 · 04 8/3/1 · 05 6/2/0 · 06 4/11/0 · 07 8/4/0 · 09 4/6/0 · 10 5/1/0 · 11 1/2/0 · 12 0/4/0 · 13 2/0/0 · 14 0/8/0 · 15 0/2/0 · 16 2/0/0.

**Lecture franche.** Sur le papier, le ratio exposé / interaction est bon (environ 50/50), mieux que la plupart des conférences IA grand public. Mais :

1. **La pratique est à zéro.** Pas un seul participant n'écrit une demande à une IA, ni ne lit une réponse qu'il a obtenue lui-même, ni ne décide seul de ce qu'il confie ou non. Tous les gestes d'usage sont **montrés**, aucun n'est **fait**. Or la promesse de la fiche est de savoir s'en servir (« comment s'en servir sans en dépendre »).
2. **L'interaction est surtout réactive.** Votes à main levée, sondages A/B/C, « qui est d'accord ? ». C'est bon pour l'énergie et pour l'effet miroir, faible pour la mémorisation. Les moments génératifs sont rares : nuage de mots, « quel mot vient ensuite ? », « qu'est-ce qui vous a mis sur la piste ? », formulation des réflexes dans le débrief du 08.
3. **Les durées sont optimistes.** Le 2h compte environ **88 slides en 114 minutes**, soit environ 1 min 20 par slide, avec 3 démos en direct, 3 débats et 2 jeux. Le module 04 (12 min) contient 3 démos de 3 min plus 4 slides de contenu. Le module 02 (8 min) contient 9 slides et un sondage. Le module 06 (15 min) contient 12 min de jeu plus 3 slides de limites, la slide virale et le débrief. **Prévoir 15 à 25 minutes de débordement**, qui seront prises sur la fin (mise en action, quiz, avis), c'est-à-dire sur le transfert.

### 1.3 Le constat qui pèse le plus : le format 1h n'a aucun cas d'usage

Le 1h garde 01, 03, 06, 07, 10, 11, 12 et 16. Il **retire 04 (« Ce qu'elle fait bien », toutes les démos), 13 (mise en action), 14 (quiz) et 15 (avis)**.

Concrètement, une personne qui assiste au 1h :

- apprend comment ça marche (bien) ;
- apprend où elle se trompe et comment on se fait arnaquer (bien, mais anxiogène sans contrepartie) ;
- reçoit 5 règles en 6 minutes et un exemple de demande précise sur une slide ;
- **ne voit jamais l'IA rendre un service concret**, et repart sans défi.

Le message clé est « formidable quand on s'en sert bien, néfaste quand on s'en sert mal ». Le 1h ne montre que la seconde moitié. C'est exactement le manque que pointe le formateur. Incohérence en plus : les notes de l'ouverture (16) disent « Rappeler le défi de la semaine », alors que le défi (13) n'est pas dans le 1h.

### 1.4 Charge cognitive

- **Module 02 (taxonomie)** : 5 familles (IA, ML, deep learning, générative, agentique), un pipeline agentique, une frise et un chiffre. Pour un public découverte, c'est beaucoup de vocabulaire à **faible valeur d'usage** : à J+7, la distinction entre machine learning et deep learning sera oubliée et ne sert à aucune décision. Les trois distinctions utiles sont **reconnaître / créer / agir**.
- **Chiffres** : en 2h, j'en compte une douzaine (100 M d'utilisateurs en 2 mois, +29 %, −44 %, 200 M de protéines, 1,5 %, ×2, 945 TWh, 0,24 Wh, 0,26 mL, 1,14 g, 45 mL, 20 000 t, 48 %, 39 %, 92 M, 170 M, 25 M$…). Chaque chiffre est sourcé et nuancé, c'est un vrai point fort éthique. Mais la mémoire de travail ne retient pas une telle série. À J+7, on retient au mieux **un chiffre par grande idée**. Le reste dilue le message.
- **Embeddings 3D (03)** : c'est le moment « waouh », et il est **dans le sujet** (ce n'est pas un détail séduisant hors propos). Le risque est que la salle retienne le spectacle et l'anecdote « roi − homme + femme = reine » plutôt que la conséquence pour l'usage. Il manque une phrase de transfert : « c'est pour ça qu'elle répond bien quand vous lui donnez du contexte : vous l'emmenez dans le bon quartier de la carte ».
- **Listes à 5 éléments** : les 5 règles d'or (10), les 5 étapes de l'agent (02) et les 5 étapes du deepfake (08) sont livrées par révélation successive sans rappel actif. Au-delà de 3 ou 4 éléments non pratiqués, l'oubli est quasi certain.

### 1.5 Séquencement

L'ordre actuel du 2h :

> accroche → fondements → mécanisme → ce qu'elle fait bien (démos) → ce qu'elle rend possible → **où elle se trompe → coûts et arnaques → emploi** → bien l'utiliser (6 min) → récap…

Trois problèmes :

1. **Le bloc négatif est long et tardif.** 06 + 07 + 09 représentent environ 37 minutes de limites, coûts, escroqueries et menaces sur l'emploi, enchaînés, juste avant les 6 minutes de « bien l'utiliser ». La dernière émotion forte avant le récap est l'inquiétude. C'est cohérent avec « lucide, pas anxiogène » sur chaque slide, mais pas dans le **rythme global**. L'objectif « inviter à la curiosité » se trouve affaibli.
2. **L'exemple travaillé est séparé de sa règle.** Les démos du 04 sont un parfait exemple travaillé (« explique comme à un enfant de 10 ans, puis comme à un économiste »). Mais la recette (« qui je suis, ce que je veux, pour qui, dans quel format, avec quel ton ») n'arrive qu'au module 10, environ 50 minutes plus tard, sans nouvelle démonstration. Le lien entre les deux est perdu.
3. **La découverte des erreurs se fait sur le matériel du formateur.** « Où elle se trompe » montre des cas (Mata contre Avianca) et des poèmes. C'est beaucoup plus marquant quand **la salle découvre l'erreur dans une réponse qu'elle a elle-même obtenue**. C'est d'ailleurs l'idée du défi de la semaine (« un sujet que vous connaissez très bien »), mais repoussée après la séance.

### 1.6 Ce qui sera retenu à J+7 (pronostic)

**Probablement retenu** (épisodique, émotionnel, vécu) :

- « Elle prédit le mot suivant », « l'autocomplétion en beaucoup plus puissant » ;
- le jeu « Humain ou IA ? », surtout s'ils se sont trompés ;
- l'anecdote du captcha (« j'ai entraîné une IA sans le savoir ») ;
- la voix clonée, le « mot de passe familial », le réflexe « raccrocher et rappeler » ;
- le pape en doudoune ;
- éventuellement « roi − homme + femme = reine ».

**Probablement oublié** : les familles ML / deep learning, la frise, presque tous les chiffres (énergie, WEF, MASAI), les cartes AlphaFold / halicine / GraphCast, la majorité des 5 règles, la loi SREN (montants), la recette du prompt (vue une fois, jamais appliquée).

**Compétence acquise** : comprendre (oui), se méfier (oui), **faire (non)**. Un participant qui n'a jamais ouvert d'assistant repartira sans l'avoir ouvert. Les études sur le transfert montrent que l'intention seule (« je testerai cette semaine ») se traduit rarement en action sans plan précis (voir §2.7).

### 1.7 Points forts (à garder absolument)

- **Accroche et miroir** : nuage de mots et baromètre saisis puis réaffichés. C'est l'étape « Connexions / Conclusions » de Bowman, faite proprement, avec une vraie mesure de l'évolution des représentations.
- **Un modèle mental central et juste** : « elle prédit le probable, pas le vrai ». Tout le reste en découle (fluidité, hallucinations, biais), et c'est exactement le niveau fonctionnel visé.
- **« Le chat dort sur le… »** : la salle prédit avant de voir. C'est un vrai moment d'effet de génération et de prédiction-observation. Il faut en faire davantage.
- **« Humain ou IA ? »** : un exercice de discrimination avec révélation et explication du « pourquoi ». C'est le meilleur moment de pratique déguisée du cours.
- **Les arnaques en ScamCard** : message, signaux d'alerte, puis réflexe. C'est la structure de l'« inoculation » (prebunking), qui a fait ses preuves (§2.8).
- **Le cadre éthique de l'atelier deepfake** (consentement, rien ne sort, suppression), même s'il faut le durcir (§3.6).
- **Les adaptations niveau et public** déjà en place (`<Level>`, `<Audience>`) : le socle technique existe pour décliner la pratique par public.
- **La rigueur sur les chiffres** (source, date, méthode, « un chiffre sans sa méthode ne veut rien dire ») : c'est en soi une leçon d'esprit critique.
- **L'ouverture Kranzberg** : une fin qui ouvre au lieu de fermer.

### 1.8 Points faibles (résumé)

| # | Faiblesse | Gravité |
|---|---|---|
| F1 | Aucune pratique de l'usage, dans aucun format | Critique |
| F2 | Le 1h n'a aucun cas d'usage, aucune démo et aucun défi | Critique |
| F3 | Les clés d'usage sont tardives et minces (6 min, une slide pour la recette) | Forte |
| F4 | Un bloc de risques de 37 min juste avant la fin, qui fait basculer l'émotion vers l'inquiétude | Forte |
| F5 | Durées irréalistes (2h ≈ 88 slides), donc débordement probable sur le transfert | Forte |
| F6 | Mise en action de 2 min, sans plan précis, sans support et sans relance | Forte |
| F7 | Les cas d'usage sont des listes de 4 puces : ils sont **lus**, pas **vécus** | Moyenne |
| F8 | Le quiz final est massé en fin de séance, avec des distracteurs trop faciles (« un virus », « demande à un humain », « envoyez la moitié ») | Moyenne |
| F9 | « Humain ou IA ? » repose sur des poèmes : c'est loin des textes que l'on croise vraiment (SMS, avis clients, mails, posts) | Moyenne |
| F10 | Le seul atelier de 30 min (demi-journée) porte sur la **menace**, pas sur l'usage. Il pose aussi un problème de données biométriques (§3.6) | Moyenne |
| F11 | Surcharge de chiffres et de taxonomie en découverte | Moyenne |
| F12 | Pas de pause prévue en demi-journée (189 min d'affilée) | Moyenne |

---

## 2. Ce que dit la recherche

### 2.1 Pratique de récupération (retrieval practice, testing effect)

Se rappeler activement une information la consolide davantage que la relire. Roediger et Karpicke (2006, *Psychological Science*) ont popularisé l'effet. Les méta-analyses trouvent un effet moyen à fort : Rowland (2014) g ≈ 0,50 et Adesope et al. (2017, *Review of Educational Research*) g ≈ 0,70. L'avantage **augmente quand le délai de rappel dépasse un jour** (g ≈ 0,69 chez Rowland) : c'est exactement ce qui compte pour J+7. L'effet existe avec ou sans correction, mais la correction le renforce et évite d'ancrer une erreur.

**Implication** : le quiz final est une bonne idée, mais il doit être **réparti** (une question de rappel en ouverture de chaque grande séquence) et **différé** (un rappel à J+2 ou J+7). Les questions doivent être des **mises en situation**, pas de la reconnaissance de définitions.

### 2.2 Espacement (spacing effect)

Cepeda et al. (2006, *Psychological Bulletin*, 317 expériences) : répartir les rappels dans le temps améliore nettement la rétention par rapport à un rappel massé. Murre et Dros (2015, *PLOS ONE*) ont répliqué la courbe de l'oubli d'Ebbinghaus : l'essentiel de l'oubli survient dans les premières heures et les premiers jours.

**Implication** : une séance unique, même excellente, ne suffit pas. Le **défi post-séance** est le seul levier d'espacement disponible : il faut le concevoir sérieusement. C'est aussi un argument pour proposer **2 demi-journées espacées** plutôt qu'une journée (§4.4).

### 2.3 Effet de génération

Produire une réponse, même imparfaite, mémorise mieux que la lire (Slamecka et Graf, 1978). La méta-analyse de Bertsch et al. (2007, *Memory & Cognition*) trouve environ 9 points de mieux, soit un peu moins d'un demi écart-type. Des méta-analyses plus récentes, McCurdy et al. (2020, *Psychonomic Bulletin & Review*) et Schindler et Richter (2023, *Educational Psychology Review*), confirment la robustesse de l'effet.

**Implication** : avant chaque révélation, faire **produire** quelque chose par la salle. Par exemple : écrire sa propre demande avant de voir celle du formateur, trouver les signaux d'alerte d'une arnaque avant de les afficher, ou formuler le récap au lieu de le lire. Le cours le fait déjà avec « le chat dort sur le… » : il faut généraliser.

### 2.4 Exemples travaillés puis estompage (worked examples, faded practice)

Pour des novices, étudier un exemple résolu est plus efficace que résoudre seul tout de suite, parce que la charge cognitive est moindre (Sweller ; Renkl et Atkinson, 2003). L'**estompage** retire progressivement les étapes : exemple complet, puis exemple à compléter, puis problème seul. Il déclenche l'auto-explication. Attention à l'**effet de renversement lié à l'expertise** (Kalyuga et al., 2003 ; Kalyuga, 2007) : ce qui aide le novice gêne l'expert, qui progresse mieux avec moins de guidage. L'estompage adaptatif donne les meilleurs résultats (Salden et al., 2010).

**Implication directe** pour la formation :

1. Le formateur montre une demande **vague**, puis une demande **précise**, en direct, en verbalisant la recette (exemple travaillé).
2. Il distribue une **demande à trous** (« Je suis ___. Je veux ___ pour ___. Format : ___. Ton : ___. ») : c'est l'exemple à compléter.
3. Les binômes **rédigent seuls** une demande pour un autre cas (pratique).
4. En **expert**, on saute aux étapes 2 et 3 directement (renversement lié à l'expertise).

### 2.5 La « règle des 10 minutes d'attention » : à nuancer

Bradbury (2016, *Advances in Physiology Education*) montre que la règle des 10 à 15 minutes repose essentiellement sur **une seule étude** (Hartley et Davies, 1978), mal relayée : l'attention décline lentement après une vingtaine de minutes, sans s'effondrer. Le chiffre de « 8 secondes » est un mythe.

**Implication** : ne pas citer la règle des 10 minutes comme un fait scientifique. Le bon principe reste valable pour d'autres raisons (effet de génération, récupération, variation) : **changer de mode d'activité régulièrement**. Le cours le fait déjà au niveau des slides. Ce qui manque, c'est un vrai changement de **posture** (passer de l'écoute à l'action), pas un changement de slide.

### 2.6 Pédagogie active et cycle de Kolb

Freeman et al. (2014, *PNAS*, 225 études en sciences dans le supérieur) : le taux d'échec passe de 34 % en cours magistral à 22 % en pédagogie active, avec environ 6 % de mieux aux examens. Le public est différent (étudiants, sciences), mais la direction est très robuste.

Kolb (1984) : expérience concrète → observation réfléchie → conceptualisation → expérimentation active. Le **cycle** est solide comme modèle descriptif. En revanche, l'inventaire des « styles d'apprentissage » qui y est associé n'est pas validé (Bergsteiner et al., 2010) : à ne pas utiliser. La critique principale en pratique est que la réflexion est souvent bâclée.

**Implication** : actuellement, le cours fait surtout « conceptualisation », avec un peu d'« observation » pendant les démos. Il manque l'**expérience concrète vécue par le participant** et l'**expérimentation active**. Le débrief (« qu'est-ce qui a changé la réponse ? ») est l'étape de réflexion à ne pas sacrifier quand on est en retard.

### 2.7 Méthode des 4C (Sharon Bowman, *Training from the Back of the Room*, 2008)

Les quatre étapes sont **Connexions** (relier au vécu), **Concepts** (le contenu, en courtes séquences), **Pratique concrète** (les apprenants font, en appliquant les acquis) et **Conclusions** (ce sont les apprenants qui résument et s'engagent). Le principe de fond est que « celui qui parle et fait est celui qui apprend ». Les Connexions et les Conclusions peuvent déborder avant et après la séance.

**Lecture du cours avec la grille 4C** :

| C | Dans le cours actuel | Verdict |
|---|---|---|
| Connexions | Nuage de mots, baromètre, « où avez-vous croisé l'IA ? » | Bien |
| Concepts | 03, 06 et 07 sont bons. 02, 05 et les chiffres sont trop chargés | Trop long |
| **Pratique concrète** | **Absente** | **Manquante** |
| Conclusions | Récap lu par le formateur (seule une question demande un exemple), miroir, défi de 2 min | À rendre actif |

### 2.8 Transfert en situation réelle et intention de mise en œuvre

La méta-analyse de Blume et al. (2010, *Journal of Management*, 89 études) montre que le transfert dépend fortement de la motivation, de l'environnement et de la **pertinence perçue** de la formation. Gollwitzer et Sheeran (2006, 94 études, d ≈ 0,65) montrent que les **intentions de mise en œuvre** (« quand X se produit, je fais Y ») augmentent fortement le passage à l'acte, surtout quand l'objectif est déjà désiré.

**Implication** : remplacer « votre défi de la semaine » par une **carte d'engagement à compléter soi-même** : « Cette semaine, quand ___ [situation précise], je demanderai à l'IA de ___, puis je vérifierai ___. » Le **cas d'usage doit venir du participant**, d'où l'intérêt de recueillir dès l'accroche « une tâche qui vous pèse » (pertinence perçue).

### 2.9 Prédire, observer, expliquer (POE)

White et Gunstone (1992) : faire prédire avant de montrer crée un conflit cognitif utile, puis on observe et on explique l'écart. Des études nombreuses mais de petite taille montrent une réduction des idées fausses. C'est la mécanique naturelle de la **pratique sur papier** (§3.4).

### 2.10 Arnaques et désinformation : l'inoculation (prebunking)

Roozenbeek et van der Linden (2019, 2020, jeu *Bad News*, n > 5 000, plusieurs langues) : exposer les gens aux **techniques** de manipulation, en leur faisant jouer le rôle du manipulateur, réduit leur confiance dans les faux contenus sans dégrader leur confiance dans les vrais. L'effet est modéré et plus fort chez les plus vulnérables. La durée de l'effet reste discutée, d'où l'intérêt des rappels.

**Implication** : le module arnaques a déjà la bonne structure (technique, signaux, réflexe). Il gagnerait à faire **chercher les signaux par les participants avant la révélation**, et éventuellement à leur faire **rédiger le faux SMS** (jouer l'escroc, sur papier), ce qui est la version « jeu de rôle » de l'inoculation.

### 2.11 Formations IA grand public qui fonctionnent

- **Café IA** (Conseil national du numérique, puis Conseil national de l'IA et du numérique depuis juillet 2025) : plus de 200 cafés et environ 10 000 participants depuis mai 2024. Le format repose sur **débattre et expérimenter**, dans des lieux de proximité. L'impact environnemental fait partie des questions qui reviennent le plus. C'est un argument pour garder le module coûts, mais sous forme de débat plutôt que de série de chiffres.
- **Littératie IA** (Long et Magerko, CHI 2020) : les compétences visées couvrent ce qu'est l'IA, ce qu'elle sait faire, comment elle marche, comment l'utiliser et la percevoir. Les recommandations de conception mettent en avant l'**interaction concrète avec l'outil**, l'adaptation aux savoirs préalables et le travail sur les représentations. Le cours couvre bien les quatre premiers points, sauf l'**interaction concrète**.
- **Acculturation en formation professionnelle** (Centre Inffo, 2024) : l'acculturation, c'est-à-dire lever les peurs et voir des usages proches du métier, est un facteur clé d'efficacité des formations à l'IA. Le cours la traite bien pour les peurs, moins bien pour les usages proches.
- Ce qui revient partout dans les dispositifs qui marchent : **des usages proches du quotidien du public**, une **première prise en main accompagnée**, un **support à emporter**, et le **droit à l'erreur**.

---

## 3. Introduire de la pratique sûre

### 3.1 Principe directeur

Pas de pratique « libre » : chez les novices, l'exploration sans guidage est peu efficace (Kirschner, Sweller et Clark, 2006) et c'est elle qui crée les risques (données personnelles, dérive, contenus inadaptés). On propose une **pratique guidée** : une mission précise, un cas **fictif** fourni, un chrono, un débrief. Le **même exercice** doit pouvoir se faire dans quatre modes, choisis le jour même selon la salle :

| Mode | Matériel | Quand le choisir | Ce que la salle pratique vraiment |
|---|---|---|---|
| **A. Papier** (prédire et comparer) | Cartes imprimées, stylos | Toujours possible, et toujours en premier | Formuler, prédire, juger |
| **B. Délégué** (la salle dicte, le formateur exécute) | Le poste du formateur, projeté | Pas de réseau pour la salle, public senior ou mineur, politique d'entreprise stricte, 1h | Formuler, juger, itérer |
| **C. Binôme, un appareil** | Un téléphone pour deux | Salle mixte en équipement | Le geste complet |
| **D. Individuel sur téléphone** | Le téléphone de chacun | Public à l'aise, réseau fiable, demi-journée | Le geste complet, l'autonomie |

Les modes se combinent. La séquence la plus robuste est : **A (tout le monde écrit) → B (on exécute 2 ou 3 propositions au tableau) → C ou D pour les volontaires équipés**.

### 3.2 Pratique sur le téléphone des participants

**Sans compte.** En 2024, OpenAI a ouvert ChatGPT sans connexion sur le web (fonctions limitées : pas d'historique, quotas plus bas, conversations pouvant servir à l'entraînement sauf réglage contraire). Microsoft Copilot a aussi été signalé utilisable sans compte. D'autres assistants (Claude, Gemini) demandaient un compte selon les sources de 2025. **Ces conditions changent souvent : les vérifier la veille de chaque session**, sur le navigateur du téléphone, en navigation privée, depuis le réseau de la salle. L'**accès web sans application est à privilégier** : rien à installer, rien qui reste sur le téléphone.

**Avec comptes gratuits** : ne **jamais** demander de créer un compte pendant la séance. Cela prend du temps, il faut un mail et parfois un numéro de téléphone, on accepte des CGU, et cela creuse les inégalités. Si des participants ont déjà un compte, ils l'utilisent. Les autres passent en binôme ou en mode délégué.

**Âge** : la plupart des services exigent au moins 13 ans, avec l'accord des parents pour les mineurs. En France, la majorité numérique pour le consentement RGPD est fixée à 15 ans. Pour des collégiens ou des lycéens mineurs : **mode délégué ou papier par défaut**, ou outil validé par l'établissement.

### 3.3 Pratique en binôme sur un seul appareil

- **Rôles explicites** : un « pilote » qui tape, un « copilote » qui dicte et vérifie. Les rôles s'inversent à la deuxième mission.
- **Composition** : mélanger les niveaux d'aisance numérique (« qui a déjà utilisé une IA ? » : un oui avec un non). Avec un public senior, le binôme crée de l'entraide plutôt que de la gêne.
- **Avantage pédagogique** : le copilote doit **verbaliser** sa demande, ce qui est une auto-explication gratuite.

### 3.4 Pratique sur papier (zéro technologie, zéro risque)

Quatre exercices directement intégrables :

1. **« Prédire, puis comparer »** (POE). Chaque binôme rédige une demande sur une carte pour un cas fictif, puis **prédit** en une phrase ce que l'IA va répondre. Le formateur en exécute 2 ou 3 au tableau. On compare la prédiction et la réponse, et on cherche **ce qui a changé le résultat**.
2. **« La demande à trous »** (estompage). Une carte « Je suis ___ / Je veux ___ / Pour ___ / Format ___ / Ton ___ ». Premier cas guidé, second cas sans la carte.
3. **« Le feu tricolore »** (jugement d'usage et données). 8 à 10 cartes de situations. Pour chacune, le binôme décide : 🟢 je confie, 🟠 je confie mais je vérifie, 🔴 je ne confie pas (données personnelles, de santé, de clients, décision engageante). Débrief sur les désaccords. C'est le meilleur exercice pour ancrer « protéger ses données » et « garder la main » : la règle est **appliquée**, pas énoncée.
4. **« Enquêteurs d'arnaque »** (inoculation). Cartes imprimées de faux SMS, mails et annonces, dont certains légitimes. Les binômes entourent les signaux d'alerte **avant** la révélation. En variante demi-journée, ils rédigent eux-mêmes le faux SMS le plus crédible possible, puis la salle le démonte.

### 3.5 Pratique « déléguée » (la salle dicte, le formateur exécute)

- C'est le mode **par défaut du 1h** : aucun équipement, aucune donnée de la salle ne sort, et tout le monde voit le même résultat.
- **Format « mini prompt battle »** : deux propositions de la salle pour le même cas, exécutées l'une après l'autre. La salle vote pour la meilleure réponse et explique pourquoi. On améliore une fois. C'est un avant-goût de la formation `art-du-prompt`, sans la cannibaliser (voir §6).
- **Règle affichée** : « on n'invente que des cas fictifs ». Le formateur refuse poliment toute donnée réelle dictée (nom, adresse, situation médicale réelle).
- **Préparation** : l'assistant est ouvert sur un compte du formateur **sans historique visible** et **sans mémoire personnelle activée**, pour ne rien projeter de privé.

### 3.6 Pratique après la séance (défi)

- **Carte d'engagement** (intention de mise en œuvre) : le participant écrit **sa** situation, **sa** demande, **ce qu'il vérifiera**. Il la garde (photo ou poche).
- **Défi en 3 paliers, sur 7 jours** : (1) « un sujet que je connais bien », pour mesurer la fiabilité (c'est l'actuel 13) ; (2) « une vraie tâche du quotidien » ; (3) « montrer à un proche » (l'enseigner consolide, et cela diffuse le réflexe anti-arnaque, notamment le mot de passe familial).
- **Fiche mémo** en QR code vers une **page statique** du site : recette de la demande, feu tricolore, 3 réflexes anti-arnaque, outils sans compte, 3 questions de rappel avec réponses. C'est compatible avec ADR-001 (pas de compte, pas de backend).
- **Relance** : en contexte d'entreprise, le commanditaire peut envoyer un message à J+3 ou J+7 avec le lien vers les questions de rappel. Sans backend, le formateur fournit le texte prêt à envoyer.

### 3.7 Risques et parades

| Risque | Parade |
|---|---|
| **Données personnelles** saisies par les participants (courrier réel, santé, client) | Cas **fictifs fournis** (cartes-scénarios, annexe B), consigne écrite sur chaque carte. Le feu tricolore est fait **avant** la pratique sur téléphone. En mode délégué, le formateur refuse toute donnée réelle |
| **Comptes** : création, CGU, mail | Aucune création de compte en séance. Accès sans compte vérifié la veille. Sinon binôme ou délégué |
| **Inégalité d'équipement** (pas de smartphone, batterie, forfait) | Binômes mixtes. Le papier est **toujours** la première étape, donc personne n'est exclu. Le formateur prévoit 1 ou 2 appareils de prêt si possible |
| **Wifi** absent ou saturé | Les forfaits 4G/5G des participants en binôme, le partage de connexion du formateur. **Plan B** : réponses pré-générées en captures pour chaque carte-scénario, et mode papier complet |
| **Politique d'entreprise** interdisant les IA publiques | Vérifier avec le commanditaire **avant** : utiliser l'outil interne autorisé (Copilot entreprise, assistant interne) ou rester en mode délégué |
| **Mineurs** | Mode délégué ou papier par défaut, ou outil validé par l'établissement. Pas de téléphone personnel avec un service grand public |
| **Contenus inadaptés** générés | Missions cadrées par le formateur. Pas de génération d'images de personnes réelles par les participants. Débrief si une réponse dérape (c'est aussi un apprentissage) |
| **Dérive et chronophagie** (« je continue à jouer ») | Une mission, un chrono visible, un signal sonore de fin. Les missions bonus sont réservées au défi post-séance |
| **Réponse fausse prise pour vraie** | Chaque mission se termine par « qu'est-ce qu'il faudrait vérifier ? ». C'est le pont naturel vers « où elle se trompe » |
| **Installer une appli ou scanner un QR inconnu** | Uniquement le web, et uniquement des adresses **affichées par le formateur**. Le dire explicitement : c'est déjà un réflexe anti-arnaque |
| **Gêne des personnes peu à l'aise** (seniors, débutants) | Binôme, droit de rester copilote, pas de démonstration individuelle imposée devant la salle |
| **Atelier deepfake : voix d'un participant** | Voir ci-dessous |

**Point spécifique sur l'atelier deepfake (08).** Cloner la voix d'un participant revient à envoyer un échantillon de voix (une donnée biométrique) chez un prestataire tiers, souvent hors UE. « On supprime tout devant tout le monde » ne garantit pas la suppression côté serveur. Le consentement donné à voix haute devant un groupe, éventuellement devant son manager, n'est pas un consentement pleinement libre. **Recommandation : n'utiliser que la voix du formateur**, préenregistrée ou clonée à l'avance, ou une voix de synthèse sous licence. Le message pédagogique reste intact (« vous n'avez pas su distinguer »), sans aucun risque pour les participants.

---

## 4. Nouvelle architecture par format

**Gabarit conservé** : accroche → corps → récap → miroir → action → quiz → avis → ouverture.

**Changements structurels communs à tous les formats** :

1. Un **atelier de pratique d'usage** dans le corps, **avant** « Où elle se trompe ».
2. Les **clés d'usage** (recette de la demande, feu tricolore) remontées et fusionnées avec la pratique.
3. Le bloc « risques » allégé et **suivi d'un retour positif** (perspectives, « vos tâches ») avant le récap.
4. La **mise en action** élargie (carte d'engagement, fiche QR).

**Nouveaux modules proposés** (numérotation à décider par le formateur : renuméroter les fichiers impacte les listes `formats` de `index.mdx`) :

| Nouveau module | `kind` | Rôle |
|---|---|---|
| **N1 · « À vous de demander »** (atelier de pratique) | core | Exemple travaillé, puis demande à trous, puis demande seule, prédiction, exécution (déléguée, binôme ou téléphone), débrief. Intègre la diapo « Bien demander » du 10 |
| **N2 · « Le feu tricolore »** | core | Tri de cartes : je confie / je vérifie / je ne confie pas. Remplace la liste des 5 règles du 10 |
| **N3 · « Enquêteurs d'arnaque »** (demi-journée et journée) | core | Cartes papier en binôme, signaux trouvés par la salle, variante « rédige le faux » |
| **N4 · « Vos tâches de la semaine »** | core | Lister 3 tâches de sa semaine et repérer où l'IA peut aider. Fusionne la partie débat du 09 et la mise en perspective du 05 |

### 4.1 Format 1h (60 min)

Objectif réaliste : **comprendre le mécanisme, voir un vrai service rendu, formuler soi-même une demande, repartir avec 3 réflexes anti-arnaque et un défi.**

| Min | Séquence | `kind` | Source | Mode | Ce qui change |
|---|---|---|---|---|---|
| 0–5 | Accroche | hook | 01 **réduit** | Interaction | Présentation du formateur en 30 s. Nuage de mots. Baromètre. Une question de plus : « une tâche qui vous pèse ? » (2 ou 3 réponses notées pour l'atelier) |
| 5–14 | Comment ça marche | core | 03 **réduit** | Exposé et génération | Garder : la phrase clé, « Le chat dort sur le… », le pipeline mot à mot, l'apprentissage, l'autocomplétion, le quiz « comprend-elle ? ». Couper : les embeddings 3D (ou version 90 s), le captcha |
| 14–26 | **À vous de demander** | core | **N1** + diapo 10 « Bien demander » | **Pratique papier + déléguée** | Démo vague puis précise (3 min), demande à trous en binôme sur une carte-scénario (3 min), 2 propositions de la salle exécutées et comparées (4 min), « qu'est-ce qu'on vérifie ? » (2 min) |
| 26–35 | Où elle se trompe | core | 06 **réduit** | Interaction et pratique déléguée | Une hallucination **en direct** sur une question piège préparée (ou sur un sujet que la salle connaît). « Humain ou IA ? » sur 2 extraits, dont un texte du quotidien. Débrief « vérifier la source » |
| 35–44 | Arnaques | core | 07 **réduit** | Génération | 2 ScamCards (voix clonée, faux livreur). **La salle trouve les signaux avant la révélation.** Mot de passe familial. Couper : énergie, loi |
| 44–47 | Garder la main | core | 10 **réduit** | Exposé | 3 réflexes seulement : vérifier, protéger, garder la main |
| 47–50 | Récap **actif** | recap | 11 | Récupération | La salle complète chaque pilier **avant** l'affichage (3 questions éclair, à main levée) |
| 50–53 | Miroir | mirror | 12 | Interaction | Baromètre seul (le nuage est optionnel) |
| 53–57 | Mise en action | action | 13 **élargi** | Engagement | Carte d'engagement remplie sur place et QR code vers la fiche mémo |
| 57–59 | Avis | feedback | 15 | Interaction | Vote à main levée et QR |
| 59–60 | Ouverture | opening | 16 | | Inchangé |

**Liste `formats.1h` proposée** : `01, 03, N1, 06, 07, 10, 11, 12, 13, 15, 16`. Pas de quiz final : le récap actif en tient lieu.
**Ratio cible** : exposé ~20 min (33 %), interaction ~25 min (42 %), **pratique ~15 min (25 %)**.

### 4.2 Format 2h (120 min)

| Min | Séquence | `kind` | Source | Mode | Ce qui change |
|---|---|---|---|---|---|
| 0–8 | Accroche | hook | 01 | Interaction | Ajouter « une tâche qui vous pèse » |
| 8–13 | C'est quoi l'IA | core | 02 **allégé** | Exposé et interaction | Garder : « où l'avez-vous croisée ? », reconnaître / créer / agir, le sondage « depuis quand ? » et la frise. En découverte, **couper** les poupées russes (ML / deep learning) et le chiffre des 100 M |
| 13–25 | Comment ça marche | core | 03 | Exposé et génération | Inchangé, avec une phrase de transfert ajoutée après les embeddings (« le contexte vous emmène dans le bon quartier de la carte ») |
| 25–35 | Ce qu'elle fait bien | core | 04 **réduit** | Démo | 2 démos en direct (texte adapté à deux publics, image choisie par la salle). La vidéo est **préenregistrée** (1 min). Les cartes « Concrètement, pour vous » deviennent les **cartes-scénarios** de l'atelier |
| 35–55 | **À vous de demander** | core | **N1** | **Pratique A → B → C** | Exemple travaillé (3), demande à trous en binôme (4), prédiction (1), exécution par les binômes équipés ou en délégué (7), débrief « ce qui a changé la réponse » et « ce qu'il faut vérifier » (5) |
| 55–67 | Où elle se trompe | core | 06 **réduit** | Pratique et interaction | **D'abord** : « vérifiez une info de votre réponse » ou question piège en direct (4). Puis « Humain ou IA ? » sur 3 extraits, dont **au moins un texte du quotidien** (avis client, mail) (5). Le faux viral et le débrief (3). Couper la slide « Limite n°3 » (à fusionner dans le débrief) |
| 67–81 | Arnaques et coûts | core | 07 | Génération | 3 ScamCards avec **signaux trouvés par la salle d'abord**. Loi en 1 phrase. Coûts : **un seul chiffre** (le 1,5 % de l'AIE) et la question « est-ce que ça change votre usage ? ». Les autres chiffres passent en notes |
| 81–89 | Vos tâches de la semaine | core | **N4** (09 + 05) | Génération | Un chiffre d'espoir (MASAI) et le chiffre de l'emploi (WEF), puis « listez 3 tâches de votre semaine : laquelle l'IA pourrait alléger ? » et le sondage menacé / transformé / renforcé. **Retour au positif** avant la fin |
| 89–96 | Le feu tricolore | core | **N2** (remplace la liste du 10) | Pratique papier | 8 cartes, binômes, débrief sur les désaccords |
| 96–99 | Récap actif | recap | 11 | Récupération | La salle formule les piliers |
| 99–103 | Miroir | mirror | 12 | Interaction | Inchangé |
| 103–108 | Mise en action | action | 13 élargi | Engagement | Carte d'engagement et QR fiche |
| 108–116 | Quiz final | quiz | 14 **réécrit** | Récupération | 8 questions **en situation** (voir §5, P1-3) |
| 116–118 | Avis | feedback | 15 | | |
| 118–120 | Ouverture | opening | 16 | | |

**Couper du 2h** : le chiffre des 100 M d'utilisateurs (02), les poupées russes en découverte (02), la carte « Accessibilité / Météo / Langues / Handicap » du 05 (à garder en demi-journée), la démo vidéo en direct (04), la slide « Limite n°3 » (06), les cartes Gemini / Mistral par requête (07, à garder en demi-journée), le chiffre Crédoc (09, à garder seulement si la salle le demande).
**Ratio cible** : exposé ~45 min (37 %), interaction ~40 min (33 %), **pratique ~35 min (30 %)**.

### 4.3 Format demi-journée (3h30 = 210 min, dont 15 min de pause)

| Min | Séquence | Source | Mode | Remarques |
|---|---|---|---|---|
| 0–10 | Accroche avec attentes | 01 | Interaction | Collecte de « tâches qui pèsent » sur post-it, affichées au mur, qui alimentent tout l'après-midi |
| 10–20 | C'est quoi l'IA | 02 | Exposé et interaction | Version complète, en gardant la consigne « en découverte, reconnaître / créer / agir avant les poupées russes » |
| 20–40 | Comment ça marche | 03 | Exposé et génération | Complet, avec captcha et embeddings. En expert : tokens, température, contexte, **démontrés en direct** (même demande à deux températures si l'outil le permet) |
| 40–55 | Ce qu'elle fait bien | 04 | Démo | 3 démos (la vidéo peut être en direct si elle est testée) |
| 55–85 | **À vous de demander** (version longue) | **N1** | **Pratique C/D** | 3 missions à guidage décroissant : (1) reformuler un courrier **fictif** fourni (demande à trous), (2) se faire expliquer une notion et vérifier un point, (3) une tâche **tirée des post-it** du mur, rédigée seul. Débrief en plénière |
| 85–100 | **Pause** | | | |
| 100–120 | Où elle se trompe | 06 | Pratique | « **Chasse à l'erreur** » : chaque binôme interroge l'IA sur un sujet qu'il connaît très bien et note les erreurs (le défi actuel, avancé en séance). Puis « Humain ou IA ? » complet, avec images |
| 120–147 | Arnaques : démo voix et enquêteurs | 07 + 08 **refondu** + **N3** | Démo et pratique | Démo du clonage avec **la voix du formateur** et vote A/B (12 min). « Enquêteurs » sur cartes papier, avec la variante « rédigez le faux SMS » (15 min). Loi SREN |
| 147–162 | Perspectives et vos tâches | 05 + 09 → **N4** | Génération | Les cartes « ce qu'elle a déjà changé », WEF, et « vos tâches » reliées aux post-it du matin |
| 162–174 | Feu tricolore et coûts | **N2** + coûts du 07 | Pratique | Tri de cartes, puis débat sur l'énergie (format Café IA) |
| 174–182 | Récap et miroir | 11, 12 | Récupération | Récap formulé par les binômes |
| 182–190 | Mise en action | 13 élargi | Engagement | Carte d'engagement, défi en 3 paliers, QR fiche |
| 190–202 | Quiz final | 14 réécrit | Récupération | 10 questions en situation |
| 202–207 | Avis | 15 | | |
| 207–210 | Ouverture | 16 | | |

**Ratio cible** : exposé ~65 min (33 %), interaction ~50 min (26 %), **pratique ~80 min (41 %)**, pause en plus.

### 4.4 Format journée (optionnel) : plutôt 2 demi-journées espacées

Un format journée n'est **pas recommandé tel quel**. Une journée massée produit moins de rétention que deux demi-journées à une semaine d'écart (effet d'espacement, §2.2). L'intervalle sert alors de terrain au défi, et la deuxième séance commence par le **retour d'expérience des participants** : c'est une pratique de récupération et une expérience concrète au sens de Kolb, réunies.

- **Demi-journée 1** : le format §4.3, plus le défi à faire entre les deux séances.
- **Demi-journée 2** (3h30) : retour sur le défi (« ce qui a marché, ce qui m'a piégé », 30 min) ; quiz de rappel différé (10 min) ; atelier « mes cas d'usage » par public, avec des cas métier fictifs pour les managers et les actifs, et des cas vie quotidienne pour les seniors et les jeunes (60 min) ; vérifier une info en ligne, avec la recherche inversée d'image et la recherche de la source (30 min) ; démo d'un agent et discussion « que suis-je prêt à déléguer ? » (20 min) ; réglages de confidentialité de son outil en direct (15 min) ; plan personnel et clôture (30 min).
- **Attention au recouvrement** avec `art-du-prompt`, `ia-au-quotidien`, `vrai-ou-faux` et `ia-responsable` (voir §6). La journée doit rester une **initiation élargie** et renvoyer vers ces formations, pas les absorber.

### 4.5 Adaptation par public (pratique)

| Public | Mode par défaut | Cartes-scénarios à privilégier | Vigilance |
|---|---|---|---|
| Seniors | Papier et délégué, binôme pour les volontaires | Courrier administratif fictif, questions pour le médecin, message aux petits-enfants, recette | Rythme, gros caractères sur les cartes, aucune pression à utiliser son téléphone. Arnaques en priorité |
| Jeunes ou étudiants | Binôme ou téléphone (si majeurs) | Fiche de révision avec vérification, préparation d'entretien, expliquer autrement | Âge et CGU. Débat sur l'usage scolaire et la triche |
| Actifs | Binôme ou téléphone | Compte rendu fictif, mail délicat, résumé d'un document fourni | Politique de l'entreprise, données de clients |
| Managers et dirigeants | Délégué et binôme | Préparer un entretien difficile (fictif), note de synthèse, arnaque au faux dirigeant | Double validation des virements. Peu de temps : missions courtes |
| Tech | Téléphone ou poste | Température et contexte en direct, comparer deux outils, piéger le modèle | Renversement lié à l'expertise : moins d'exemples travaillés, plus de défis |

---

## 5. Recommandations priorisées

### P0 : indispensable avant la prochaine session

1. **Créer le module N1 « À vous de demander »** (exemple travaillé, demande à trous, demande seule, prédiction, exécution, débrief) et l'inclure **dans tous les formats**, y compris le 1h en mode papier et délégué. C'est la réponse directe au retour du formateur.
2. **Réparer le 1h** : y remettre un vrai service rendu (démo et pratique déléguée), la mise en action (13) et l'avis. Retirer la mention du défi des notes de 16 si 13 n'est pas joué.
3. **Réordonner le corps** : ce qu'elle fait bien, puis **pratique**, puis où elle se trompe (en partant des réponses obtenues par la salle), puis arnaques, puis **retour au positif** (vos tâches, perspectives), puis récap. Le bloc négatif ne doit plus précéder directement la fin.
4. **Rendre la mise en action engageante** : une carte d'engagement « quand… je demanderai… je vérifierai… », un défi en 3 paliers et un QR code vers une **fiche mémo statique** du site. Au moins 4 minutes, à protéger du débordement : **la mise en action passe avant le quiz** si on manque de temps.
5. **Remettre les durées en accord avec le contenu** : couper environ 20 % des slides du 2h (liste au §4.2), un chiffre par idée, pas plus.
6. **Atelier deepfake : voix du formateur uniquement.** Ne plus cloner la voix d'un participant (donnée biométrique, consentement pas pleinement libre, suppression invérifiable).

### P1 : à faire pour la v1 du pilote

1. **Module N2 « Feu tricolore »** à la place de la liste des 5 règles. Les règles s'appliquent au lieu d'être lues.
2. **Arnaques en mode génération** : la salle trouve les signaux avant la révélation. En demi-journée, ajouter N3 « Enquêteurs » avec la variante « rédigez le faux ».
3. **Réécrire le quiz final** en questions **en situation** avec des distracteurs plausibles. Exemple : « Vous demandez un résumé d'un article et l'IA cite une étude de 2023 avec un chiffre précis. Que faites-vous en premier ? » Supprimer les distracteurs absurdes. Remplacer la question 8 (un chiffre WEF) par une question de jugement.
4. **Rappels répartis** : ouvrir chaque grande séquence par une question de rappel de 60 secondes sur la précédente.
5. **« Humain ou IA ? »** : remplacer au moins 2 des 4 poèmes par des textes du quotidien (avis client, mail de démarchage, post de réseau social, message d'un proche), plus proches de ce que les gens croisent vraiment (transfert proche).
6. **Collecter « une tâche qui vous pèse » dès l'accroche** et s'en servir dans l'atelier et la mise en action (pertinence perçue, transfert).
7. **Kit plan B** : réponses pré-générées en captures pour chaque carte-scénario, vidéo préenregistrée, version papier complète, et une check-list de la veille (accès sans compte, réseau, politique du client).
8. **Pause de 15 min** en demi-journée, placée après le premier atelier.
9. **Phrase de transfert** après chaque moment « waouh » (embeddings, captcha) : « et donc, pour vous, ça veut dire… ».

### P2 : améliorations ultérieures

1. **Mode téléphone (v1.1)** pour le quiz et les sondages : prévoir dès maintenant des questions de **production** (réponse courte), pas seulement des QCM.
2. **Questions de rappel à J+7** sur une page statique liée depuis la fiche, avec le texte de relance fourni au commanditaire.
3. **Proposer « 2 × demi-journée espacées »** plutôt qu'une journée.
4. **Composants** `Challenge` et `Scenario`, déjà prévus dans `CONTENT_MODEL.md` : les utiliser pour les cartes-scénarios et la carte d'engagement, avec une version imprimable générée depuis le même contenu.
5. **Mesurer l'effet** : ajouter au formulaire d'avis « avez-vous déjà utilisé une IA ? » au début, et une question à J+30 si le commanditaire relaie : « avez-vous fait le défi ? ». Sans ça, on ne saura jamais si la pratique a changé quelque chose.
6. **Déclinaisons par public** des cartes-scénarios (annexe B) via `<Audience>`.

---

## 6. Incohérences relevées entre les documents (à trancher par le formateur)

1. **Storyboard et MDX divergent.** Le storyboard (§3) décrit 13 séquences pour 120 min, avec « L'impact, en chiffres » (15 min) et « Où elle se trompe » (20 min). Les MDX comptent 16 modules, ajoutent « Ce qu'elle rend possible », « Prévention : coûts et arnaques » et l'atelier deepfake, et somment à 114 min pour le 2h. Le storyboard n'est plus la référence de l'ordre réel.
2. **Le 1h n'est décrit nulle part** dans le storyboard. Sa composition (sans 04, 13, 14 ni 15) contredit le message clé (la moitié « formidable » manque) et les notes du 16 (« rappeler le défi »).
3. **La demi-journée somme à 189 min sans pause**, alors que le storyboard pose la question « pause à prévoir ? » comme point ouvert.
4. **Recouvrement avec le catalogue.** Le moment fort de `ia-au-quotidien` est « défis concrets en direct sur le téléphone des participants », celui de `art-du-prompt` est le « Prompt Battle », celui de `vrai-ou-faux` est « Enquêteurs ». Ajouter de la pratique au pilote **empiète** sur ces trois formations. Proposition : `ia-generative` donne un **avant-goût** (une mission guidée, un mini prompt battle, des enquêteurs courts) et **renvoie** vers les formations dédiées dans l'ouverture ou la fiche mémo. À valider : c'est un choix de catalogue, pas de pédagogie.
5. **La promesse diffère** entre `CATALOGUE.md` (« ce qu'elle fait bien, et où elle se trompe ») et `index.mdx` (« … et comment s'en servir sans en dépendre »). Cette dernière promesse n'est pas tenue sans pratique.
6. Le storyboard indique « Mise en action : 3 min » ; le MDX en indique 2.

---

## 7. Annexes

### A. Banque de cas d'usage du quotidien (pour tous publics)

Chaque cas suit le format **geste → exemple de demande → point de vigilance**. Tous les exemples sont **fictifs**.

| Domaine | Geste | Exemple de demande | Vigilance |
|---|---|---|---|
| Administratif | Comprendre un courrier | « Explique-moi simplement ce courrier et ce que je dois faire, avec les dates limites. » (sur un courrier fictif fourni) | Masquer numéros et noms. Vérifier sur le site officiel |
| Administratif | Écrire une réclamation | « Rédige un mail poli mais ferme pour contester ce prélèvement… » | Relire les faits et les montants |
| Santé | Préparer un rendez-vous | « Aide-moi à préparer 5 questions à poser à mon médecin sur… » | **Pas de diagnostic**, pas de données de santé réelles. Préparer, pas remplacer |
| Cuisine | Recette avec les restes | Photo du frigo : « que puis-je cuisiner en 20 min ? » | Allergies : vérifier |
| Voyage | Préparer un itinéraire | « Propose un week-end de 2 jours à Lyon, budget 300 €, sans voiture. » | Horaires et prix : à vérifier, ils peuvent être inventés |
| Langues | Traduire et comprendre | Photo d'un menu ou d'une notice | Termes médicaux ou juridiques : prudence |
| Apprendre | Se faire expliquer | « Explique-moi l'inflation comme si j'avais 12 ans, puis donne-moi un exemple chiffré. » | Croiser avec une source |
| Apprendre | Réviser | « Pose-moi 5 questions sur ce cours, corrige mes réponses. » | Elle peut se tromper dans la correction |
| Écrire | Reformuler un message délicat | « Rends ce message plus chaleureux et plus court. » | Garder sa voix, relire avant d'envoyer |
| Famille | Idées | « 10 idées de cadeaux pour une ado de 15 ans qui aime le dessin, moins de 30 €. » | Aucun risque. C'est l'usage « porte d'entrée » idéal |
| Numérique | Se dépanner | « Mon téléphone n'a plus de son en appel, que vérifier, étape par étape ? » | Ne jamais donner ses identifiants |
| Arnaques | Faire vérifier un message suspect | « Ce SMS ressemble-t-il à une arnaque ? Quels signaux ? » (texte copié, sans cliquer) | L'IA aide, mais **le réflexe reste de vérifier par le canal officiel** |
| Travail | Compte rendu | « À partir de ces notes, fais un compte rendu en 5 points avec les décisions et les actions. » | Données de l'entreprise : outil autorisé seulement |
| Travail | Préparer une réunion | « Quelles objections pourrait-on me faire sur ce projet ? » | Jugement final humain |
| Loisirs | Créer une image | « Une carte d'anniversaire, style aquarelle, avec un chat qui fait du vélo. » | Pas d'images de personnes réelles |

### B. Exemples de cartes-scénarios (atelier N1)

Chaque carte porte la mention : **« Cas fictif — n'utilisez aucune information réelle. »**

- **Carte « Courrier »** : « Vous recevez ce courrier (texte fictif imprimé au dos) d'une caisse de retraite. Faites-vous expliquer ce qu'il faut faire et avant quand. »
- **Carte « Voisin »** : « Le voisin du dessus fait du bruit tard le soir. Faites rédiger un petit mot aimable mais clair à glisser dans sa boîte. »
- **Carte « Anniversaire »** : « Organisez un goûter d'anniversaire pour 8 enfants de 7 ans, budget 50 €, en appartement. »
- **Carte « Entretien »** : « Vous passez un entretien pour un job d'été en boulangerie. Faites-vous poser 5 questions d'entraînement et corriger vos réponses. »
- **Carte « Réunion »** (actifs et managers) : « Transformez ces notes en vrac (fournies) en compte rendu de 5 lignes avec les actions et les responsables. »
- **Carte « Notion »** : « Faites-vous expliquer ce qu'est un taux d'intérêt, puis vérifiez **un** élément de la réponse ailleurs. »

**Demande à trous (recto de chaque carte)** : Je suis ___ · Je veux ___ · C'est pour ___ · Format : ___ · Ton : ___ · **Ma prédiction de la réponse** : ___ · **Ce que je vérifierai** : ___

### C. Cartes « Feu tricolore » (N2), exemples

- Demander des idées de titre pour l'affiche de la fête du quartier. → 🟢
- Faire résumer un article de presse pour un exposé. → 🟠 (vérifier les chiffres)
- Coller son relevé bancaire pour faire son budget. → 🔴 (ou anonymiser d'abord)
- Faire rédiger un mail à un client avec son nom et son contrat. → 🔴 en outil public, 🟠 en outil d'entreprise autorisé
- Demander si un grain de beauté est inquiétant, avec une photo. → 🔴 (consulter un médecin ; photo de santé)
- Faire traduire un menu au restaurant. → 🟢
- Faire choisir entre deux candidats à un poste. → 🔴 (décision engageante, biais)
- Faire expliquer une notion de cours avant un examen. → 🟠 (croiser avec le cours)

---

## Sources

**Apprentissage et mémoire**

- Roediger, H. L. et Karpicke, J. D. (2006). *Test-enhanced learning*. Psychological Science. Synthèse appliquée : Agarwal et al., *Retrieval Practice in Classroom Settings*, Frontiers in Education, 2019 — https://www.frontiersin.org/articles/10.3389/feduc.2019.00005
- Adesope, O. O. et al. (2017). Méta-analyse du testing effect, Review of Educational Research. Rowland (2014). Cités dans : https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/ et https://pmc.ncbi.nlm.nih.gov/articles/PMC10409703
- Cepeda, N. J. et al. (2006). *Distributed practice in verbal recall tasks*. Psychological Bulletin — https://pubmed.ncbi.nlm.nih.gov/16719566/
- Murre, J. et Dros, J. (2015). *Replication and Analysis of Ebbinghaus' Forgetting Curve*. PLOS ONE.
- Slamecka, N. J. et Graf, P. (1978). *The generation effect* — https://andymatuschak.org/prompts/Slamecka1978.pdf
- Bertsch, S. et al. (2007). *The generation effect: a meta-analytic review*. Memory & Cognition — https://mcdaniel97.github.io/Publications/Bertsch%20et%20al.%202007.pdf
- McCurdy, M. P. et al. (2020). Psychonomic Bulletin & Review — https://link.springer.com/10.3758/s13423-020-01762-3
- Schindler, J. et Richter, T. (2023). Educational Psychology Review — https://link.springer.com/article/10.1007/s10648-023-09758-w

**Charge cognitive, exemples travaillés**

- Renkl, A. et Atkinson, R. K. (2003) ; Kalyuga, S. et al. (2003) ; Kalyuga (2007) ; Salden et al. (2010). Synthèses : https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf et https://www.structural-learning.com/post/worked-examples
- Kirschner, P., Sweller, J. et Clark, R. (2006). *Why minimal guidance during instruction does not work*. Educational Psychologist (référence classique, non consultée en ligne pour ce rapport).

**Attention, pédagogie active, Kolb, 4C**

- Bradbury, N. A. (2016). *Attention span during lectures: 8 seconds, 10 minutes, or more?* Advances in Physiology Education — https://pubmed.ncbi.nlm.nih.gov/28145268/
- Freeman, S. et al. (2014). *Active learning increases student performance in science, engineering, and mathematics*. PNAS — https://pmc.ncbi.nlm.nih.gov/articles/PMC4060683
- Kolb, D. (1984). *Experiential Learning*. Critiques : https://eprints.lancs.ac.uk/id/eprint/62024/1/952.pdf et https://reviewing.co.uk/research/experiential.learning.htm
- Bowman, S. (2008). *Training from the Back of the Room!* — https://appliedframeworks.com/blog/the-4cs-connection-content-concrete-practice-conclusion et https://www.oreilly.com/library/view/training-from-the/9780787996628/bowm_9780470472170_oeb_c10_r1.html
- White, R. et Gunstone, R. (1992). *Probing Understanding* (POE) — https://arbs.nzcer.org.nz/node/7187

**Transfert**

- Blume, B. et al. (2010). *Transfer of Training: A Meta-Analytic Review*. Journal of Management — https://bohrium.dp.tech/paper/arxiv/811150895751364610
- Gollwitzer, P. et Sheeran, P. (2006). *Implementation intentions and goal achievement* — https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes

**Désinformation, littératie IA, dispositifs grand public**

- Roozenbeek, J. et van der Linden, S. (2020). *Prebunking interventions based on "inoculation" theory…* HKS Misinformation Review — https://doi.org/10.17863/CAM.48846
- Long, D. et Magerko, B. (2020). *What is AI Literacy? Competencies and Design Considerations*. CHI — https://aiunplugged.lmc.gatech.edu/wp-content/uploads/sites/36/2020/08/CHI-2020-AI-Literacy-Paper-Camera-Ready.pdf
- Café IA (CNNum puis CIAN) — https://www.banquedesterritoires.fr/les-cafes-ia-essaiment-pour-debattre-et-experimenter-lintelligence-artificielle et https://www.conseil-ia-numerique.fr/files/uploads/2025/Rapport_IA_la_voie_citoyenne_Sommet_IA_.pdf
- Centre Inffo (2024). *L'acculturation, facteur clé d'efficacité des formations à l'IA* — https://www.centre-inffo.fr/site-centre-inffo/actualites-centre-inffo/le-quotidien-de-la-formation-actualite-formation-professionnelle-apprentissage/articles-2024/lacculturation-facteur-cle-defficacite-des-formations-a-lia

**Outils sans compte** (conditions changeantes, à vérifier avant chaque session)

- https://www.engadget.com/you-can-now-use-chatgpt-without-an-account-184417749.html
- https://www.tomsguide.com/ai/chatgpt/you-can-connect-to-chatgpt-without-an-account-heres-how-it-works

*Note sur les sources* : plusieurs effets de taille et détails méthodologiques proviennent de synthèses secondaires. Les tailles d'effet citées (g ≈ 0,50 / 0,70, d ≈ 0,65, environ 9 points pour la génération) sont des ordres de grandeur à vérifier dans les articles originaux avant de les citer en formation.
