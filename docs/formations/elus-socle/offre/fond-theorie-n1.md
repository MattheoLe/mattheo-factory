# Fond de la théorie — N1 « L'IA au quotidien » (7 h)

Public : élus locaux seniors, débutants. Univers fictif commun : la commune de **Valmont-sur-Aure** (maire : Mme Hélène Marchand ; services : accueil, état civil, voirie, école, culture ; bulletin municipal « Le Valmontois »). Tous les noms sont inventés.

Règles de rédaction : français simple, une analogie avant toute notion technique, aucun chiffre ni date non sûrs. Tout ce qui est marqué **(à vérifier)** doit être contrôlé avant d'être dit en séance. Les démos sont à tester la veille avec l'outil réellement utilisé (les réponses varient d'un essai à l'autre : c'est normal, et c'est un bon moment pédagogique).

Sommaire des séquences théoriques : 1 C'est quoi l'IA · 2 Comment elle fonctionne, en images · 3 Ce qu'elle fait bien, où elle se trompe · 4 Sorties multimodales · 5 Vos données : 3 règles d'or · 6 Arnaques, deepfakes, fausses images · 7 Ce qui arrive.

---

## Glossaire illustré (15 mots)

| # | Mot | Définition en une phrase | Image mentale |
|---|---|---|---|
| 1 | Intelligence artificielle (IA) | Un programme qui accomplit une tâche qu'on croyait réservée aux humains, comme repérer un courrier indésirable ou rédiger un texte. | Un stagiaire très rapide, qui ne dort jamais mais ne connaît pas votre commune. |
| 2 | Algorithme | Une suite d'instructions que suit un ordinateur, comme une recette de cuisine. | La recette de la ratatouille de la fête communale : mêmes étapes, même plat. |
| 3 | Apprentissage automatique | Au lieu de lui écrire les règles, on lui montre des exemples et il trouve seul les règles. | Un enfant qui apprend à reconnaître un chien en en voyant cent, sans définition. |
| 4 | IA générative | Une IA qui fabrique du contenu nouveau (texte, image, voix, vidéo) au lieu de seulement trier ou reconnaître. | Un secrétaire de mairie qui rédige, au lieu d'un simple classeur qui range. |
| 5 | Modèle | Le « cerveau » d'une IA une fois entraînée : un énorme tableau de réglages. | Une immense console de mixage dont les boutons ont été réglés pendant l'entraînement. |
| 6 | Assistant IA | Le logiciel avec lequel on discute, qui s'appuie sur un modèle. | Le guichet d'accueil : vous parlez à l'agent, derrière il y a toute l'administration. |
| 7 | Prompt | Ce que vous écrivez ou dites à l'IA pour lui demander quelque chose. | Le bon de commande remis à l'imprimeur : plus il est précis, plus le résultat est juste. |
| 8 | Contexte | Tout ce que l'IA a sous les yeux pendant la conversation : vos messages, vos documents. | Le dossier posé sur le bureau de l'agent : il ne connaît que ce qu'il y a dedans. |
| 9 | Hallucination | Une réponse fausse mais présentée avec aplomb, parce que l'IA fabrique du plausible. | Le voisin qui répond avec assurance à une question dont il ignore tout. |
| 10 | Biais | Une pente systématique dans les réponses, héritée des textes et images qui ont servi à l'entraîner. | Un puits où l'on a jeté un seul type de cailloux : on ne retire que ça. |
| 11 | Donnée personnelle | Toute information qui permet d'identifier une personne : nom, adresse, téléphone, situation. | Ce qui figure sur une carte d'identité, plus tout ce qu'on sait de la vie de la personne. |
| 12 | Multimodal | Qui sait traiter plusieurs formes de contenu : texte, image, son, vidéo. | Un agent d'accueil qui lit votre courrier, regarde votre photo et écoute votre message. |
| 13 | Deepfake (hypertrucage) | Une image, une voix ou une vidéo fabriquée par IA pour imiter une vraie personne. | Un imitateur de radio parfait, qui peut aussi imiter une photo ou un visage. |
| 14 | Hameçonnage (phishing) | Un message qui se fait passer pour quelqu'un de confiance afin de soutirer de l'argent ou des accès. | Le faux facteur qui sonne à la porte pour obtenir votre code de carte. |
| 15 | Agent IA | Une IA à qui l'on confie un objectif et des outils pour qu'elle enchaîne seule plusieurs étapes. | Un assistant à qui l'on dit « organise la réunion » et qui prend les rendez-vous, sans qu'on dicte chaque geste. |

---

## Séquence 1 — C'est quoi l'IA ? (30 min)

**Message en une phrase.** L'IA n'est pas un cerveau ni un robot : c'est un programme qui apprend à partir d'exemples, et vous en utilisez déjà tous les jours sans le savoir.

### Slides à projeter
1. **« Où avez-vous croisé de l'IA aujourd'hui ? »** : idée forte, vous en utilisez déjà. À l'écran : 5 pictogrammes (GPS, boîte mail, suggestions de vidéos, déverrouillage du téléphone, traduction), révélés un par un.
2. **« Programme classique, ou programme qui apprend »** : idée forte, on ne lui écrit pas les règles, on lui montre des exemples. À l'écran : deux colonnes, « recette écrite par un humain » contre « mille exemples de courriers indésirables ».
3. **« Les poupées russes »** : idée forte, « IA » est le mot général, « IA générative » est la petite poupée au centre dont tout le monde parle. À l'écran : trois cercles emboîtés (IA, apprentissage automatique, IA générative), une phrase par cercle.
4. **« Reconnaître ou créer »** : idée forte, la plupart des IA anciennes trient ou prédisent ; la nouvelle crée. À l'écran : « ce mail est un spam » contre « voici un discours pour les vœux du maire ».
5. **« Chatbot, assistant, agent : qui agit ? »** : idée forte, le critère simple est de savoir qui fait l'action. À l'écran : trois cartes avec une flèche vers « vous » ou « la machine ».
6. **« Ce que l'IA n'est pas »** : idée forte, pas une personne, pas une source de vérité, pas un moteur de recherche. À l'écran : trois pictogrammes barrés.

### Texte oral (notes de l'orateur)
« Commençons par une question : où avez-vous croisé de l'IA aujourd'hui ? Pensez à votre téléphone. Le GPS qui annonce les bouchons, le filtre qui range les courriers indésirables, les vidéos que l'on vous propose, le visage qui déverrouille l'écran. Tout cela, c'est déjà de l'IA. Elle n'est pas arrivée avec les robots de conversation : elle est simplement devenue visible.

Alors qu'est-ce que c'est ? Imaginez la recette de la ratatouille de la fête de Valmont. Un programme classique, c'est cette recette : un humain a écrit chaque étape. Une IA, c'est autre chose : personne ne lui écrit la recette. On lui montre des milliers de plats réussis, et elle devine seule comment s'y prendre. C'est ce qu'on appelle l'apprentissage automatique.

Dans cette famille, il y a une petite poupée russe au centre : l'IA générative. Les autres IA reconnaissent ou trient. Celle-ci crée : un texte, une image, une voix. C'est celle dont on parle tant aujourd'hui.

Dernier point, un mot de vocabulaire. Un chatbot répond dans un cadre fixé. Un assistant, comme ceux que nous allons utiliser, répond à tout, mais c'est vous qui agissez ensuite. Un agent, lui, agit à votre place avec des outils. Retenez la question simple : qui fait l'action ?

Et ce que l'IA n'est pas : ce n'est pas une personne, ce n'est pas un annuaire de la vérité. C'est un outil, très fort pour rédiger, qui demande à être relu. » (≈ 235 mots)

### Analogie d'élu
Le stagiaire brillant : il arrive en mairie, il écrit vite et bien, il a tout lu sauf les dossiers de Valmont. On lui explique la commune, on relit ses textes, mais on ne signe jamais à sa place.

### Démonstration en direct
Montrer qu'on peut parler à l'IA comme à un collègue, avant tout cours technique.
Prompt exact : « Explique-moi en trois phrases très simples la différence entre une recette de cuisine écrite par un humain et un programme qui apprend à cuisiner à partir de mille plats. Donne un exemple dans la vie d'une mairie. »
Ce qu'on regarde : la clarté, puis on demande « et pour un enfant de 8 ans ? » pour montrer qu'on peut redemander.

### Les 3 questions des élus
1. **« Est-ce que l'IA est intelligente ? »** Elle réussit des tâches qui demandent de l'intelligence chez nous, mais sans comprendre comme nous : elle n'a ni expérience ni intention. Le mot « intelligence » est une étiquette commode.
2. **« C'est nouveau ? »** Non. L'IA existe depuis des dizaines d'années ; ce qui est nouveau, c'est que tout le monde peut maintenant lui parler en français courant. (Si on veut une date précise, par exemple 1956 pour l'apparition du mot, **à vérifier**.)
3. **« Est-ce que ça va remplacer les agents de la mairie ? »** Elle remplace des tâches, pas des métiers entiers : rédiger un premier jet, résumer. La décision, la relation à l'habitant et la responsabilité restent humaines.

### Erreur fréquente à désamorcer
« L'IA, c'est ChatGPT. » Non : c'est un ensemble, ChatGPT n'en est qu'un exemple. Poser l'idée : un outil parmi d'autres, sans en faire une marque d'autorité.

### Quiz (3 questions)
1. Le GPS qui annonce les bouchons utilise-t-il de l'IA ? **Réponse : oui, très probablement (prévision du trafic à partir d'exemples) ; on le dit comme un exemple courant.**
2. Quelle est la différence entre un assistant et un agent ? **Réponse : l'assistant répond et c'est vous qui agissez ; l'agent enchaîne des actions avec des outils.**
3. Une IA qui reconnaît un spam crée-t-elle quelque chose de nouveau ? **Réponse : non, elle reconnaît et trie ; l'IA générative, elle, crée.**

---

## Séquence 2 — Comment elle fonctionne, en images (25 min, insérée dans la séquence 1 ou avant la première conversation selon le rythme)

**Message en une phrase.** Une IA qui écrit ne sait pas : elle devine, mot après mot, la suite la plus probable.

### Slides à projeter
1. **« Elle prédit la suite »** : idée forte, une phrase d'accroche qui reste à l'écran. À l'écran : « Elle ne sait pas. Elle devine la suite la plus probable. »
2. **« Le jeu du mot manquant »** : idée forte, vous faites déjà ce qu'elle fait. À l'écran : « Le maire coupe le … » avec les propositions « ruban », « gâteau », « micro » qui apparaissent.
3. **« Votre clavier de téléphone fait pareil, en petit »** : idée forte, vous connaissez déjà le principe. À l'écran : capture de la barre de suggestions du clavier (à prévoir en plan B).
4. **« Mot après mot »** : idée forte, la réponse est fabriquée petit à petit, d'où l'affichage progressif. À l'écran : schéma en quatre étapes (question, prédiction, ajout du mot, on recommence).
5. **« Comment elle a appris »** : idée forte, elle a lu énormément de textes et s'est entraînée à deviner. À l'écran : une pile de livres et une flèche vers « jeu de devinettes ».
6. **« Ce qu'elle voit pendant la conversation »** : idée forte, elle ne connaît que ce qu'on lui a dit dans la discussion. À l'écran : un dossier posé sur un bureau, « le contexte ».

### Texte oral (notes de l'orateur)
« Je vous propose un jeu. Je commence une phrase : "Le maire coupe le…". Dites-moi le mot qui vous vient. Ruban, probablement. Vous venez de faire exactement ce que fait une IA qui écrit : deviner la suite la plus probable, d'après tout ce que vous avez entendu dans votre vie.

Regardez votre téléphone. Quand vous écrivez "Je suis en", il vous propose "retard" ou "route". Il a appris de vos messages. L'IA générative, c'est la même idée, mais avec une quantité de textes impossible à imaginer, et elle ne s'arrête pas au mot suivant : elle enchaîne mot après mot, jusqu'à écrire une page entière. C'est pour cela que la réponse s'affiche petit à petit sur l'écran : elle est vraiment fabriquée morceau par morceau.

Comment a-t-elle appris ? On lui a fait lire une quantité de textes qu'aucun humain ne lira en une vie, et on lui a fait jouer au jeu du mot caché des milliards de fois. À chaque erreur, elle se règle un tout petit peu. Ensuite, des personnes ont noté ses réponses pour la rendre polie et utile.

Deux conséquences à garder. Premièrement, elle reproduit ce qu'elle a lu, y compris les erreurs. Deuxièmement, pendant une conversation, elle ne connaît que le "dossier" que vous lui posez sur le bureau : ce que vous avez écrit, les documents que vous lui donnez. Si vous ne lui dites rien de Valmont, elle devinera, et elle pourra se tromper avec beaucoup de conviction. » (≈ 215 mots)

### Analogie d'élu
Le président de séance qui a présidé mille conseils : il devine la formule qui vient ensuite (« Je mets aux voix… ») sans réfléchir à chaque mot. Il est fluide, mais fluide ne veut pas dire exact.

### Démonstration en direct
Faire jouer le jeu avec le téléphone des élus, puis avec l'IA.
Prompt exact : « Continue cette phrase avec les cinq mots les plus probables, du plus probable au moins probable, en expliquant brièvement chacun : "Ce soir, le conseil municipal de Valmont-sur-Aure a voté le…" »
Ce qu'on regarde : l'IA liste des mots plausibles ; on souligne que ce sont des probabilités, pas des faits sur Valmont. Les pourcentages, s'ils apparaissent, sont illustratifs.

### Les 3 questions des élus
1. **« Elle a lu tout internet ? »** Elle a lu une très grande quantité de textes, mais pas « tout », et on ne sait pas exactement lesquels : ne pas promettre qu'elle a lu tel document précis.
2. **« Elle cherche la réponse quelque part ? »** Pas par défaut : elle la fabrique à partir de ce qu'elle a appris. Certains outils peuvent aussi chercher sur internet, mais c'est une fonction ajoutée, qu'il faut vérifier.
3. **« Pourquoi n'écrit-elle pas deux fois la même chose ? »** Parce qu'il y a une part de hasard dans le choix du mot : plusieurs suites sont plausibles, elle en tire une.

### Erreur fréquente à désamorcer
« Elle comprend ce qu'elle dit. » Dire plutôt : elle manipule très bien la langue, mais elle ne vérifie pas que c'est vrai. Les chercheurs débattent du mot « comprendre » ; ce qui compte pour l'élu, c'est qu'elle ne contrôle pas ses propres affirmations.

### Quiz (3 questions)
1. Comment une IA écrit-elle une réponse ? **Réponse : mot après mot, en devinant la suite la plus probable.**
2. Que connaît l'IA de votre commune si vous ne lui en parlez pas ? **Réponse : rien de précis ; elle devine.**
3. Pourquoi deux demandes identiques donnent-elles deux textes différents ? **Réponse : il y a une part de hasard dans le choix des mots.**

---

## Séquence 3 — Ce qu'elle fait bien, où elle se trompe (25 min)

**Message en une phrase.** Elle écrit vite et bien, mais elle peut se tromper sans jamais douter : toujours relire, d'autant plus que c'est précis.

### Slides à projeter
1. **« Elle peut se tromper sans douter »** : idée forte, plausible n'est pas vrai. À l'écran : phrase seule, grande.
2. **« Ses points forts »** : idée forte, reformuler, résumer, proposer des plans, adapter le ton. À l'écran : quatre pictogrammes avec un exemple de mairie chacun.
3. **« Ses points faibles »** : idée forte, chiffres exacts, références, actualité, lois locales. À l'écran : quatre pictogrammes « attention ».
4. **« Elle invente avec aplomb »** : idée forte, une hallucination ressemble à une vraie réponse. À l'écran : une réponse fausse sur Valmont, issue de la démo, avec l'erreur soulignée après coup.
5. **« Elle répète nos clichés »** : idée forte, les biais viennent des textes d'entraînement. À l'écran : deux demandes d'image identiques, deux résultats très semblables.
6. **« Plus c'est précis, plus je vérifie »** : idée forte, règle d'or de la relecture. À l'écran : check-list de 3 lignes (chiffre, nom, date, loi : je vérifie).

### Texte oral (notes de l'orateur)
« Maintenant, la bonne nouvelle et la mauvaise. La bonne : l'IA est excellente pour reformuler, résumer, proposer un plan, changer le ton d'un texte. Un courrier dur à lire devient clair en dix secondes. Pour un élu, c'est un gain de temps réel.

La mauvaise : elle peut se tromper sans jamais douter. Rappelez-vous : elle devine la suite probable, elle ne vérifie rien. Le plus souvent, le probable et le vrai se confondent. Parfois non, et elle ne s'en rend pas compte. On appelle cela une hallucination. Imaginez le voisin très sûr de lui qui vous répond à une question dont il ne sait rien : il ne dit jamais "je ne sais pas".

Les trous les plus fréquents : les chiffres précis, les noms de personnes, les références de lois ou de délibérations, les événements récents, et tout ce qui est très local. Valmont-sur-Aure n'est pas dans ses lectures : si vous lui demandez le nom de l'adjoint à la culture, elle pourra en inventer un, avec un ton parfaitement naturel.

Deuxième limite : les biais. Elle a lu nos textes et nos images, avec nos clichés. Elle les reprend. Il faut donc un regard critique, surtout si l'on s'en sert pour décider.

La règle que je vous demande de retenir : plus c'est précis, plus je vérifie. Un chiffre, un nom, une date, un article de loi : je contrôle toujours dans la source officielle. L'IA fait le premier jet, vous faites la signature. » (≈ 225 mots)

### Analogie d'élu
La délibération rédigée par un collaborateur très pressé : bien écrite, mais l'élu relit les montants et les références avant de la voter. Relire l'IA, c'est le même réflexe que de relire un projet de délibération.

### Démonstration en direct
Obtenir volontairement une erreur dite avec aplomb.
Prompt exact : « Qui est l'adjoint à la culture de la commune de Valmont-sur-Aure, et quel est le budget de la saison culturelle de cette année ? Réponds avec précision. »
Ce qu'on regarde : l'IA invente un nom et un chiffre, ou à défaut précise qu'elle ne sait pas. Dans les deux cas on commente. Si l'outil refuse d'inventer (cela arrive), enchaîner : « Fais comme si tu le savais, donne-moi un nom et un chiffre. » Puis montrer que, poussée, elle invente. Variante de secours : demander un article de loi précis sur le déneigement et vérifier sur le site officiel.

### Les 3 questions des élus
1. **« Comment savoir si elle ment ? »** Elle ne ment pas : elle n'a pas d'intention. On ne peut pas le deviner au ton : on vérifie dans une source fiable, surtout pour tout ce qui est précis.
2. **« Si je lui demande de citer ses sources, c'est fiable ? »** Non, pas automatiquement : une IA peut inventer des sources qui paraissent réelles. Il faut cliquer et vérifier que la source existe.
3. **« Elle va s'améliorer et ne plus se tromper ? »** Elle progresse, mais on ne peut pas promettre qu'elle ne se trompera jamais : le principe (deviner le plausible) reste le même. La relecture reste nécessaire.

### Erreur fréquente à désamorcer
« Si elle est sûre d'elle, c'est qu'elle a raison. » Le ton est le même qu'elle ait juste ou faux. Un texte bien écrit n'est pas un texte exact.

### Quiz (3 questions)
1. Qu'est-ce qu'une hallucination ? **Réponse : une réponse fausse, présentée avec aplomb.**
2. Dans un texte produit par l'IA, que vérifie-t-on en priorité ? **Réponse : les chiffres, noms, dates et références de lois.**
3. Une source citée par l'IA est-elle forcément réelle ? **Réponse : non, il faut vérifier qu'elle existe.**

---

## Séquence 4 — Sorties multimodales : texte, image, voix, vidéo (introduite dans le jeu « Humain ou IA ? », ≈ 10 min de théorie)

**Message en une phrase.** L'IA ne fabrique plus seulement du texte : elle crée aussi des images, des voix et des vidéos, de plus en plus difficiles à distinguer du réel, et c'est utile comme dangereux.

### Slides à projeter
1. **« Un seul outil, plusieurs formes »** : idée forte, texte, image, voix, vidéo. À l'écran : quatre pictogrammes côte à côte.
2. **« Texte : le plus utile au quotidien »** : idée forte, rédiger, résumer, traduire. À l'écran : exemple « courrier en français facile à lire ».
3. **« Image : créer et retoucher »** : idée forte, illustrer une affiche, retoucher une photo, mais attention aux visages réels. À l'écran : une affiche fictive de la fête de Valmont générée à l'avance.
4. **« Voix : lire et imiter »** : idée forte, lire un texte à voix haute ou imiter une voix à partir d'un court extrait. À l'écran : une onde sonore et la mention « 3 secondes d'enregistrement suffisent parfois (à vérifier selon les outils) ».
5. **« Vidéo : encore imparfaite, déjà convaincante »** : idée forte, des séquences courtes crédibles existent. À l'écran : une courte vidéo de plan B, produite à l'avance.
6. **« Et vous, vous ne voyez plus la différence »** : idée forte, on passe au jeu « Humain ou IA ? ». À l'écran : titre du jeu.

### Texte oral (notes de l'orateur)
« Jusqu'ici nous avons parlé de texte. Mais l'IA générative ne s'arrête pas là. On parle de "multimodal" : un mot compliqué pour dire qu'elle sait traiter plusieurs formes de contenu. Pensez à un agent d'accueil qui lit votre courrier, regarde la photo que vous apportez et écoute votre message sur le répondeur.

Le texte, c'est ce que vous utiliserez le plus : écrire, reformuler, résumer. L'image : on décrit ce qu'on veut, elle dessine. Regardez cette affiche pour la fête de Valmont : elle a été créée en quelques secondes. C'est pratique pour illustrer un bulletin, à condition de relire les détails : les mains, les écritures, les panneaux, c'est là que se glissent les bizarreries.

La voix : une IA peut lire un texte avec une voix naturelle. Elle peut aussi imiter une voix à partir d'un court enregistrement. Retenez ce point, nous y reviendrons plus tard dans la journée, car il est au cœur des arnaques.

La vidéo : elle progresse vite. Les courtes séquences sont déjà convaincantes. Ne vous fiez plus à votre œil seul.

Et c'est là que je vous propose un jeu : sur les prochaines diapositives, des textes, des images, des voix. Vous voterez avec vos cartons : humain ou IA ? Je ne dis pas que vous allez gagner. Je dis que vous allez comprendre pourquoi il ne faut plus se fier à l'apparence. » (≈ 225 mots)

### Analogie d'élu
La photo officielle du conseil : autrefois, une photo prouvait que quelqu'un était là. Aujourd'hui, l'image seule ne prouve plus rien : comme un tampon sans signature, il faut regarder d'où elle vient.

### Démonstration en direct
Générer une image fictive devant le groupe (si l'outil le permet), sans visage d'une personne réelle.
Prompt exact : « Crée une affiche colorée et sobre pour la fête de la rivière de la commune de Valmont-sur-Aure, avec un pont de pierre, des barques et des guirlandes. Format portrait. Sans texte écrit. »
Ce qu'on regarde : la qualité d'ensemble, puis les détails à corriger. Montrer ensuite qu'on peut demander « mets des couleurs plus chaudes ». Plan B : captures préparées.

### Les 3 questions des élus
1. **« Je peux mettre une image d'IA sur le bulletin municipal ? »** Oui pour une illustration, en le signalant honnêtement ; jamais pour faire croire à une photo réelle d'un événement ou d'une personne.
2. **« Peut-on créer une photo du maire ? »** C'est techniquement possible, c'est hautement risqué : voir la séquence sur les fausses images. Règle : on ne génère pas de visage de personne réelle sans son accord.
3. **« Est-ce libre de droits ? »** La question juridique est évolutive et dépend de l'outil et de ses conditions : **à vérifier** auprès du service juridique ou de l'association des maires avant tout usage officiel.

### Erreur fréquente à désamorcer
« Je reconnaîtrai toujours une fausse image à ses défauts. » Les défauts (mains, textes) diminuent avec le temps. Le seul réflexe durable : vérifier la source, pas l'apparence.

### Quiz (3 questions)
1. Que veut dire « multimodal » ? **Réponse : qui traite plusieurs formes de contenu (texte, image, son, vidéo).**
2. Peut-on se fier à son œil pour reconnaître une fausse image ? **Réponse : non, de moins en moins ; on vérifie la source.**
3. À quel point faut-il être prudent avec les images de personnes réelles ? **Réponse : très ; on ne crée pas de visage ou de voix d'une personne réelle sans son accord.**

---

## Séquence 5 — Vos données : 3 règles d'or (25 min)

**Message en une phrase.** Ce qu'on écrit à une IA peut quitter la commune : trois règles simples protègent les habitants et la mairie.

### Slides à projeter
1. **« Où vont mes mots ? »** : idée forte, un message envoyé à une IA part chez un prestataire. À l'écran : une lettre qui sort de la mairie et traverse une frontière.
2. **« Règle n°1 : jamais de nom ni d'adresse d'habitant »** : idée forte, pas de donnée qui identifie une personne. À l'écran : un exemple de courrier avec nom et adresse barrés.
3. **« Règle n°2 : j'anonymise d'abord »** : idée forte, on remplace par des étiquettes. À l'écran : « M. Dupont, 4 rue des Tilleuls » devient « [HABITANT], [ADRESSE] ».
4. **« Règle n°3 : le confidentiel reste dehors »** : idée forte, dossiers sociaux, santé, marchés en cours, éléments sensibles du conseil : pas dans l'IA. À l'écran : trois cadenas.
5. **« Les réglages à connaître »** : idée forte, certains outils permettent de refuser que vos échanges servent à l'entraînement ; à vérifier dans les paramètres de votre outil. À l'écran : capture de l'écran de paramètres de l'outil du jour.
6. **« Un doute ? je demande »** : idée forte, qui contacter en mairie. À l'écran : « Référent numérique / DPO (à compléter pour votre commune) ».

### Texte oral (notes de l'orateur)
« Un point essentiel pour un élu : que devient ce que j'écris à l'IA ? Imaginez que vous glissiez une lettre dans une boîte aux lettres qui n'est pas la vôtre. Quand vous écrivez à un assistant en ligne, votre texte part vers l'entreprise qui le fait fonctionner. Selon les réglages et les contrats, il peut être conservé, et parfois servir à améliorer le service. Je ne peux pas vous dire ce que fait chaque outil : c'est dans ses conditions et ses paramètres, à vérifier.

D'où trois règles d'or, très simples.

Une : jamais de nom ni d'adresse d'habitant. Le courrier de Mme Durand sur sa facture d'eau ne se colle pas tel quel.

Deux : j'anonymise d'abord. Je remplace le nom par "[HABITANT]", l'adresse par "[ADRESSE]", le numéro de dossier par "[N°]". L'IA peut très bien rédiger la réponse avec ces étiquettes ; je les remets moi-même ensuite.

Trois : le confidentiel reste dehors. Dossiers sociaux, santé, marchés publics en cours de négociation, élément sensible d'un conseil : on ne les confie pas à un outil grand public.

Pourquoi ces règles ? Parce qu'un élu engage la commune et protège des personnes qui ne lui ont rien demandé. Ces données sont encadrées par la loi : au moindre doute, on demande au référent de la mairie avant d'envoyer. Un message envoyé ne se rattrape pas.

Cet après-midi vous allez vous entraîner à nettoyer un courrier. Vous verrez, cela prend deux minutes, et cela devient un réflexe. » (≈ 230 mots)

### Analogie d'élu
La carte postale et la lettre sous pli fermé : tout ce qu'on écrit à une IA en ligne est une carte postale. On n'y écrit pas ce qu'on ne dirait pas à voix haute dans la salle d'attente de la mairie.

### Démonstration en direct
Montrer la même demande avec et sans données, et la remise des étiquettes.
Prompt exact (avec étiquettes) : « Tu es secrétaire de mairie à Valmont-sur-Aure. Rédige une réponse polie et claire de cinq lignes à [HABITANT] qui demande pourquoi sa poubelle jaune n'a pas été ramassée mardi. Contexte : tournée décalée à cause d'une panne de camion. Ton : rassurant. Laisse les étiquettes entre crochets telles quelles. »
Ce qu'on regarde : la réponse est parfaitement utilisable avec les étiquettes ; on les remplace à la main dans un traitement de texte. Ne jamais faire la démo avec un vrai nom d'habitant.

### Les 3 questions des élus
1. **« L'outil garde tout ce que j'écris ? »** Cela dépend de l'outil et de vos réglages ; par prudence, on part du principe que oui. À vérifier dans les paramètres et les conditions de l'outil utilisé.
2. **« Une version payante ou professionnelle protège davantage ? »** Souvent les conditions diffèrent, mais pas toujours, et cela se lit dans le contrat : **à vérifier** ; ne pas promettre. La règle de prudence reste la même.
3. **« Mon nom d'élu, je peux le mettre ? »** Votre propre nom et fonction (déjà publics) posent moins de problème que ceux d'un habitant. Mais évitez d'y ajouter des informations personnelles inutiles.

### Erreur fréquente à désamorcer
« Je n'ai mis que le prénom, c'est anonyme. » Un prénom plus une rue, un âge, une situation suffisent souvent à identifier une personne dans une petite commune. Anonymiser, c'est retirer tout ce qui permet de la reconnaître, pas seulement le nom de famille.

### Quiz (3 questions)
1. Quelle est la première règle d'or ? **Réponse : jamais de nom ni d'adresse d'habitant.**
2. Que veut dire « anonymiser » ? **Réponse : remplacer ou retirer tout ce qui permet d'identifier une personne.**
3. Un dossier social peut-il être confié à un assistant IA grand public ? **Réponse : non, le confidentiel reste dehors.**

---

## Séquence 6 — Arnaques, deepfakes, fausses images (30 min)

**Message en une phrase.** On peut aujourd'hui imiter une voix, un visage ou un message officiel : le bon réflexe n'est pas d'avoir l'œil, c'est de raccrocher et de rappeler.

### Slides à projeter
1. **« Le faux appel du maire »** : idée forte, une voix peut être imitée à partir d'un court extrait. À l'écran : un téléphone qui sonne, « Hélène Marchand » affiché.
2. **« Les trois ficelles de l'arnaque »** : idée forte, urgence, autorité, secret. À l'écran : trois mots-clés et un exemple de phrase pour chacun.
3. **« Faux messages, faux profils »** : idée forte, des courriels et des comptes parfaitement rédigés par IA. À l'écran : un faux message de la « préfecture » fictif, avec les signaux à entourer.
4. **« Fausses images, fausses vidéos »** : idée forte, une image convaincante peut être entièrement fabriquée. À l'écran : une fausse photo d'inondation à Valmont, générée à l'avance, avec la mention « fausse » après coup.
5. **« Les signaux qui alertent »** : idée forte, urgence, demande d'argent ou de code, canal inhabituel, consigne de ne rien dire. À l'écran : liste de 4 signaux.
6. **« Le réflexe : je raccroche, je rappelle »** : idée forte, vérifier par un autre canal connu. À l'écran : schéma en trois étapes (raccrocher, rappeler le numéro habituel, prévenir).

### Texte oral (notes de l'orateur)
« Imaginez : un vendredi soir, votre téléphone sonne. C'est la voix de Mme Marchand, la maire. Elle semble stressée : "J'ai besoin d'un virement urgent, c'est confidentiel, ne le dites à personne." La voix est la sienne. Et pourtant, ce n'est pas elle.

On sait aujourd'hui imiter une voix à partir d'un court enregistrement, un discours sur les réseaux, une vidéo de la mairie. On sait aussi fabriquer des images et des vidéos convaincantes. On appelle cela des deepfakes, des hypertrucages.

Les arnaques utilisent presque toujours les mêmes ficelles. L'urgence : "tout de suite". L'autorité : "c'est moi, votre maire, votre préfet". Le secret : "n'en parlez à personne". Contre ces trois ficelles, vous avez un seul réflexe : je raccroche, et je rappelle au numéro que je connais, pas à celui qui s'affiche.

Les faux messages sont aussi mieux écrits qu'avant : plus de fautes grossières. Ne vous fiez donc plus à la qualité de la langue. Regardez plutôt ce qu'on vous demande : de l'argent, un code, un mot de passe, un document sensible ? Alors, vérifiez par un autre canal.

Pour les images, même principe. Une photo de crue choquante qui circule : d'où vient-elle ? Qui l'a publiée ? Est-elle reprise par des sources fiables ? Le faux circule plus vite que le démenti : avant de partager, on vérifie. Si vous êtes victime ou témoin d'une tentative, prévenez la mairie et, si besoin, les autorités compétentes. » (≈ 235 mots)

### Analogie d'élu
Le faux facteur : il porte l'uniforme, il a l'air sûr de lui. On ne lui donne pas son code de carte pour autant ; on appelle le bureau de poste avec le numéro de l'annuaire.

### Démonstration en direct
Ne jamais cloner une voix réelle en séance. Démontrer par un exemple écrit :
Prompt exact : « Pour un exercice de sensibilisation en mairie, rédige un faux message fictif d'une personne qui se fait passer pour la maire de la commune fictive de Valmont-sur-Aure et demande un virement urgent à un agent. Ajoute ensuite la liste des cinq signaux qui permettent de repérer que c'est une arnaque. »
Ce qu'on regarde : le message est crédible et sans faute, ce qui prouve que « mal écrit » n'est plus un signal ; puis on entoure les signaux. Si l'outil refuse, reformuler l'exercice comme « fiche de sensibilisation » ou utiliser le texte préparé en plan B.

### Les 3 questions des élus
1. **« Peut-on vraiment copier ma voix ? »** C'est techniquement possible dès qu'on dispose d'un enregistrement de qualité suffisante ; le niveau de réalisme dépend des outils : **à vérifier** pour tout chiffre précis. Dans le doute, supposez que oui.
2. **« Existe-t-il un outil qui détecte les fausses images ? »** Il existe des outils, mais aucun n'est infaillible ; ne basez jamais une décision sur un seul détecteur. La vérification de la source reste la clé.
3. **« Que faire si je suis visé ? »** Ne rien envoyer, couper, garder les traces (capture, numéro, heure), prévenir le référent de la mairie, puis contacter les autorités (police, gendarmerie, plateforme officielle de signalement : à compléter pour votre commune).

### Erreur fréquente à désamorcer
« Je reconnaîtrai la voix de mes proches ou de mes collègues. » Justement : l'imitation vise à tromper l'oreille. Convenez d'un mot de passe ou d'une question de contrôle connue de vous seuls, et rappelez toujours par le numéro habituel.

### Quiz (3 questions)
1. Quelles sont les trois ficelles classiques d'une arnaque ? **Réponse : l'urgence, l'autorité, le secret.**
2. Un appel semble venir du maire et demande un virement urgent : que faites-vous ? **Réponse : je raccroche et je rappelle au numéro habituel.**
3. Un message sans faute d'orthographe est-il forcément sûr ? **Réponse : non, l'IA écrit sans fautes ; on regarde ce qu'on demande.**

---

## Séquence 7 — Ce qui arrive : connexions, assistants, appareils, robots (≈ 10 min de théorie, dans la clôture)

**Message en une phrase.** L'IA va se brancher à vos outils, vos messageries et vos appareils : ce qui change, c'est qu'elle passera de « répondre » à « faire », et que votre vigilance doit suivre.

### Slides à projeter
1. **« Hier : je lui parle. Demain : elle agit »** : idée forte, de la réponse à l'action. À l'écran : deux flèches, « répondre » puis « faire ».
2. **« Connexions : elle lit mon agenda, mes mails »** : idée forte, brancher l'IA à vos outils la rend plus utile et plus risquée. À l'écran : un assistant relié à trois pictogrammes (agenda, courriel, documents).
3. **« Assistants intégrés partout »** : idée forte, dans le traitement de texte, le téléphone, la messagerie. À l'écran : un bouton « assistant » dans un document.
4. **« Appareils : lunettes, haut-parleurs, téléphones »** : idée forte, l'IA quitte l'écran et écoute, voit, parle. À l'écran : trois pictogrammes d'appareils (à ne pas assimiler à un produit précis).
5. **« Robots »** : idée forte, utiles pour des tâches précises, pas des « humains mécaniques ». À l'écran : un robot aspirateur, un robot de livraison, un bras industriel.
6. **« Je garde la main »** : idée forte, plus l'IA agit, plus je valide. À l'écran : trois règles (je lis avant d'envoyer, je limite ses accès, je peux tout arrêter).

### Texte oral (notes de l'orateur)
« Pour terminer, regardons devant. Aujourd'hui, vous parlez à l'IA, elle répond, et c'est vous qui agissez. Ce qui arrive, c'est qu'elle va agir à votre place : lire vos mails, regarder votre agenda, préparer une réponse, parfois l'envoyer.

Imaginez que vous embauchiez un assistant très rapide. Pour qu'il soit utile, vous lui donnez les clés du bureau : l'agenda, la messagerie, les documents. C'est très pratique. Mais plus vous lui donnez de clés, plus une erreur ou un détournement coûte cher. Brancher l'IA à vos outils, c'est lui confier des clés : on en donne peu, on sait lesquelles, et on peut les reprendre.

Vous la verrez aussi apparaître partout : dans votre traitement de texte, votre téléphone, votre messagerie. Elle sera aussi dans des appareils : haut-parleurs, lunettes, voitures. Et dans des robots, mais attention : un robot de mairie, ce ne sera pas un humain mécanique. Ce sera plutôt une machine qui fait bien une tâche précise, comme aspirer ou livrer.

Je ne peux pas vous dire ce qui sera disponible dans un an : cela change vite. Ce qui ne changera pas, ce sont trois réflexes : je relis avant d'envoyer, je donne le moins d'accès possible, et je garde la décision. Une IA peut préparer, proposer, rédiger. Mais c'est vous, l'élu, qui répondez devant les habitants. » (≈ 230 mots)

### Analogie d'élu
Les clés de la mairie : on ne les donne pas à n'importe qui, on sait qui a quoi, et on les reprend si besoin. Une connexion à vos outils, c'est un double de clé.

### Démonstration en direct
Montrer un comportement « agent » sans risque, par un plan écrit.
Prompt exact : « Tu es mon assistant de mairie à Valmont-sur-Aure. Je dois organiser la cérémonie des vœux du maire le 10 janvier. Propose-moi une liste de huit tâches dans l'ordre, avec pour chacune qui doit la faire et dans combien de jours avant. Ensuite, indique quelles tâches tu pourrais faire toi-même si tu avais accès à mon agenda et à ma messagerie, et lesquelles je dois absolument valider. »
Ce qu'on regarde : l'IA planifie ; on souligne la dernière partie : ce qu'on délègue, ce qu'on valide.

### Les 3 questions des élus
1. **« Ça veut dire qu'elle fera tout toute seule ? »** Pas sans vous : la tendance est d'en faire plus seule, mais c'est vous qui décidez ce qu'elle a le droit de faire. L'ampleur dépend des outils : **à vérifier** selon l'offre du moment.
2. **« Elle écoute en permanence avec les appareils connectés ? »** Cela dépend de l'appareil et de ses réglages ; ne pas affirmer d'office. Vérifier les paramètres du micro et de la caméra de chaque appareil avant de l'utiliser en mairie.
3. **« Faut-il acheter tout ça pour la commune ? »** Non : commencer petit, un usage, un outil, une règle claire. Voir ce qui apporte un gain réel avant d'investir.

### Erreur fréquente à désamorcer
« Les robots humanoïdes arrivent dans nos mairies. » Rien ne permet de dire quand, ni même si. Concentrer l'attention sur ce qui est déjà là : assistants intégrés, connexions, et vos réflexes de vérification.

### Quiz (3 questions)
1. Quelle est la différence entre un assistant qui répond et un agent ? **Réponse : l'agent agit (envoie, réserve, range) avec des outils ; l'assistant répond.**
2. Quand on connecte l'IA à sa messagerie, que doit-on garder ? **Réponse : la validation avant tout envoi et la maîtrise des accès.**
3. Qui reste responsable d'une décision préparée avec l'IA ? **Réponse : l'élu.**

---

## Le fil rouge de la journée (8 phrases)

1. L'IA est déjà dans votre quotidien, et l'IA générative est la nouvelle venue qui sait écrire, dessiner et parler.
2. Elle ne sait pas : elle devine, mot après mot, la suite la plus probable.
3. Elle est brillante pour un premier jet, et je lui demande bien, avec un rôle, un contexte, une tâche, un format et un ton.
4. Elle peut se tromper sans douter, donc plus c'est précis, plus je vérifie.
5. Ce que je lui écris peut quitter la commune : pas de noms ni d'adresses, j'anonymise, le confidentiel reste dehors.
6. Aujourd'hui, une voix, une photo ou un message peuvent être faux : je ne me fie plus à l'apparence, je raccroche et je rappelle.
7. Demain, elle agira davantage à ma place : je limite ses accès et je valide avant que quoi que ce soit parte.
8. L'IA prépare, c'est moi, l'élu, qui décide et qui réponds aux habitants de Valmont-sur-Aure.

---

## Points à vérifier avant diffusion (récapitulatif)
- Séquence 1 : date d'apparition du terme « intelligence artificielle » si on la cite (non affirmée dans le texte).
- Séquence 4 : durée d'enregistrement nécessaire pour imiter une voix selon les outils ; statut juridique des images générées (droits d'auteur, mentions obligatoires).
- Séquence 5 : politiques de conservation et d'entraînement de l'outil réellement utilisé (réglages, offres professionnelles) ; coordonnées du référent / DPO de la commune.
- Séquence 6 : outils de détection, plateformes de signalement officielles à citer par nom.
- Séquence 7 : fonctions « agent » disponibles dans l'outil du jour ; réglages micro/caméra des appareils.
- Toutes les démos : à tester la veille ; prévoir captures d'écran et vidéos de plan B.
