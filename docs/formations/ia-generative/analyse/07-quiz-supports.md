# 07 — Quiz, évaluation formative et support à emporter

> Formation : **Comprendre l'IA générative sans jargon** (pilote).
> Périmètre analysé : les 16 modules `content/formations/ia-generative/modules/*.mdx` (lecture complète de 01, 07, 08, 10 à 16 ; structure et quiz de 02 à 06 et 09), `index.mdx` (formats), `components/pedagogy/Quiz.tsx`, `docs/PRD.md` (v0.4), `docs/DA.md`, `docs/DECISIONS.md` (ADR-010, ADR-014).
> Date : novembre 2026. Rapport d'analyse : **aucun fichier de contenu n'a été modifié.**

---

## 0. Synthèse en 10 lignes

1. Le quiz final actuel est **sympathique mais trop facile, et facile à deviner** : **8 réponses sur 10 sont la réponse B** (`answer={1}`), la bonne réponse est souvent la plus longue, et plusieurs distracteurs sont absurdes (« envoyez la moitié », « demande à un humain »). On peut avoir 8/10 sans rien avoir retenu.
2. 6 questions sur 10 testent du **vocabulaire** (mémoriser / comprendre). Seules les Q4 et Q6 placent la personne dans une **situation** où elle doit agir.
3. Le module 14 ne contient **aucune adaptation** `<Level>` / `<Audience>`, alors que le reste de la formation en a beaucoup. La Q2 (vecteurs) est du contenu d'expert posé à des débutants ; la Q8 (chiffre du WEF) teste un chiffre, pas une compétence.
4. **Format 1h** : les modules 13 (défi), 14 (quiz) et 15 (avis) sont **absents** (`index.mdx`). En 1h, il n'y a donc ni quiz, ni défi, ni avis : à corriger (voir § 2.3).
5. En cours de route, il y a des **sondages d'opinion** (baromètre, date de l'IA, métier) et un jeu de **discrimination** (« humain ou IA ? »), mais **un seul vrai quiz de rappel** (module 03). Les modules 04, 05, 07 et 10 n'ont aucun moment de récupération en mémoire.
6. Je propose un **quiz final de 10 situations**, avec une variante découverte/intermédiaire et une variante expert, des réponses réparties (A/B/C/D), des distracteurs tirés de **vraies idées reçues**, et une mécanique de vote aux doigts avec indice de confiance.
7. Je propose **5 micro-quiz** à placer après les modules 02, avant 06, après 04, pendant 07 et au début de 10.
8. Le **Kit de démarrage IA** est rédigé en entier (§ 3) : 4 pages A5 (un A4 recto-verso plié), avec une version web plus complète et des encarts par public.
9. Diffusion sans backend : page statique `/formations/ia-generative/kit` + impression A4 (CSS print) + slide finale avec QR code (§ 4). **C'est un changement de périmètre** : il faut proposer un PRD v0.5 (§ 6).
10. Miroir et avis : mesurer **l'envie de s'en servir** et **la confiance pour repérer un faux**, pas seulement « peur / partagé / envie » (§ 5).

---

## 1. Critique de l'existant

### 1.1 Le quiz final (module 14), question par question

Grille : niveau de la taxonomie de Bloom révisée (Anderson & Krathwohl, 2001), qualité des distracteurs, indices involontaires.

| # | Sujet | Bloom | Bonne réponse | Distracteurs | Problème principal |
|---|---|---|---|---|---|
| 1 | Prédiction de la suite | Comprendre | B | 2 plausibles (base de données, recopie web), 1 absurde (« demande à un humain ») | Correct, mais formulé comme une définition |
| 2 | Un mot = un vecteur | Mémoriser | **C** | « une image », « un son » : absurdes | Jargon (« carte du sens ») dans une formation « sans jargon » ; utile en expert seulement |
| 3 | Hallucination | Mémoriser | B | « bug », « image », « trop longue » : faibles | Définition de vocabulaire |
| 4 | Source citée | **Appliquer** ✅ | B | « je lui demande si elle est sûre » : **excellent** distracteur (vraie idée reçue) | La meilleure question du quiz |
| 5 | Ne jamais donner | Mémoriser | **C** | recette, histoire, poème : **aucun n'est plausible** | Réponse évidente : on n'apprend rien, on ne vérifie rien |
| 6 | Voix clonée | **Appliquer** ✅ | B | « envoyez la moitié » : absurde, fait rire mais aide à deviner | Bonne situation, distracteurs trop faibles |
| 7 | Origine des biais | Comprendre | B | « un virus » : absurde | Correct, à transformer en situation |
| 8 | Emploi, WEF 2030 | Mémoriser | B | « rien ne va changer » : absurde | Teste un chiffre daté, pas une compétence ; mal compris, il peut rassurer à tort |
| 9 | Bien demander | Comprendre | B | « écrire en anglais » : bonne idée reçue | La bonne réponse est la plus longue et la seule « sérieuse » |
| 10 | Vrai/faux dépendance | Évaluer (en théorie) | B | — | Vrai/faux avec réponse socialement attendue : 100 % de réussite, 0 information |

**Constats transversaux**

- **Biais de position massif** : `answer={1}` (B) pour Q1, Q3, Q4, Q6, Q7, Q8, Q9, Q10. Dès la 3e question, la salle repère le schéma. Les guides de rédaction recommandent de **répartir la position de la bonne réponse** (Haladyna, Downing & Rodriguez, 2002).
- **Indice de longueur** : la bonne réponse est la plus longue en Q1, Q2, Q4, Q6 et Q9. Autre indice classique à éviter (même source).
- **Distracteurs absurdes** : Haladyna et al. (2002) demandent que « tous les distracteurs soient plausibles ». Butler (2018) ajoute qu'un QCM sert l'apprentissage quand il oblige à **récupérer** une connaissance pour éliminer des options **crédibles**, et qu'il vaut mieux 3 bonnes options que 4 dont une absurde.
- **Trop de « savoir », pas assez de « savoir-faire »** : le message clé de la formation est une **posture** (« formidable quand on s'en sert bien »). Le quiz devrait donc vérifier ce que la personne **ferait**, pas ce qu'elle **sait dire**. Les items à vignette (« vous recevez… que faites-vous ? ») permettent de tester appliquer / analyser / évaluer avec un QCM (Vanderbilt CFT ; Brock University).
- **Pas d'adaptation au niveau ni au public** : aucune balise `<Level>` / `<Audience>` dans le module 14, alors que les modules 02, 03 et 04 en ont. Un public expert s'ennuiera ; un public senior bute sur Q2.
- **Le quiz recycle les mots des slides** : les bonnes réponses reprennent les formules exactes des slides (« prédit la suite la plus probable », « contexte, objectif, format »). On teste la **reconnaissance**, pas la compréhension. Mieux : reformuler, ou faire passer par un cas.

### 1.2 Mécanique d'animation

Ce qui marche :
- **Révélation immédiate avec explication** (`quiz-reveal`) : c'est le point le plus important. Le retour juste après la réponse corrige les fausses croyances que les distracteurs pourraient installer (Butler & Roediger, 2008 ; Butler, 2018).
- **Faible enjeu** (« comptez sur vos doigts ») : c'est la bonne posture pour la récupération en mémoire (Agarwal, retrievalpractice.org).
- **Sondage de score final** : sympathique, et non nominatif.

Ce qui manque :
- **Un vote visible pour tous.** « Comptez sur vos doigts » est privé : le formateur ne sait pas quelle question a fait hésiter. Proposition : **voter avec les doigts** (1 doigt = A, 2 = B, 3 = C, 4 = D), main contre la poitrine, tout le monde révèle en même temps (« 3, 2, 1, montrez »). On voit la répartition d'un coup d'œil, personne ne copie son voisin.
- **Un indice de confiance.** Ajouter « main haute = je suis sûr, main basse = je devine ». Une erreur commise **avec assurance** puis corrigée est mieux retenue que les autres (effet d'hypercorrection, Butterfield & Metcalfe, 2001). C'est aussi exactement la leçon de la formation : l'IA se trompe avec assurance… et nous aussi.
- **Une discussion entre voisins sur 2 ou 3 questions.** Quand la salle est partagée (40-60 %), dire « convainquez votre voisin en 30 secondes », puis revoter (« peer instruction », Mazur). Ne le faire que sur les questions qui partagent la salle.
- **10 secondes, c'est court** pour une question à situation. Compter 20 à 30 secondes, et 8 à 12 minutes au total (le module prévoit 8 min, 10 en demi-journée : passer à 10 et 12).
- **Le sondage de score** gagnerait à être suivi d'une question : « laquelle vous a fait hésiter ? ». C'est le moment où l'on apprend le plus.

### 1.3 Les quiz et sondages en cours de route

Recensement :

| Module | Composant | Nature | Rôle pédagogique |
|---|---|---|---|
| 01 | `WordCollect` évocation, `Poll` baromètre | Représentations, opinion | Miroir (excellent) |
| 02 | `Poll` « l'IA date de quand ? » (hors expert) | Pari / pré-question | Bon : active la curiosité avant la réponse |
| 03 | `Quiz` « comprend-elle ce qu'elle dit ? » | **Rappel** | Le seul vrai quiz de vérification en cours de route |
| 06 | 4 × `Quiz` « humain ou IA ? » + 1 photo | Discrimination perceptive | Très bon moment fort, mais teste l'intuition, pas un réflexe |
| 08 | `Poll` « le vrai, c'était… » | Discrimination | Très bon (demi-journée seulement) |
| 09 | `Poll` « votre métier » | Opinion | Débat |
| 04, 05, 07, 10 | — | — | **Aucun moment de récupération** |

**Diagnostic** : oui, il y en a peu. Surtout, presque tout est de l'**opinion** ou de la **perception**. Or l'effet de test (« testing effect ») vient du fait d'aller **rechercher** une information en mémoire, pas de la relire (Roediger & Karpicke, 2006). Trois leviers simples :

1. **Espacer** : revenir sur une notion 20-30 min après l'avoir vue (début du module suivant), plutôt que juste après.
2. **Pré-questionner** : poser la question **avant** le contenu (comme le fait déjà le sondage « date de l'IA »). Même une mauvaise réponse prépare à mieux retenir l'explication qui suit (Richland, Kornell & Kao, 2009).
3. **Faire produire** au moins une fois (citer de mémoire 3 réflexes), pas seulement reconnaître : le rappel libre profite plus que le QCM.

Le module 07 (arnaques) est le plus important pour la vie réelle des participants, et c'est celui où personne n'est interrogé : les `ScamCard` se lisent à voix haute (« vous auriez cliqué ? »), mais ne se jouent pas.

### 1.4 Points techniques à connaître pour la réécriture

- `Quiz` n'accepte **qu'une seule bonne réponse** (`answer` = index à partir de 0). Pas de question à plusieurs réponses justes.
- Les options servent de `key` React : **deux options ne doivent jamais avoir le même texte**.
- `Quiz` accepte un **enfant** (`children`) affiché comme « stimulus » au-dessus des options (déjà utilisé au module 06). C'est idéal pour afficher le **message reçu** (SMS, appel) d'une question à situation.
- Dans les attributs `question="…"`, éviter les guillemets droits `"` : utiliser « … ».
- ⚠️ **ADR-014** : le pilote doit être **converti au format canvas JSON** (étape E5). Le code MDX ci-dessous est prêt à coller dans le module 14 actuel ; il faudra le reprendre dans la conversion (bloc interactif « quiz » de l'éditeur, étape E3). À coordonner pour ne pas faire le travail deux fois.

---

## 2. Quiz réécrits

### 2.1 Principes appliqués

- **10 situations du quotidien**, une par compétence clé de la formation (vérifier, protéger ses données, déjouer une arnaque, bien demander, repérer un biais, comprendre le fonctionnement, juger une image, garder la main, choisir quand utiliser l'IA).
- **Bonne réponse répartie** : A ×2, B ×2, C ×3, D ×3 dans la version de base ; même logique en expert.
- **Distracteurs = vraies idées reçues** entendues en formation (« je lui demande si elle est sûre », « je demande à une autre IA », « le mode navigation privée suffit », « je zoome sur les mains »), de longueur comparable à la bonne réponse.
- **Explication = le réflexe**, en une ou deux phrases, pour que la correction soit elle-même un apprentissage.
- **Variantes** : `<Level not="expert">` (découverte et intermédiaire) et `<Level is="expert">`. Les variantes par public passent par `<Audience>` quand c'est utile (exemples en Q2 et Q9).
- Une courte note orateur par question : le piège à commenter.

### 2.2 Code MDX du nouveau module 14

Remplacement proposé pour les slides `Quiz` du module 14 (la slide de titre et la slide de score restent ; mettre à jour les notes de la slide de titre pour la mécanique « doigts + confiance »).

```mdx
---
title: Quiz final
kind: quiz
duration: 10
durations:
  demi-journee: 12
---

<Slide layout="title" kicker="Quiz final">

<p className="s-title-xl">10 situations<span className="text-accent">.</span></p>

<p className="s-lead">Que feriez-vous, vraiment ?</p>

<Notes>

**Mécanique (30 s à expliquer)** :

- 1 doigt = A, 2 = B, 3 = C, 4 = D. Main contre la poitrine, puis « 3, 2, 1, montrez ! » : tout le monde en même temps.
- Main **haute** = « je suis sûr », main **basse** = « je devine ».
- Chacun compte ses bonnes réponses.
- Si la salle est partagée : « convainquez votre voisin en 30 secondes », puis on revote.

Laisser 20 à 30 secondes par question. Commenter surtout les erreurs **faites avec assurance** : c'est la leçon du jour (l'IA aussi se trompe avec assurance).

</Notes>

</Slide>

{/* ---------- Q1 · Vérifier une source ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 1 / 10" question="Pour un dossier, l'IA vous donne un chiffre précis et cite « un article du Monde de mars 2023 ». Que faites-vous ?" options={["Je le reprends : elle a cité sa source", "Je lui demande si elle est vraiment sûre", "Je retrouve l'article moi-même et je vérifie le chiffre", "Je pose la question à une autre IA pour comparer"]} answer={2} explanation="Une IA peut inventer une source qui a l'air vraie. Lui demander « es-tu sûre ? » ou interroger une autre IA ne prouve rien : seule la source elle-même fait foi." />
<Notes>Piège n°1 : « je lui demande si elle est sûre » (elle confirme souvent son erreur). Piège n°2 : « une autre IA » (elles ont appris sur les mêmes textes et peuvent se tromper pareil).</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 1 / 10" question="Votre assistant, avec la recherche web activée, répond en citant trois liens cliquables. Que vérifiez-vous ?" options={["Rien : les liens prouvent que la source existe", "Que les liens s'ouvrent bien", "Que chaque page contient vraiment l'information citée", "Que les sites sont des médias connus"]} answer={2} explanation="Avec la recherche web, les sources existent plus souvent… mais l'IA peut mal résumer, mélanger deux pages ou attribuer une phrase au mauvais lien. On lit le passage, pas seulement le titre." />
</Slide>
</Level>

{/* ---------- Q2 · Protéger ses données ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 2 / 10" question="Vous voulez qu'une IA vous aide à comprendre un courrier de votre banque. Que faites-vous ?" options={["Je recopie le texte en retirant mon nom, mon adresse et mes numéros de compte", "Je prends le courrier en photo et je l'envoie tel quel", "Je passe en navigation privée : rien ne sera conservé", "J'y renonce : c'est interdit d'utiliser l'IA pour ça"]} answer={0} explanation="On peut tout à fait s'en servir, à condition d'enlever ce qui vous identifie. La navigation privée n'efface que l'historique de votre ordinateur, pas ce que reçoit le service en ligne." />
<Notes>

<Audience is={["seniors"]}>Variante orale : remplacer « courrier de votre banque » par « courrier de votre caisse de retraite ».</Audience>
<Audience is={["jeunes"]}>Variante orale : « votre contrat de location » ou « un mail de votre école ».</Audience>

Piège : la navigation privée. Idée reçue très répandue.

</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 2 / 10" question="Un client vous envoie un contrat confidentiel à résumer d'ici ce soir. Votre entreprise n'a pas d'outil IA validé. Que faites-vous ?" options={["Je le colle dans un assistant grand public après avoir désactivé l'historique", "Je le résume moi-même, ou je demande à mon entreprise quel outil est autorisé", "Je l'utilise sur mon compte personnel, hors du réseau de l'entreprise", "Je retire le nom du client, le reste peut passer"]} answer={1} explanation="Désactiver l'historique ne fait pas de l'outil un service validé pour des données confidentielles, et le compte personnel aggrave le risque. Un contrat reste identifiable sans le nom du client." />
</Slide>
</Level>

{/* ---------- Q3 · Le faux SMS ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 3 / 10" question="Vous attendez justement un colis. Ce SMS arrive. Que faites-vous ?" options={["Je clique pour voir, mais je ne paie rien", "Je réponds STOP pour ne plus être dérangé", "Je paie : 1,99 €, ce n'est pas un gros risque", "Je ne clique pas, je vérifie sur l'appli du transporteur et je transfère le SMS au 33700"]} answer={3} explanation="Cliquer suffit parfois à se faire piéger, répondre confirme que votre numéro est actif, et les 1,99 € servent à voler votre carte. Le 33700 est le service gratuit de signalement des SMS frauduleux.">
<blockquote>« Votre colis n'a pas pu être livré (adresse incomplète). Frais de re-livraison : 1,99 €. Réglez sous 24 h : colis-relivraison.info »</blockquote>
</Quiz>
<Notes>Piège : « je clique pour voir ». Rappeler qu'on vérifie toujours par l'appli ou le site du transporteur, jamais par le lien reçu.</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 3 / 10" question="Un mail de votre directrice, sans faute, avec sa signature habituelle, vous demande d'acheter discrètement 10 cartes cadeaux pour un client. Que faites-vous ?" options={["Je réponds au mail pour lui demander confirmation", "J'achète : le ton et la signature sont les siens", "Je vérifie que l'adresse de l'expéditeur est la bonne", "Je l'appelle sur son numéro habituel avant toute action"]} answer={3} explanation="Répondre au mail, c'est répondre à l'escroc. Une adresse peut être usurpée ou très ressemblante. Avec l'IA, le style se copie parfaitement : seul un autre canal, que vous choisissez, fait foi." />
</Slide>
</Level>

{/* ---------- Q4 · La voix clonée ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 4 / 10" question="Un proche vous appelle d'un numéro inconnu. C'est bien sa voix, il panique, il a besoin d'argent tout de suite. Que faites-vous ?" options={["Je lui demande une photo de lui pour prouver que c'est bien lui", "Je raccroche et je le rappelle sur son numéro habituel", "J'envoie une petite somme pour l'aider en attendant", "Je reste en ligne et je lui pose des questions sur la famille"]} answer={1} explanation="Une voix se clone avec quelques secondes d'enregistrement, et une photo se fabrique aussi. Les escrocs connaissent souvent des détails trouvés en ligne. Raccrocher et rappeler soi-même, ou demander le mot de passe familial." />
<Notes>Rappeler l'idée du **mot de passe familial** (atelier deepfake). Piège : « je lui pose des questions » : l'émotion et l'urgence sont là pour vous empêcher de réfléchir.</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 4 / 10" question="En visio, votre directeur financier et deux collègues, parfaitement reconnaissables, vous demandent un virement urgent et confidentiel. Que faites-vous ?" options={["Je demande à chacun d'allumer et de bouger sa caméra", "Je raccroche et j'applique la double validation, en joignant moi-même une personne connue", "J'exécute : plusieurs personnes confirment, c'est fiable", "Je demande une confirmation écrite par mail pendant l'appel"]} answer={1} explanation="Cas réel (Arup, Hong Kong, 2024) : tous les participants étaient des deepfakes. Voir et entendre ne prouve plus rien ; un mail demandé pendant l'appel peut venir des mêmes escrocs." />
</Slide>
</Level>

{/* ---------- Q5 · Bien demander ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 5 / 10" question="Vous préparez 4 jours à Lisbonne en mai. Quelle demande donnera la réponse la plus utile ?" options={["« Lisbonne, que faire ? »", "« Tu es le meilleur guide du monde : organise-moi le voyage parfait à Lisbonne. »", "« Nous sommes deux, 70 ans, on marche peu, budget 800 €. Propose un programme jour par jour, sous forme de tableau. »", "« Donne-moi absolument tout ce qu'il faut savoir sur Lisbonne, en détail. »"]} answer={2} explanation="Qui je suis, ce que je veux, mes contraintes, le format attendu. Flatter l'IA ou demander « tout » ne remplace pas le contexte." />
<Notes>

<Audience is={["jeunes"]}>Variante orale : « Nous sommes trois étudiants, budget 250 € tout compris, on aime sortir le soir. »</Audience>
<Audience is={["actifs", "managers", "dirigeants"]}>Variante orale : un séminaire d'équipe de 2 jours.</Audience>

</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 5 / 10" question="La première réponse de l'IA est moyenne, trop générale. Quelle est la meilleure suite ?" options={["Reposer exactement la même question jusqu'à tomber sur une meilleure réponse", "Écrire « mieux que ça » sans rien ajouter", "Donner un exemple de ce que j'attends et lui demander de me poser d'abord ses questions", "Recommencer une nouvelle conversation en anglais"]} answer={2} explanation="On itère en ajoutant de l'information : un exemple, des critères, des contraintes. Lui demander de poser ses questions fait remonter le contexte qui manque." />
</Slide>
</Level>

{/* ---------- Q6 · Le biais ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 6 / 10" question="Vous demandez à une IA l'image d'« un médecin » pour une affiche. Elle propose 4 hommes d'âge mûr en blouse. Pourquoi ?" options={["Elle reproduit les stéréotypes présents dans les images sur lesquelles elle a appris", "Ses développeurs l'ont programmée ainsi, volontairement", "Elle montre la réalité : la plupart des médecins sont des hommes", "C'est un bug qui sera corrigé à la prochaine mise à jour"]} answer={0} explanation="Elle reproduit, et parfois amplifie, les stéréotypes de ses données. En France, les femmes sont aujourd'hui majoritaires parmi les médecins en activité de moins de 60 ans : l'image n'est pas « la réalité »." />
<Notes>⚠️ Vérifier le chiffre DREES le plus récent avant la session (part des femmes parmi les médecins par tranche d'âge). Réflexe à faire dire : « je précise ma demande » (une médecin, des âges variés…).</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 6 / 10" question="Votre service RH veut qu'une IA présélectionne les candidatures à partir des recrutements réussis des 10 dernières années. Quel est le premier risque ?" options={["Elle reproduit les profils recrutés hier, y compris leurs biais", "Elle sera trop lente pour un gros volume", "Elle refusera de lire certains formats de CV", "Elle coûtera plus cher qu'un recruteur"]} answer={0} explanation="Apprendre sur le passé, c'est reproduire le passé. Le recrutement est aussi un usage classé « à haut risque » par l'AI Act : supervision humaine et contrôle des biais sont attendus." />
</Slide>
</Level>

{/* ---------- Q7 · Comprendre le fonctionnement ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 7 / 10" question="Vous posez deux fois la même question et obtenez deux réponses différentes. Pourquoi ?" options={["La première était fausse et elle s'est corrigée", "Elle a cherché de nouvelles informations entre-temps", "Quelqu'un a modifié la réponse dans son système", "Elle écrit la suite la plus probable, avec une part de hasard à chaque fois"]} answer={3} explanation="Elle ne va pas chercher « la » réponse : elle la fabrique, morceau par morceau, en tirant parmi les suites probables. D'où des réponses différentes… et l'intérêt de vérifier." />
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 7 / 10" question="Après une très longue conversation, l'IA ne respecte plus la consigne que vous aviez donnée au début. L'explication la plus probable ?" options={["Elle s'est lassée de la consigne", "Elle a été mise à jour pendant la conversation", "Elle a jugé la consigne contradictoire", "La consigne est trop loin dans le contexte : elle n'est plus bien prise en compte"]} answer={3} explanation="Le contexte est limité, et même à l'intérieur, les informations lointaines pèsent moins. Réflexe : rappeler la consigne, ou repartir d'une conversation propre avec un résumé." />
</Slide>
</Level>

{/* ---------- Q8 · L'image virale ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 8 / 10" question="Sur le groupe de la famille, quelqu'un partage une photo impressionnante d'une inondation à Paris. Avant de la transférer, que faites-vous ?" options={["Je zoome sur les détails : si tout est net, c'est une vraie photo", "Je regarde si un média fiable en parle, ou je fais une recherche par image", "Je demande à une IA si l'image a été générée", "Je la transfère : si c'est faux, quelqu'un le dira"]} answer={1} explanation="Les images générées sont de plus en plus nettes, et les détecteurs d'IA se trompent souvent. Le bon réflexe : chercher qui d'autre la montre (Google Lens, recherche d'image inversée, médias)." />
<Notes>Montrer comment faire une recherche par image sur son téléphone (appui long sur l'image, ou Google Lens).</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 8 / 10" question="Un détecteur en ligne affirme qu'un texte d'élève est « écrit par IA à 92 % ». Que conclure ?" options={["Il faut sanctionner : 92 %, c'est très élevé", "C'est un indice faible : ces outils se trompent souvent, surtout sur les textes simples ou d'auteurs non natifs", "Il faut passer le texte dans deux autres détecteurs", "Le texte est forcément copié sur internet"]} answer={1} explanation="Les détecteurs de texte IA ont des taux d'erreur élevés et pénalisent davantage certains profils. On s'appuie sur un échange avec l'élève, pas sur un score." />
</Slide>
</Level>

{/* ---------- Q9 · Garder la main ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 9 / 10" question="Un ado fait tous ses devoirs de rédaction avec l'IA. Ses notes sont bonnes. Quelle est la meilleure réaction ?" options={["Laisser faire : c'est l'outil de son époque", "Interdire l'IA à la maison", "L'inviter à écrire d'abord seul, puis à demander à l'IA de critiquer son texte", "Vérifier ses devoirs avec un détecteur d'IA"]} answer={2} explanation="L'IA aide quand on garde la main : faire d'abord, puis s'en servir comme relecteur ou contradicteur. Sinon, on perd justement ce que le devoir devait entraîner." />
<Notes>

<Audience is={["actifs", "managers", "dirigeants"]}>Variante orale : « Un collègue rédige tous ses comptes rendus avec l'IA et ne les relit plus. »</Audience>
<Audience is={["jeunes"]}>Variante orale : « Vous rédigez tous vos devoirs avec l'IA. Vos notes sont bonnes. Que risquez-vous à l'examen ? »</Audience>

</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 9 / 10" question="Votre équipe produit tous ses comptes rendus avec l'IA. Personne ne les relit plus. Quelle règle poser en premier ?" options={["Interdire l'IA pour les comptes rendus", "Payer un outil plus performant", "Laisser faire tant que personne ne se plaint", "Un humain relit et signe chaque compte rendu qui engage l'équipe"]} answer={3} explanation="C'est la personne qui signe qui répond du contenu. La relecture garde la qualité… et la compétence de synthèse dans l'équipe." />
</Slide>
</Level>

{/* ---------- Q10 · Est-ce une bonne tâche pour l'IA ? ---------- */}

<Level not="expert">
<Slide>
<Quiz label="Question 10 / 10" question="Laquelle de ces tâches pouvez-vous confier sans crainte à une IA, en relisant le résultat ?" options={["Savoir si un champignon que j'ai cueilli est comestible, d'après une photo", "Connaître l'heure exacte du dernier train ce soir", "Calculer le montant exact de mes impôts", "Reformuler ma lettre de réclamation pour qu'elle soit claire et polie"]} answer={3} explanation="Elle excelle avec les mots. Pour la santé, la sécurité, l'argent ou une information en temps réel, une erreur coûte cher : on s'adresse à la source officielle ou à un professionnel." />
<Notes>Bon pont vers le Kit : « l'IA, utile pour moi ? ». Faire dire à la salle **une** tâche qu'elle va essayer cette semaine.</Notes>
</Slide>
</Level>

<Level is="expert">
<Slide>
<Quiz label="Question 10 / 10" question="Vous pouvez confier une seule tâche à un agent IA qui agit seul. Laquelle est la plus raisonnable ?" options={["Payer les factures fournisseurs à échéance", "Répondre directement aux réclamations clients", "Modifier les prix du site selon la concurrence", "Préparer une veille hebdomadaire que vous relisez avant diffusion"]} answer={3} explanation="Plus l'action est irréversible ou engage l'entreprise, plus il faut un humain dans la boucle. On délègue d'abord ce qui est réversible et relu." />
</Slide>
</Level>

<Slide kicker="Résultat">

# Combien de bonnes réponses ?

<Poll id="score" options={["0 à 4", "5 à 7", "8 à 10"]} />

<Notes>

Féliciter le groupe. Puis : **« Laquelle vous a fait hésiter ? »** Revenir dessus en 1 minute. Et : « qui s'est trompé en étant sûr de lui ? » (c'est normal, et c'est la leçon du jour).

</Notes>

</Slide>
```

> Note sur la Q3 de base : le message reçu est passé en `children` (stimulus), et l'explication reste en attribut `explanation` (le composant n'affiche que cet attribut à la révélation).

Répartition des bonnes réponses : base C, A, D, B, C, A, D, B, C, D ; expert C, B, D, B, C, A, D, B, D, D. Pour l'expert, permuter éventuellement Q10 (option D → A) afin d'éviter trois D en fin de série.

### 2.3 Format 1h : un mini-quiz de 3 questions

Le format 1h (`01, 03, 06, 07, 10, 11, 12, 16`) n'a ni quiz, ni défi, ni avis. Proposition : un module `14-quiz-final` avec une variante courte (`durations: 1h: 4`), ou trois questions intégrées en fin de module 11 : **Q1 (source), Q3 (SMS), Q4 (voix)**, les trois qui protègent le plus. Et ajouter **13** (défi, 2 min) et **15** (avis, 2 min) au format 1h, quitte à raccourcir 06. À valider par le formateur.

### 2.4 Cinq micro-quiz en cours de route

| # | Où | Type | Question | Réponse | Pourquoi ici |
|---|---|---|---|---|---|
| M1 | **Fin de 02**, après « Une famille, cinq façons de faire » | Classement (QCM) | « Le GPS qui prévoit votre heure d'arrivée, c'est… » A. de l'IA générative · B. de l'IA qui apprend et prédit, sans rien créer · C. pas de l'IA du tout | B | Vérifie la différence « reconnaître/prédire » vs « créer », avant d'entrer dans le fonctionnement |
| M2 | **Début de 06**, avant « Les hallucinations » | Pré-question (pari) | « Vous demandez à une IA la biographie de votre voisin, inconnu sur internet. Que se passe-t-il le plus souvent ? » A. Elle répond qu'elle ne sait pas · B. Elle invente une biographie crédible · C. Elle cherche dans les registres officiels | B (souvent ; les assistants récents refusent parfois : le dire) | Effet de pré-question : on retient mieux l'explication qui suit |
| M3 | **Fin de 04**, après « Concrètement, pour vous » | Tri oral « Oui / Oui mais je vérifie / Non » | 1) Trouver des idées de cadeau → Oui · 2) Comprendre un courrier des impôts → Oui mais je vérifie · 3) Savoir si un grain de beauté est grave d'après une photo → Non, médecin | — | Prépare l'auto-diagnostic du Kit ; on apprend à doser |
| M4 | **Module 07, entre l'arnaque n°1 et n°2** | QCM | « Quel indice prouve encore qu'un message vient vraiment de votre banque ? » A. Aucune faute d'orthographe · B. Le logo officiel · C. Il connaît votre nom et vos 4 derniers chiffres · D. Aucun : je rappelle moi-même le numéro au dos de ma carte | D | Ancre le réflexe avant les arnaques plus spectaculaires |
| M5 | **Début de 10**, avant « Cinq réflexes » | **Rappel libre** (production) | « Sans regarder : face à un doute, quels sont nos trois gestes ? » (on s'arrête, on vérifie, on rappelle) | — | Espacement (≈ 20 min après 07) + production plutôt que reconnaissance |

Code pour M1 et M4 :

```mdx
<Slide kicker="Petit quiz">
<Quiz question="Le GPS qui prévoit votre heure d'arrivée, c'est…" options={["De l'IA générative", "De l'IA qui apprend et prédit, sans rien créer", "Pas de l'IA du tout"]} answer={1} explanation="Il prédit le trafic à partir de millions de trajets passés : c'est de l'apprentissage automatique. Il ne crée ni texte ni image." />
</Slide>

<Slide kicker="Petit quiz">
<Quiz question="Quel indice prouve encore qu'un message vient vraiment de votre banque ?" options={["Il n'y a aucune faute d'orthographe", "Le logo officiel est bien là", "Il connaît votre nom et la fin de votre numéro de carte", "Aucun : je rappelle moi-même le numéro au dos de ma carte"]} answer={3} explanation="L'IA écrit sans fautes, un logo se copie, et vos données ont pu fuiter. Seul le canal que vous choisissez vous-même est fiable." />
</Slide>
```

Code pour M5 (rappel libre, réponse révélée avec `Step`) :

```mdx
<Slide kicker="De mémoire">

# Face au doute, nos trois gestes ?

<Step><p className="s-statement">On s'arrête, on vérifie, on rappelle<span className="text-accent">.</span></p></Step>

<Notes>Laisser 30 secondes. Faire dire à voix haute avant de révéler. Si la salle bloque, donner le premier mot.</Notes>

</Slide>
```

---

## 3. Le Kit de démarrage IA (contenu complet)

**Format imprimé** : 1 feuille A4 recto-verso, pliée en deux → **4 pages A5**. La page web contient tout ; l'imprimé en est la version condensée.

**Ton** : chaleureux, concret, sans jargon, tutoiement exclu (vouvoiement comme dans les slides). Le message de fond : **vous avez le droit de conclure que ce n'est pas pour vous**. L'objectif n'est pas de convertir, mais de rendre curieux et lucide.

---

### Page 1 — Couverture et 5 réflexes

> **Building things.** · Formation « Comprendre l'IA générative sans jargon »
>
> # Kit de démarrage IA
>
> *Un outil formidable quand on s'en sert bien, néfaste quand on s'en sert mal. Ce kit vous aide à décider ce que vous voulez en faire.*
>
> [QR code → version en ligne, avec les prompts à copier]

**Les 5 réflexes**

1. **Vérifier** ce qui compte : chiffres, noms, sources, dates. Plus c'est précis, plus on vérifie.
2. **Protéger** ses données : ni mot de passe, ni numéro de carte, ni santé, ni informations sur d'autres personnes sans leur accord. Retirez nom, adresse et numéros avant de coller un document.
3. **Préciser** sa demande : qui je suis, ce que je veux, pour qui, sous quelle forme, avec quel ton.
4. **Garder la main** : c'est vous qui décidez, qui signez et qui payez.
5. **Continuer à faire** par vous-même ce que vous voulez continuer à savoir faire.

> **Face au doute : on s'arrête, on vérifie, on rappelle.**

---

### Page 2 — L'IA, utile pour moi ? (auto-diagnostic)

*Cochez « oui » ou « non ». Pas de bonne réponse : c'est votre situation.*

| # | Question | Si oui, essayez… |
|---|---|---|
| 1 | Vous recevez des **courriers ou documents** difficiles à comprendre (impôts, assurance, contrat, notice) ? | **Comprendre** → prompt 1 |
| 2 | **Écrire** un mail, une lettre, une réclamation vous prend du temps ou vous stresse ? | **Rédiger** → prompts 2 et 3 |
| 3 | Vous organisez des **voyages, sorties, repas** ou des fêtes ? | **Organiser** → prompts 4 et 5 |
| 4 | Avant un **achat** important, vous comparez longtemps sans savoir quoi regarder ? | **Comparer** → prompt 6 |
| 5 | Vous avez un **projet** à la maison : travaux, déco, jardin, rangement ? | **Imaginer** → prompt 7 |
| 6 | Vous aimez **apprendre** : une langue, l'histoire, un logiciel, un loisir ? | **Apprendre** → prompt 8 |
| 7 | Vous gérez un **budget**, des papiers, des démarches et aimeriez y voir plus clair ? | **Structurer** → prompt 9 |
| 8 | Vous recevez souvent des **messages ou appels douteux** ? | **Se protéger** → prompt 10 et page 4 |

**Et deux questions « feu rouge »**

- Comptez-vous demander à l'IA de **décider à votre place** sur votre santé, votre argent ou un sujet juridique ? → **Non.** Elle peut vous aider à **préparer vos questions** pour le médecin, le conseiller, le notaire. Pas à les remplacer.
- Êtes-vous prêt à **relire et vérifier** ce qu'elle produit ? → Si non, mieux vaut ne pas s'en servir pour ce sujet.

**Votre résultat**

- **0 à 2 « oui »** : l'IA n'est pas une obligation. Vous pouvez très bien vous en passer. Gardez surtout les réflexes anti-arnaque (page 4) : ils vous concernent, que vous utilisiez l'IA ou non.
- **3 à 5 « oui »** : commencez par **vos deux premiers « oui »**, un usage par semaine. Notez ce qui vous a fait gagner du temps… ou pas.
- **6 à 8 « oui »** : lancez le **défi 7 jours** (page 3). Puis gardez ce qui vous sert, abandonnez le reste.

---

### Page 3 — 10 demandes prêtes à copier + défi 7 jours

*Remplacez ce qui est entre crochets. Retirez toujours vos nom, adresse, numéros (compte, sécurité sociale, contrat).*

1. **Comprendre un courrier**
   « Voici un courrier que j'ai reçu (j'ai retiré mes informations personnelles) : [texte]. Explique-moi avec des mots simples ce qu'on me demande, avant quelle date, et ce qui se passe si je ne fais rien. Dis-moi ce que tu n'es pas sûr de comprendre. »

2. **Écrire un message délicat**
   « Aide-moi à écrire un message court, poli mais ferme, à [mon propriétaire / un voisin / un service client] pour [le problème], depuis [date]. Je veux obtenir [ce que je veux]. Propose deux versions : une très courte, une plus détaillée. »

3. **Réclamer un remboursement**
   « J'ai acheté [produit] le [date] chez [vendeur]. Problème : [description]. Rédige une réclamation claire, qui rappelle les faits dans l'ordre et demande [remboursement / échange]. Ne cite aucun article de loi que tu n'es pas certain d'exister. »

4. **Préparer un voyage**
   « Nous sommes [qui : nombre, âges, envies, contraintes de marche ou de santé]. Nous partons [où], [combien de jours], en [mois], budget [montant] hors transport. Propose un programme jour par jour, en tableau, avec une option si il pleut. Indique ce que je dois vérifier moi-même (horaires, prix, réservations). »

5. **Cuisiner avec ce qu'il reste**
   « J'ai dans mon frigo : [liste]. Nous sommes [nombre], [contraintes : sans gluten, enfants…]. Propose 3 recettes de moins de 30 minutes, avec les étapes. »

6. **Comparer deux produits**
   « J'hésite entre [produit A] et [produit B] (voici leurs fiches : [coller]). Mes critères, par ordre d'importance : [ex. bruit, autonomie, prix, réparabilité]. Fais un tableau comparatif, puis dis-moi les questions à poser au vendeur. Signale ce que tu ne sais pas ou qui peut avoir changé. »
   *À vérifier : prix et avis du jour. L'IA ne connaît pas toujours les derniers modèles.*

7. **Imaginer une pièce avant travaux** (avec une photo)
   « Voici une photo de ma [salle de bain / cuisine / chambre]. Je veux la rénover avec un budget d'environ [montant]. Propose 3 ambiances, la liste des travaux probables dans l'ordre, et les questions à poser aux artisans. Ne donne pas de prix définitif. »
   *Une photo de chez soi est une donnée personnelle : évitez les documents, visages et adresses visibles. Seul un devis d'artisan fait foi.*

8. **Apprendre quelque chose**
   « Je suis débutant en [sujet]. Explique-moi [notion] comme à quelqu'un de curieux mais qui n'y connaît rien, avec un exemple de la vie courante. Puis pose-moi 3 questions pour vérifier que j'ai compris. »

9. **Y voir clair dans son budget ou ses placements** (sans conseil personnalisé)
   « Explique-moi simplement la différence entre [livret A, assurance vie, PEA… / crédit à taux fixe et variable], sans me recommander de produit. Fais-moi la liste des questions à poser à mon conseiller bancaire pour comparer les offres. »
   ou : « Voici mes grandes catégories de dépenses par mois, en montants arrondis : [liste]. Propose une façon simple de les organiser et 3 pistes d'économies à étudier. »
   *L'IA n'est pas un conseiller financier. Ne donnez jamais vos identifiants ou numéros de compte.*

10. **Repérer une arnaque**
    « J'ai reçu ce message : [texte, sans vos coordonnées]. Quels sont les signaux d'alerte ? Comment vérifier par moi-même s'il est authentique ? »
    *Elle peut aider à repérer les signaux, mais ne vous dira jamais avec certitude qu'un message est sûr. En cas de doute : vous ne cliquez pas, vous contactez l'organisme par son canal habituel.*

**Défi 7 jours — un petit usage par jour, 10 minutes maximum**

| Jour | Défi | Ce que vous observez |
|---|---|---|
| 1 | Demandez-lui de vous expliquer **un sujet que vous connaissez très bien**. | Combien d'erreurs ou d'approximations ? |
| 2 | Faites-vous expliquer **un courrier** (anonymisé). | Est-ce plus clair ? Qu'avez-vous dû vérifier ? |
| 3 | **Recette** avec ce qu'il reste dans le frigo. | Utile ou gadget ? |
| 4 | Préparez une **sortie ou un week-end**. | Qu'est-ce qui était faux ou dépassé (horaires, prix) ? |
| 5 | **Comparez** deux produits que vous envisagez d'acheter. | A-t-elle signalé ce qu'elle ne savait pas ? |
| 6 | Pas d'IA aujourd'hui : **convenez d'un mot de passe familial** avec vos proches. | Tout le monde l'a noté ? |
| 7 | **Bilan** : qu'est-ce que je garde ? qu'est-ce que j'arrête ? Une question que je n'ai jamais osé poser ? Posez-la. | Notez-le ici : …………………… |

---

### Page 4 — Arnaques, outils, questions, pour aller plus loin

**Réflexes anti-arnaque (avec ou sans IA)**

- **Urgence + émotion + argent** = stop. Un vrai proche, une vraie banque peuvent attendre 5 minutes.
- **Une voix, un visage, un logo ne prouvent plus rien.** On raccroche, on rappelle **soi-même** le numéro habituel.
- **Mot de passe familial** : un mot connu de vos proches seulement, à demander en cas d'appel suspect.
- **Ne cliquez pas** sur un lien reçu par SMS ou mail : passez par l'appli ou le site officiel que vous connaissez.
- **Appel silencieux** d'un numéro inconnu : raccrochez sans parler (votre voix peut être enregistrée).
- **Limitez** les vidéos et messages vocaux publics : quelques secondes suffisent pour cloner une voix.

**Où signaler, qui appeler** (vérifié en novembre 2026, à revérifier avant chaque impression)

| Situation | Où | Comment |
|---|---|---|
| **Victime ou doute** sur une arnaque en ligne, un piratage | **17cyber.gouv.fr** | Diagnostic et conseils en ligne, 24h/24. Service de la Police nationale, de la Gendarmerie et de Cybermalveillance.gouv.fr |
| **Danger immédiat** | **17** ou **112** (SMS **114** pour les personnes sourdes, malentendantes ou qui ne peuvent pas parler) | Appel d'urgence |
| **SMS ou appel frauduleux** | **33700** (ou 33700.fr) | Transférez le SMS tel quel au 33700, puis envoyez le numéro de l'expéditeur quand on vous le demande. Gratuit chez les principaux opérateurs |
| **Contenu illicite en ligne** (deepfake sexuel, haine, menaces, pédocriminalité…) | **Pharos** : internet-signalement.gouv.fr | Signalement en ligne, examiné par des policiers et gendarmes |
| **Carte bancaire** compromise | Votre banque, ou le **0 892 705 705** (opposition interbancaire, 24h/24, appel surtaxé) | Faites opposition immédiatement, notez le numéro d'enregistrement |
| **Besoin d'être aidé** après une escroquerie | **116 006** (France Victimes, gratuit, 7j/7, 9h-20h) | Écoute, aide aux démarches, accompagnement |
| **Se renseigner, se protéger** | **cybermalveillance.gouv.fr** | Fiches réflexes gratuites (hameçonnage, faux support…) |

**Les outils gratuits pour commencer**

| Pour… | Outils (version gratuite, compte e-mail souvent demandé) |
|---|---|
| Discuter, écrire, comprendre | **Le Chat** (Mistral, entreprise française), **ChatGPT** (OpenAI), **Gemini** (Google), **Claude** (Anthropic), **Copilot** (Microsoft) |
| Une photo : identifier, traduire, rechercher | **Google Lens** (ou la recherche par image de votre téléphone) |
| Traduire | **DeepL**, **Google Traduction** |
| Parler plutôt qu'écrire | Le **micro** du clavier de votre téléphone, ou le mode vocal des assistants |

*Avant de commencer : dans les réglages, regardez si vos conversations servent à entraîner le modèle, et désactivez-le si vous préférez. Les versions gratuites changent souvent : ce qui est gratuit aujourd'hui peut ne plus l'être demain.*

**Les questions à se poser**

- Avant : *Est-ce que je donnerais cette information à un inconnu ? Qu'est-ce que je risque si la réponse est fausse ?*
- Pendant : *Saurais-je repérer une erreur sur ce sujet ? D'où vient cette information ?*
- Après : *Ai-je vérifié ce qui compte ? Est-ce moi qui ai décidé ?*
- De temps en temps : *Qu'est-ce que je ne sais plus faire sans elle ? Est-ce que ça me va ? Ai-je vraiment besoin d'une image ou d'une vidéo (bien plus coûteuses en énergie qu'un texte) ?*
- Et la plus importante : *Quelle question n'ai-je jamais osé poser à personne ?* (C'est souvent là que l'IA est la plus utile : elle ne juge pas.)

**Pour aller plus loin (gratuit et fiable)**

- **Elements of AI** (elementsofai.fr) : cours en ligne de l'Université d'Helsinki, en français, sans prérequis.
- **Class'Code IAI — « L'intelligence artificielle avec intelligence »** (FUN MOOC, Inria) : 10 h environ, pour tous, de 7 à 107 ans.
- **cybermalveillance.gouv.fr** : fiches réflexes et vidéos.
- **CNIL** (cnil.fr, rubrique intelligence artificielle) : vos droits et vos données.
- **Un conseiller numérique** près de chez vous, souvent dans les **France Services** et les médiathèques : accompagnement gratuit, en personne.

---

### 3.1 Encarts par public (page web : onglets ; imprimé : un encart en page 3 selon la session)

Le site connaît le public de la session (`?public=`). On peut imprimer une version par public en changeant un seul encart, sans multiplier les documents.

| Public | Encart « Pour vous en particulier » | Prompts mis en avant | Avertissement ajouté |
|---|---|---|---|
| **Seniors** | « Préparer ses questions pour le médecin », « Écrire aux petits-enfants et comprendre leurs messages (émojis, abréviations) », « Comprendre une notice de médicament ou d'appareil » | 1, 2, 5, 8, 10 | Arnaques à la voix : mot de passe familial en priorité. Contact d'un **conseiller numérique** mis en avant. |
| **Actifs / managers** | « Préparer une réunion ou un entretien annuel », « Résumer un long fil d'e-mails », « Premier jet de compte rendu » | 2, 4, 6, 8 | **Données de l'entreprise** : utiliser uniquement les outils autorisés par votre employeur. Double validation des virements. |
| **Étudiants / jeunes** | « Réviser : demande-lui de t'interroger », « Préparer un entretien de stage », « Relire une lettre de motivation (sans la lui faire écrire) » | 3, 4, 8, 9 | Règles de ton établissement sur l'IA ; citer quand on s'en sert ; voix et vidéos en ligne = matière à deepfake. |

Prompt spécifique étudiants : « Voici mon cours sur [sujet]. Pose-moi 10 questions, une par une, sans donner la réponse. Corrige-moi après chaque réponse et explique mes erreurs. » (C'est de la récupération en mémoire : la meilleure façon de réviser.)

---

## 4. Diffusion sans backend

Trois canaux, du plus simple au plus complet. Tout est statique (ADR-001 respecté).

### 4.1 La slide finale « à photographier »

À placer **entre 13 (défi) et 14 (quiz)**, ou juste avant 16, et à laisser affichée pendant la pause ou la sortie (le module 16 doit rester la toute dernière slide).

```mdx
<Slide kicker="À emporter">

# Votre kit de démarrage

<Columns>
  <QRCode url="https://<domaine>/formations/ia-generative/kit" label="Le kit complet, avec les demandes à copier" />
  <Points>

  - **Vérifier** ce qui compte
  - **Protéger** ses données
  - **Préciser** sa demande
  - **Garder la main**
  - **Continuer à faire** soi-même

  </Points>
</Columns>

<Notes>« Prenez la slide en photo ou scannez le QR code. » Distribuer l'imprimé en même temps.</Notes>

</Slide>
```

⚠️ Le nom de domaine n'est pas encore fixé (PRD, questions ouvertes). Tant qu'il ne l'est pas, le QR code ne peut pas être imprimé définitivement.

### 4.2 La page `/formations/ia-generative/kit`

**Implémentation suggérée** (à valider, plan avant code) :
- route statique `app/formations/[slug]/kit/page.tsx`, générée seulement pour les formations qui ont un fichier `content/formations/<slug>/kit.mdx` (contenu en MDX, validé par Velite comme le reste) ;
- paramètre facultatif `?public=seniors|actifs|jeunes` pour l'encart, lu côté client, **avec un contenu générique par défaut** (le QR imprimé peut pointer vers `…/kit?public=seniors` pour une session seniors) ;
- composant `CopyPrompt` (bouton « Copier » par prompt, `navigator.clipboard`, aucune donnée envoyée) ;
- auto-diagnostic **calculé dans le navigateur** (cases à cocher → résultat), rien n'est stocké ni envoyé ;
- cases du défi 7 jours cochables, mémorisées en `localStorage` (même mécanisme que « ma liste »), avec `try/catch` ;
- **feuille de style d'impression** (`@media print`) qui force le thème clair, masque la navigation et les boutons, met en page en 4 pages A5 / 2 pages A4 : c'est elle qui produit le **PDF** (« Imprimer → Enregistrer en PDF »). Pas besoin de générer un PDF à part ; on peut en déposer un dans `public/` pour l'envoi par mail.

**Structure de la page**

1. **En-tête** : sur-titre « Formation · Comprendre l'IA générative » ; titre « Kit de démarrage IA » (point orange) ; phrase-message ; boutons « Imprimer / PDF » et « Partager » (Web Share API, repli : copier le lien).
2. **Les 5 réflexes** (cartes, révélation non nécessaire).
3. **L'IA, utile pour moi ?** : les 8 questions + 2 « feux rouges », résultat calculé qui fait défiler vers les prompts correspondants.
4. **10 demandes prêtes à copier** : regroupées par famille (Comprendre, Rédiger, Organiser, Comparer, Imaginer, Apprendre, Structurer, Se protéger), chacune avec « Copier » et une ligne « À vérifier ».
5. **Défi 7 jours** : liste cochable.
6. **Se protéger des arnaques** : réflexes + tableau « où signaler » (liens cliquables, numéros en `tel:`).
7. **Outils gratuits** : tableau, avec la date de dernière vérification.
8. **Questions à se poser**.
9. **Pour aller plus loin**.
10. **Pied de page** : « Kit mis à jour le … », contact du formateur, lien vers la formation.

**DA** : sur-titres Inter majuscules, titres Poppins 800, **orange uniquement en ponctuation** (point final des titres, puces, bouton CTA « Copier » au focus), jamais en aplat ; pas de texte orange ni cyan sur fond clair (DA.md) ; liens en `var(--link)` ; tableau « où signaler » en `bg-surface` avec bordure `var(--border)`. Vérifier light **et** dark. À l'impression : forcer le light, noir sur blanc, QR code en noir.

### 4.3 L'imprimé

- A4 recto-verso plié = 4 pages A5, imprimé depuis la page web.
- Une **version par public** = un encart différent, même fichier.
- **Date de mise à jour** imprimée en pied de page : les numéros, outils et offres gratuites bougent. Revérifier le tableau « où signaler » avant chaque série d'impressions.

---

## 5. Effet miroir et avis

### 5.1 Ce qui existe

- Début : nuage de mots (`evocation`) + baromètre « Peur / Partagé / Envie ».
- Fin : relecture du nuage + baromètre comparé (`compareTo`). C'est **très bien conçu** : simple, visuel, et le formateur commente l'évolution sans juger.
- Avis : « Peu utile / Utile / Très utile » + QR code vers un formulaire externe (lien encore à configurer) + un mot.

### 5.2 Limites

- Le baromètre mélange deux choses : **l'émotion** (peur) et **l'intention** (envie de s'en servir). On peut avoir peur **et** envie. Le passage de « peur » à « partagé » est d'ailleurs commenté comme un progrès dans les notes : c'est juste, mais on ne sait pas ce qui a bougé.
- Rien ne mesure les **objectifs** de la formation : se sentir capable de repérer un faux, savoir à quoi l'IA peut servir pour soi.
- « Utile » est une mesure de satisfaction très peu informative (presque tout le monde vote « utile »).

### 5.3 Propositions

**A. Un deuxième baromètre, sur la confiance** (début et fin, même mécanique `Poll` + `compareTo`) :

> « Aujourd'hui, face à une vidéo ou un appel suspect, je me sens capable de repérer un faux… »
> Pas du tout · Un peu · Plutôt · Tout à fait

C'est la mesure la plus directement liée aux modules 06, 07 et 08. Attendu : ça monte… mais une salle qui passe à « tout à fait » doit être tempérée (« personne ne repère tout : c'est le réflexe de vérifier qui protège »).

**B. Séparer peur et envie à la fin** (deux mains levées, deux décomptes) :
- « Qui a **moins peur** qu'au début ? »
- « Qui a **envie d'essayer** quelque chose cette semaine ? »

**C. Relier miroir et action** : après le nuage de mots final, demander « **un mot pour ce que vous allez essayer** » (nouveau `WordCollect id="intention"`). Il nourrit la conclusion et le défi.

**D. Avis à main levée : remplacer « cette séance vous a été… » par deux questions plus utiles**

1. « Diriez-vous à un proche de suivre cette formation ? » Non · Peut-être · Oui (intention de recommandation : plus discriminant que l'utilité).
2. « Le rythme était… » Trop lent · Juste · Trop rapide (directement actionnable par le formateur).

**E. Formulaire détaillé (QR code, 1 minute, 6 questions max)** : à créer dans un outil externe (Tally, Google Forms) ; à configurer dans `15-avis.mdx` (`url=`).

1. Avant la séance, l'IA vous faisait plutôt : peur / partagé / envie. Et maintenant ? (deux échelles)
2. Ce que vous avez appris de plus utile : …… (texte libre)
3. Un moment à garder absolument : accroche · démos en direct · humain ou IA · arnaques · atelier deepfake · quiz · kit
4. Un moment à raccourcir ou retirer : (même liste)
5. Allez-vous essayer l'une des 10 demandes du kit cette semaine ? Oui, laquelle : …… / Non, pourquoi : ……
6. Une question restée sans réponse : …… (alimente la FAQ du kit et les prochaines sessions)

Pas de nom, pas d'e-mail demandés (ou facultatif, uniquement pour être recontacté).

**F. Mesurer l'évolution dans le temps (sans backend)** : le formateur note après chaque session les décomptes des baromètres (début/fin) dans un tableau (`docs/formations/ia-generative/sessions.md` ou un tableur). Après 5 sessions, on sait quelles salles bougent et quels modules y contribuent. Le stockage navigateur actuel des sondages est perdu d'un poste à l'autre : prévoir un bouton « exporter les résultats de la session » (JSON ou texte à copier) serait utile, à discuter.

---

## 6. Incohérences et points à trancher par le porteur de projet

1. **Format 1h** sans quiz, sans défi, sans avis (`index.mdx`), alors que le PRD et le CONTENT_MODEL présentent le miroir et l'avis comme des marqueurs de la formation. → Ajouter 13 et 15 (et un mini-quiz) au format 1h ?
2. **Kit et page `/kit`** : nouveau périmètre (le PRD v0.4 ne parle que d'un « récap après la session » pour le participant, « plus tard », et l'export PDF est une question ouverte). → **Proposer un PRD v0.5** : « support à emporter : page statique par formation, imprimable, QR code en fin de session ». ADR à écrire si validé.
3. **Conversion au format canvas (ADR-014, E5)** : le code MDX proposé ici devra être repris dans le bloc « quiz » de l'éditeur. → Réécrire le quiz **avant** ou **après** la conversion ?
4. **Le composant `Quiz` n'affiche que `explanation`** : en présence d'un stimulus (`children`), il faut quand même passer `explanation`. Rien de bloquant, à documenter dans CONTENT_MODEL.
5. **Nom de domaine** non fixé : bloque l'impression du QR code du kit et du formulaire d'avis.
6. **Q8 actuelle (WEF)** : chiffre de janvier 2025 ; s'il est conservé quelque part, le mettre à jour (nouvelle édition du rapport « Future of Jobs » éventuellement parue) et le marquer `draft` comme les autres chiffres.
7. **Chiffres « à vérifier » dans le nouveau quiz** : part des femmes parmi les médecins (DREES), statut « haut risque » du recrutement dans l'AI Act (annexe III), fiabilité des détecteurs de texte IA. À valider avant la session, comme les autres sources du support.
8. **Numéro Info Escroqueries (0 805 805 817)** : volontairement **non retenu** dans le kit. Plusieurs témoignages publics signalent qu'il est difficile à joindre, et une réponse officielle indique que la ligne ne serait plus suivie ; 17Cyber est désormais le point d'entrée. À revérifier si on souhaite le citer.

---

## 7. Sources

**Évaluation, QCM et récupération en mémoire**

- Roediger, H. L. & Karpicke, J. D. (2006). *Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention.* Psychological Science, 17(3), 249-255. [PDF](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf)
- Butler, A. C. (2018). *Multiple-choice testing in education: Are the best practices for assessment also good for learning?* Journal of Applied Research in Memory and Cognition, 7(3), 323-331. [Fiche](https://profiles.wustl.edu/en/publications/multiple-choice-testing-in-education-are-the-best-practices-for-a/) · [Billet de l'auteur, The Learning Scientists](https://www.learningscientists.org/blog/2017/10/10-1) · [Synthèse BPS Research Digest](https://www.bps.org.uk/research-digest/optimum-way-compile-multiple-choice-test-according-psychology-research)
- Butler, A. C. & Roediger, H. L. (2008). *Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing.* Memory & Cognition. [PDF](https://mrbartonmaths.com/resourcesnew/8.%20Research/Formative%20Assessment/Feedback%20enhances%20the%20positive%20effects%20and%20reduces.pdf)
- Haladyna, T. M., Downing, S. M. & Rodriguez, M. C. (2002). *A Review of Multiple-Choice Item-Writing Guidelines for Classroom Assessment.* Applied Measurement in Education, 15(3), 309-333. [Fiche](https://experts.umn.edu/en/publications/a-review-of-multiple-choice-item-writing-guidelines-for-classroom/) · [Liste des règles](https://cpl.health.unm.edu/AssetListing/Writing-Questions-for-Learning-and-Assessment-2573/Rules-for-Multiple-Choice-Items-Haladyna-et-al-2002-5943)
- Washington University CTL, *Designing Better Multiple-Choice Questions.* [Lien](https://ctl.wustl.edu/designing_multiple_choice_questions/)
- Vanderbilt Center for Teaching, *Test-enhanced learning* et guide sur les QCM d'ordre supérieur. [Lien](https://cft.vanderbilt.edu/?p=22452) · [Lien](https://cft.vanderbilt.edu/?p=40325)
- Brock University, *Assessing Higher-Order Thinking with MCQs.* [Lien](https://brocku.ca/pedagogical-innovation/resources/assessing-higher-order-thinking-with-multiple-choice-questions-mcqs/)
- Références citées de mémoire, non revérifiées en ligne pour ce rapport : Anderson & Krathwohl (2001), taxonomie de Bloom révisée ; Butterfield & Metcalfe (2001), effet d'hypercorrection ; Richland, Kornell & Kao (2009), effet de pré-question ; Mazur (1997), *Peer Instruction* ; retrievalpractice.org (P. Agarwal).

**Signalement et aide aux victimes (vérifiés le 11 novembre 2026)**

- 17Cyber : [17cyber.gouv.fr](https://17cyber.gouv.fr/) · [info.gouv.fr — guichet unique](https://www.info.gouv.fr/actualite/17cyber-gouv-fr-le-guichet-unique-pour-les-victimes-de-cybermalveillance) · [Gendarmerie](https://www.gendarmerie.interieur.gouv.fr/gendelus/cybermenaces/17-cyber-identifie-les-cybermenaces) · [Banque des Territoires](https://www.banquedesterritoires.fr/le-17-cyber-devient-la-marque-du-gip-cybermalveillance). Service en ligne (pas de numéro dédié) ; en urgence 17 / 112 / SMS 114.
- Cybermalveillance.gouv.fr : [fiche réflexe hameçonnage (2026)](https://www.cybermalveillance.gouv.fr/medias/2026/02/260129_FicheReflexe_Hameconnage.pdf) · [impots.gouv.fr](https://www.impots.gouv.fr/comment-reagir-en-cas-darnaque-ou-dutilisation-frauduleuse-de-vos-donnees-personnelles)
- 33700 : [DGCCRF](https://www.economie.gouv.fr/dgccrf/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros-frauduleux) · [CNIL](https://www.cnil.fr/fr/cnil-direct/question/comment-lutter-contre-les-spams-par-sms-ou-mms)
- Pharos : [justice.fr — signaler un contenu illégal](https://www.justice.fr/fiche/signaler-contenu-illegal-publie-internet) · [Gendarmerie](https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2020/la-plateforme-pharos-renforcee-pour-mieux-lutter-contre-la-cybercriminalite)
- 116 006 : [justice.fr](https://www.justice.fr/je-suis-victime/116006) · [ministère de la Justice](https://www.justice.gouv.fr/actualites/espace-presse/lancement-du-nouveau-numero-france-victimes)
- Opposition carte 0 892 705 705 : [Banque de France](https://www.banque-france.fr/fr/a-votre-service/particuliers/mieux-connaitre-moyens-paiement/carte-paiement) · [Les clés de la banque](https://www.lesclesdelabanque.com/particulier/opposition-carte-bancaire/)
- Info Escroqueries (non retenu) : [justice.fr](https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie) · [témoignages Services Publics +](https://www.plus.transformation.gouv.fr/experiences/6193351_info-escroqueries-injoignable)

**Ressources « pour aller plus loin »**

- Elements of AI, version française : [Sorbonne Université](https://lettres.sorbonne-universite.fr/en/news/french-version-elements-ai-platform-launched)
- Class'Code IAI (FUN MOOC, Inria) : [France Num](https://www.francenum.gouv.fr/formations/decouvrir-et-comprendre-lintelligence-artificielle-avec-le-mooc-classcode-iai)
- Non revérifiés pour ce rapport : rubrique IA de cnil.fr ; réseau des conseillers numériques / France Services.
