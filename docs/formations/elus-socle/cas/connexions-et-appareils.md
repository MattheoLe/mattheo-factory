# Brancher l'IA sur ses outils, et ce qui arrive

Niveau 1, public : élus locaux seniors, débutants. Format : 25 min de démo + 15 min de théorie.
Statut : brouillon de contenu, recherche web faite le 2 décembre 2026. Tout ce qui est marqué **(à vérifier)** doit être revérifié la veille de la séance : ces sujets bougent vite.

---

## 0. Déroulé conseillé (40 min)

| Durée | Temps | Contenu |
|---|---|---|
| 15 min | Théorie | Sections 1 à 3 (connecter, quoi connecter, règle de sécurité) |
| 25 min | Démo | Section 4 (Jarvis + personal branding, 10 min rejouables), puis sections 5 et 6 en « tour d'horizon » (10 min), puis 5 min de questions (section 7) |
| Fin | Quiz | Section 8 (4 questions, 3 min, peut s'intégrer au quiz en direct) |

---

## 1. C'est quoi « connecter » une IA ?

**L'image mentale : le stagiaire avec un badge.**
Une IA toute seule, c'est un stagiaire brillant enfermé dans une pièce sans fenêtre : il sait beaucoup de choses générales, mais il ne connaît ni votre agenda, ni vos mails, ni vos dossiers. « Connecter », c'est lui donner un badge d'accès à **certaines portes seulement** : la porte de l'agenda, la porte du dossier « Notes du conseil », etc. Vous choisissez les portes, vous pouvez reprendre le badge quand vous voulez.

Trois choses à retenir :
- **Sans connexion** : vous copiez-collez vous-même un texte dans l'IA. Vous contrôlez tout, c'est lent.
- **Avec connexion** : l'IA va chercher elle-même l'information (« Que dit le mail de la préfecture reçu mardi ? »), voire agit (écrit un brouillon, propose un créneau).
- **Le badge a des droits** : lecture seule (elle regarde) ou lecture + écriture (elle peut créer, modifier, envoyer). Plus le badge est large, plus il faut être prudent.

Comment ça marche techniquement, en une phrase pour les curieux : un standard commun appelé MCP (Model Context Protocol) sert de « prise universelle » entre l'IA et les applications. Les connecteurs de Claude reposent dessus, ceux de ChatGPT passent par l'infrastructure d'OpenAI. Il n'est pas nécessaire d'en parler aux élus au-delà de « une prise standard ».

Sources : [Claude, connecteurs Google Workspace](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors.md) ; [Claude, vue d'ensemble des connecteurs](https://claude.com/docs/connectors/overview.md) ; [Composio, comparaison ChatGPT/Claude](https://composio.dev/blog/how-to-connect-chatgpt-and-claude-to-your-apps-safely-today) (source commerciale, à prendre avec recul).

---

## 2. Les connexions utiles, classées par facilité

### Niveau facile (quelques clics, aucune compétence technique)
| Connexion | Ce que ça permet à un élu / DGS | Remarque |
|---|---|---|
| **Agenda** (Google Agenda, Outlook) | « Qu'ai-je jeudi ? », « Trouve un créneau d'1 h avec le DGS » | Lecture seule d'abord |
| **Messagerie** (Gmail, Outlook) | Résumer un fil de 40 mails, préparer un brouillon de réponse | Brouillon uniquement, jamais envoi automatique |
| **Documents** (Google Drive, OneDrive) | « Résume la délibération du dernier conseil », retrouver un document | Un seul dossier choisi, pas tout le Drive |

Fait vérifié : Anthropic propose des connecteurs Gmail, Google Agenda et Google Drive ; ceux de Gmail et Agenda peuvent aussi écrire (brouillons, événements) ; sur les formules Team/Enterprise, un administrateur doit les activer ; Anthropic indique que les modèles ne sont pas entraînés sur les données de ces connecteurs (déclaration de l'éditeur, à citer comme telle). Source : [support.claude.com](https://support.claude.com/en/articles/10166901). Offre Microsoft 365 / Copilot pour les collectivités : **à vérifier** (non recherchée ici).

### Niveau moyen (un peu de paramétrage, idéalement avec la DSI)
| Connexion | Usage | Remarque |
|---|---|---|
| **Notes** (Notion, Obsidian, Apple Notes) | Retrouver ses idées, ses comptes rendus | Disponibilité selon l'IA : à vérifier |
| **Enregistreur de réunion / transcription** | Compte rendu automatique, liste des décisions | Voir section 5 : consentement obligatoire |
| **Contacts / CRM élu** | « Qui sont les présidents d'association du quartier X ? » | Données personnelles : attention (voir « jamais ») |
| **Messagerie instantanée** (Teams, Slack) | Synthèse d'un canal | **À vérifier** selon l'outil |

### Niveau avancé (avec un prestataire ou la DSI, pas en autonomie)
- Brancher l'IA sur le **logiciel métier** de la collectivité (finances, courrier, gestion des délibérations).
- Faire **agir** l'IA seule sur plusieurs outils à la suite (on parle d'« agent »). La CNIL et le Conseil de l'IA et du Numérique ont publié une note exploratoire (juillet 2026) qui alerte sur le fait que les agents autonomes amplifient les risques pour les données personnelles. Source : [CNIL, IA agentique et données personnelles](https://cnil.fr/fr/node/168729) **(à vérifier : contenu exact de la note)**.

### Ce qu'on ne connecte JAMAIS (ou seulement avec la DSI, le DPO et un cadre juridique)
- **Données d'habitants** : fichiers d'état civil, listes électorales, fichiers fiscaux, fichiers d'inscription scolaire ou périscolaire.
- **Dossiers sociaux** (CCAS, aides, signalements) : données sensibles, secret professionnel.
- **Mails confidentiels** : ressources humaines, litiges, marchés publics en cours d'analyse, échanges avec avocat ou préfecture sur un contentieux.
- **Boîte mail entière « pour voir »** : on connecte un dossier ou un libellé, pas toute la boîte.
- **Comptes bancaires, identifiants, mots de passe, signature électronique.**

Phrase à retenir : **« Si je ne le mettrais pas sur la table d'une réunion publique, je ne le branche pas. »**

Cadre : le RGPD s'applique aux collectivités. La CNIL a accompagné des administrations sur l'IA générative et insiste sur la minimisation des données saisies et le maintien d'un humain dans la décision. Source : [Banque des Territoires, recommandations CNIL pour les services publics](https://www.banquedesterritoires.fr/la-cnil-publie-ses-recommandations-sur-lusage-de-lia-dans-les-services-publics). Pas de guide CNIL dédié aux collectivités trouvé : **à vérifier**.

---

## 3. La règle de sécurité en 3 points : « P.D.V. »

1. **Permissions** : donner le **minimum**. Lecture seule d'abord. Un dossier, pas tout le disque. Pas d'envoi de mail sans mon clic.
2. **Durée** : le badge est **temporaire**. Je regarde chaque mois la liste des connexions actives et je supprime celles que je n'utilise plus. Je déconnecte après une démo ou un test.
3. **Qui voit quoi** : je sais **où vont mes données** (quel éditeur, quel pays, est-ce utilisé pour entraîner le modèle ?) et **qui d'autre voit** (mon cabinet, mes collègues, mon compte pro ou perso ?). Je n'utilise jamais mon compte perso pour des données de la collectivité.

Moyen mnémotechnique : « **P**ermissions, **D**urée, **V**isibilité ».
Complément : ne connecter que des outils d'éditeurs connus ; les éditeurs eux-mêmes déconseillent les connecteurs non vérifiés (source : Composio, ci-dessus). Pour une vraie mise en place, **la DSI et le DPO valident avant**.

---

## 4. Jarvis et l'assistant de personal branding (démo)

### 4.1 Le principe, sans technique
**« Jarvis » = un assistant personnel IA.** Image : un chef de cabinet disponible 24 h/24 qui a lu vos notes. Il repose sur trois briques simples :
1. **Un cerveau** : une IA généraliste (celle que tout le monde connaît).
2. **Une mémoire** : vos notes, vos documents, votre agenda, vos habitudes, qu'on lui a donnés.
3. **Des mains** : quelques connexions pour agir (écrire un brouillon, créer un rendez-vous).

Ce que Jarvis fait bien : préparer, résumer, trier, rappeler, proposer. Ce qu'il ne fait pas : décider à votre place, engager la collectivité, signer. **Vous restez l'élu.**

**L'assistant de personal branding** = un assistant spécialisé qui connaît votre ton, vos sujets, vos valeurs, vos réalisations, et vous aide à **parler de ce que vous faites** (post, communiqué, intervention) dans votre style. Il propose, vous validez et publiez vous-même. Garde-fous à dire à haute voix : relecture humaine obligatoire, aucune donnée d'habitant dans les exemples, mentionner l'usage de l'IA si le texte est publié **(règle de transparence : à vérifier selon le contexte)**.

### 4.2 Démo rejouable de 10 minutes

À préparer avant la séance : un compte de démonstration avec un **faux agenda**, **faux mails** et **faux documents** (aucune donnée réelle d'élus ni d'habitants). Prévoir une capture vidéo de secours si le Wi-Fi tombe.

| Minute | Action du formateur | Phrase d'accroche | Effet attendu |
|---|---|---|---|
| 0-1 | Poser le décor | « Voici Jarvis. Il connaît mon agenda, mes notes et un dossier de documents, rien d'autre. » | Montrer les portes ouvertes (écran des connexions) |
| 1-3 | Briefing du matin : « Qu'ai-je aujourd'hui ? Prépare-moi une fiche pour la réunion de 14 h. » | « Il a lu mon agenda, retrouvé le dossier, et résumé. » | Effet « waouh » modéré, utilité immédiate |
| 3-5 | Mail : « Résume ce fil et prépare un brouillon de réponse courtoise, en disant que je reviens vers eux jeudi. » | « Il prépare. Moi, j'envoie. » | Insister sur : brouillon, pas envoi |
| 5-6 | Montrer une **limite** : demander une info absente des documents | « S'il ne sait pas, il doit le dire. Je vérifie toujours. » | Désamorcer la peur de l'IA toute-puissante |
| 6-9 | Branding : « Écris un post de 5 lignes pour annoncer l'inauguration du city-stade, ton chaleureux, sans jargon, dans mon style. » Puis : « Plus court. Ajoute une phrase pour les jeunes. » | « Je ne publie pas tel quel : je relis, j'ajuste. » | Itération en direct, la salle propose des consignes |
| 9-10 | Montrer l'écran des connexions et **déconnecter** une porte en direct | « Je reprends le badge. Voilà la règle P.D.V. » | Boucle avec la sécurité |

Variante ludique : faire voter la salle sur le ton du post (solennel, chaleureux, humoristique).

**Statut de la démo** : dépend de l'outil réel du formateur ; ne pas annoncer aux élus que « tout le monde peut faire ça en 5 minutes » sans préciser qu'un cadre DSI/DPO est nécessaire pour un usage professionnel.

---

## 5. Les appareils

### Lunettes connectées
- **Ce que ça fait** : caméra, micros, haut-parleurs, assistant vocal (« Dis-moi ce que je regarde », traduire, prendre une photo, appeler). Certains modèles ont un petit écran dans un verre.
- **Exemple** : Meta Ray-Ban Display (lunettes avec écran + bracelet « Neural Band » pour les gestes). Annoncées en France à **899 €**, précommandes ouvertes à partir de septembre 2026 pour une disponibilité le **13 octobre** selon un communiqué Meta. Des articles antérieurs annonçaient une sortie en France début 2026, démentie depuis. Je n'ai pas pu confirmer le stock réel. **(à vérifier : prix, disponibilité, fonctions en français)**. Sources : [Meta France (communiqué sept. 2026)](https://about.fb.com/fr/news/2026/09/meta-ray-ban-display-plus-utiles-et-accessibles-a-davantage-de-personnes/) ; [Meta, page produit](https://www.meta.com/fr/ai-glasses/meta-ray-ban-display/) ; [Phonandroid (report précédent)](https://www.phonandroid.com/les-lunettes-connectees-ray-ban-avec-ecran-de-meta-ne-sortiront-pas-en-france-comme-prevu.html).
- **Points d'attention pour un élu** : filmer sans que l'on s'en rende compte pose un problème de **droit à l'image et de vie privée** (séance du conseil, réunion publique, école, mairie). Règle simple : **on prévient, on demande, et on ne les porte pas en séance ni face à des habitants en situation sensible.** Les règles d'usage en séance du conseil : **à vérifier** auprès de la préfecture / règlement intérieur.

### Enregistreurs et transcription de réunion
- **Ce que ça fait** : enregistre, transcrit, résume, liste les actions. Existe sous forme d'application (téléphone/visio) ou de petit boîtier à poser sur la table.
- **Utile** pour : comptes rendus de bureau municipal, ateliers participatifs.
- **Précautions** : **prévenir les participants et recueillir leur accord**, savoir **où est stocké l'enregistrement**, ne jamais enregistrer un huis clos ou une réunion confidentielle sans cadre. Voir les recommandations de la CNIL **(à vérifier : texte précis sur l'enregistrement de réunions)**.

### Téléphones
- C'est **l'appareil le plus utile dès aujourd'hui** : micro pour dicter, appareil photo pour « montrer » un document à l'IA, traduction instantanée, assistant vocal.
- Cas concret : prendre en photo un affichage ou un panneau, demander à l'IA de le traduire ou de l'expliquer. Hors données d'habitants.
- Attention : un téléphone personnel avec une appli IA gratuite **n'est pas** un outil de la collectivité. Règle P.D.V. : compte pro, données non sensibles.

---

## 6. Les robots : réel, démo, science-fiction

| Catégorie | Exemples | Où on en est |
|---|---|---|
| **Réel, aujourd'hui** | Robot aspirateur / tondeuse, robots d'entrepôt, robots d'accueil et de guidage, bras robotisés en usine | Utilisés et fiables sur une tâche précise |
| **Prototype / pilote** | Humanoïdes pour l'industrie (Figure 03 en projets pilotes, Tesla Optimus en usine) | Annonces fortes, déploiement limité **(à vérifier)** |
| **Précommande, premières livraisons annoncées** | 1X NEO, humanoïde « domestique » : 20 000 $ en accès anticipé, livraisons annoncées en 2026 pour les États-Unis ; abonnement 499 $/mois annoncé plus tard. Je n'ai pas trouvé de confirmation que les livraisons ont réellement commencé, et rien pour la France **(à vérifier)** | À présenter comme une démonstration, pas un produit grand public |
| **Science-fiction (aujourd'hui)** | Un robot qui fait seul toute la maison, ou remplace un agent communal sur un poste complet, sans supervision | Absent à ce jour. À ne pas promettre |

Message à faire passer : **« Un robot fait très bien UNE tâche répétitive dans un lieu maîtrisé. Un robot qui fait tout, partout, seul : ce n'est pas pour demain. »** Ne pas confondre avec les robots « logiciels » (assistants IA).

Sources : [1X, NEO](https://1x.tech/discover/neo-home-robot) ; [The Robot Report, précommande NEO](https://www.therobotreport.com/1x-announces-pre-order-launch-neo-humanoid-robot/) ; [Humanoid.guide](https://humanoid.guide/home-humanoid-robots-advance-as-tesla-1x-agility-scale-up/) ; [The Gadgeteer, mai 2026](https://the-gadgeteer.com/2026/05/20/home-robots-available-2026/) ; [Journal du Net, robots domestiques](https://www.journaldunet.com/intelligence-artificielle/1554029-robotique-domestique-ou-en-est-on-vraiment/). Statut des offres (prix, dates, pays) : **tout à vérifier**, sources de presse et de constructeur.

---

## 7. Six questions probables d'élus, avec réponse courte

1. **« L'IA lit tous mes mails, alors ? »**
   Non : elle ne voit que ce que vous avez branché, et seulement quand vous lui demandez. Vous pouvez limiter à un dossier, en lecture seule, et couper à tout moment.

2. **« Mes données servent-elles à entraîner l'IA ? »**
   Cela dépend de l'outil et de la formule. Pour Claude, l'éditeur indique que les modèles ne sont pas entraînés sur les données des connecteurs ; pour les autres outils, **à vérifier** dans les conditions et avec la DSI.

3. **« Est-ce que je peux m'en servir pour des dossiers d'habitants ? »**
   Pas sans cadre : DSI, DPO, base légale, outil validé par la collectivité. Pour une démonstration ou un brouillon, on utilise des exemples fictifs.

4. **« Et si elle se trompe ? »**
   Elle se trompe parfois, avec aplomb. D'où la règle : elle prépare, **vous vérifiez et vous signez**. Pour les décisions qui touchent des personnes, un humain décide (point souligné par la CNIL).

5. **« Mon petit-fils a des lunettes qui filment : j'en prends ? »**
   Pour un usage personnel, pourquoi pas. En mairie, en séance ou face aux habitants : on prévient, on demande, et on évite. Droit à l'image et vie privée.

6. **« Les robots vont-ils remplacer les agents de la commune ? »**
   Aujourd'hui, ils font bien des tâches précises (nettoyage, logistique). Un robot polyvalent autonome n'existe pas encore de façon fiable. L'IA change les tâches de bureau plus vite que les métiers de terrain, avec un accompagnement des équipes à prévoir.

---

## 8. Quiz (4 questions)

**Q1. Que veut dire « connecter » une IA à son agenda ?**
- A. Lui donner votre mot de passe de messagerie
- **B. Lui ouvrir une porte précise, avec des droits limités, pour qu'elle consulte l'agenda**
- C. Installer l'IA dans le téléphone
- D. Copier l'agenda sur une clé USB

*Explication : c'est un badge d'accès à une seule porte, que vous pouvez reprendre.*

**Q2. Parmi ces éléments, lequel ne doit JAMAIS être branché sur une IA grand public ?**
- A. Votre agenda de la semaine
- B. Un document de travail sans donnée personnelle
- **C. Un dossier d'aide sociale d'habitants**
- D. Vos notes de préparation d'un discours

*Explication : les dossiers sociaux sont des données sensibles, soumises au secret et au RGPD.*

**Q3. Que signifie la règle « P.D.V. » ?**
- A. Prudence, Distance, Vitesse
- B. Public, Direct, Visible
- **C. Permissions, Durée, Visibilité (qui voit quoi)**
- D. Politique, Droit, Vote

*Explication : on donne le minimum de droits, pour un temps limité, en sachant qui voit les données.*

**Q4. Où en sont les robots humanoïdes domestiques aujourd'hui ?**
- A. Ils équipent déjà la plupart des foyers
- **B. Ils sont en précommande ou en pilote, avec des livraisons annoncées mais encore peu prouvées**
- C. Ils sont interdits en Europe
- D. Ils existent seulement dans les films

*Explication : quelques offres existent (par exemple en précommande aux États-Unis), mais ce n'est pas un produit courant, à vérifier au moment de la séance.*

---

## 9. Liste des points « à vérifier » avant la séance
- Prix, disponibilité et fonctions en français des Meta Ray-Ban Display (sources contradictoires sur les dates).
- Livraisons réelles de 1X NEO et offre en Europe.
- Contenu exact de la note CNIL sur l'IA agentique (juillet 2026).
- Offres Microsoft 365 / Copilot pour collectivités et conditions de réutilisation des données.
- Règles d'enregistrement en séance du conseil et en réunion (CNIL, préfecture, règlement intérieur).
- Obligation de mention « généré avec l'IA » pour les publications.
- Fonctionnement exact de l'outil de démo (Jarvis, branding) le jour J.

## 10. Sources
- [Claude, connecteurs Google Workspace](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors.md)
- [Claude, vue d'ensemble des connecteurs](https://claude.com/docs/connectors/overview.md)
- [Google, serveurs MCP Workspace](https://developers.google.com/workspace/guides/configure-mcp-servers)
- [Composio, connecter ChatGPT et Claude](https://composio.dev/blog/how-to-connect-chatgpt-and-claude-to-your-apps-safely-today)
- [CNIL, IA agentique et données personnelles](https://cnil.fr/fr/node/168729)
- [Banque des Territoires, CNIL et services publics](https://www.banquedesterritoires.fr/la-cnil-publie-ses-recommandations-sur-lusage-de-lia-dans-les-services-publics)
- [Meta France, Ray-Ban Display](https://about.fb.com/fr/news/2026/09/meta-ray-ban-display-plus-utiles-et-accessibles-a-davantage-de-personnes/)
- [1X, NEO](https://1x.tech/discover/neo-home-robot) ; [The Robot Report](https://www.therobotreport.com/1x-announces-pre-order-launch-neo-humanoid-robot/) ; [Humanoid.guide](https://humanoid.guide/home-humanoid-robots-advance-as-tesla-1x-agility-scale-up/)
