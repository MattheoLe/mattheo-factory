# 08 — Et après ? Parcours, web coding et déclinaisons métier

> Analyse rédigée en novembre 2026 pour répondre à la question du formateur : « C'est quoi la suite de cette formation ? Une formation web coding aussi, on peut en parler. C'est quoi les prémices, ce qu'on va chercher, c'est quoi peut-être par métier ? »
>
> Sources lues : `docs/CATALOGUE.md`, `docs/PRD.md`, les 16 modules de `content/formations/ia-generative/modules/`, les `index.mdx` des 14 formations (13 sur 14 sont encore des fiches « Contenu à rédiger »).
>
> **Statut : proposition.** Rien ici n'est validé. Les changements de catalogue proposés (fusions, nouvelles formations, renommages) demandent une décision du porteur de projet, puis une mise à jour de `CATALOGUE.md`, un ADR dans `DECISIONS.md` et sans doute une version de PRD (une notion de « parcours » sur le site est un changement de périmètre).

---

## 0. En une page

- **Le catalogue actuel est une liste, pas un parcours.** On y trouve 14 formations rangées par pilier (Technologie, Produits, Idées, Impact, Grand public), mais rien n'indique *dans quel ordre* les suivre. Les niveaux (découverte / intermédiaire / expert) portent sur *la profondeur à l'intérieur d'une formation*, pas sur *la progression d'une formation à l'autre*.
- **Il y a deux vrais doublons avec le pilote** : `vrai-ou-faux` reprend largement les séquences 07 (prévention) et 08 (atelier deepfake), et `ia-au-quotidien` recoupe le pilote dans sa version seniors/jeunes. Et **un trou au milieu** : rien entre « je comprends » (pilote) et « j'automatise » (`agents-ia`) pour celui qui veut simplement *s'en servir au travail*, dans *son* métier.
- **Je propose un parcours en 5 marches** : **Comprendre → Utiliser → Créer → Automatiser → Construire**, avec une passerelle « métier » à chaque marche et l'IA responsable en fil rouge plutôt qu'en formation isolée.
- **Web coding** : c'est la pièce qui manque à la marche « Créer ». Je propose de **fusionner `prototyper-avec-ia` dans une formation « Créer son site ou son appli avec l'IA, sans être développeur »**, qui devient la marche 3, et de garder `agentic-coding` comme marche 5 pour les profils techniques. Le formateur a un avantage rare : *ce site est la preuve vivante*.
- **Par métier** : pas 10 formations de plus. Un **module « Atelier métier » de 30 à 45 min** branchable à la fin du pilote (format demi-journée) et de `art-du-prompt`, avec une banque de cas par métier ; et **2 ou 3 formations dédiées** seulement là où la demande B2B est forte (RH, commercial/marketing, fonction publique ou enseignants).
- **Les prémices** : un pré-questionnaire de 5 questions, un compte gratuit créé avant (pour les formats ≥ demi-journée), puis un après structuré : récap envoyé à J+1, défi à J+7, session de suivi visio à J+30. Argument commercial fort depuis le 2 août 2026 : l'article 4 de l'AI Act est désormais contrôlé, et les entreprises doivent pouvoir *montrer* les mesures prises pour la littératie IA de leurs équipes.

---

## 1. Critique du catalogue comme parcours

### 1.1 Ce qui fonctionne
- **Un pilote solide et généraliste** : le pilote couvre déjà le « quoi », le « comment ça marche », la balance bénéfices/risques, l'emploi, les bons réflexes, et se termine par un défi (`13-mise-en-action`). C'est une excellente **porte d'entrée unique**.
- **Des moments forts mémorables** pour chaque formation : c'est la signature de l'offre, à garder.
- **Des piliers lisibles pour un commanditaire** (Technologie / Produits / Idées / Impact).

### 1.2 Ce qui ne fonctionne pas comme parcours
| Problème | Constat | Effet |
|---|---|---|
| **Pas d'ordre** | Les piliers sont des thèmes, pas des étapes. `agents-ia` (intermédiaire/expert) et `ia-au-quotidien` (découverte) sont au même niveau visuel. | Le prospect ne sait pas par où commencer, ni quoi acheter ensuite. Pas de « suite naturelle » à vendre en fin de session. |
| **Niveaux ambigus** | `decouverte / intermediaire / expert` décrit l'aisance du public, pas la place dans un parcours. Le pilote existe en « expert » : un expert doit-il commencer par lui ? | Confusion entre « niveau du public » et « niveau de la formation ». |
| **Pas de prérequis** | Aucune fiche ne dit « à suivre après X ». | Risque de salles hétérogènes en `agents-ia` ou `agentic-coding`. |
| **Le pilote ouvre sans pointer** | `16-ouverture` se clôt sur une question philosophique (très bien), mais aucun module ne dit « et maintenant, voici la suite ». `13-mise-en-action` propose un défi solo, pas une marche suivante. | Perte de la conversion vers une 2e formation. |

### 1.3 Doublons
1. **`vrai-ou-faux` ⟷ pilote, séquences 07 et 08.** La séquence 07 traite déjà arnaques et deepfakes avec des réflexes ; l'atelier 08 *fabrique* un deepfake (ce qui est plus fort que le simple « repérer »). Si un public a suivi le pilote en demi-journée, `vrai-ou-faux` lui apporte peu.
   **Proposition** : faire de `vrai-ou-faux` le **format court et grand public** de ces séquences (1h à 2h, jeunes/seniors, en médiathèque, collège, club), en assumant la réutilisation : mêmes slides sources, assemblées autrement. Le modèle de contenu (un contenu source, plusieurs configurations) s'y prête. Le moment fort « Enquêteurs » reste spécifique.
2. **`ia-au-quotidien` ⟷ pilote en public seniors/jeunes, découverte, 1h.** Le pilote 1h découverte pour seniors *est déjà* presque « l'IA au quotidien », mais avec plus de compréhension et moins de pratique.
   **Proposition** : différencier nettement. Le pilote = **comprendre** (on écoute, on vote, on débat). `ia-au-quotidien` = **faire, téléphone en main** (on installe une appli, on fait 5 défis concrets : photo d'une ordonnance illisible → explication, lettre à l'administration, recette avec ce qu'il reste dans le frigo, traduction en voyage, résumer un courrier). C'est la **marche 2 du parcours grand public**. Sans ce recentrage, fusionner.
3. **`art-du-prompt` ⟷ pilote, séquence 10 (« Bien demander »).** Recoupement léger et sain : le pilote donne la recette (qui/quoi/pour qui/format/ton), `art-du-prompt` l'entraîne. À expliciter : `art-du-prompt` commence là où s'arrête la slide « La qualité de la réponse dépend de la demande ».
4. **`ia-responsable` ⟷ pilote 07 + 10.** Recoupement sur données, biais, réflexes. Différence à affirmer : `ia-responsable` est **organisationnel** (charte, RGPD, AI Act, gouvernance, shadow AI), pas individuel.
5. **`prototyper-avec-ia` ⟷ web coding (à créer).** Voir §3 : à fusionner.
6. **`prd-ere-ia` ⟷ `agentic-coding`.** Le PRD est la pièce centrale d'`agentic-coding` (« PRD, fichiers de contexte, revue »). `prd-ere-ia` peut rester comme formation product à part entière, mais doit être pensée comme un module partagé.

### 1.4 Trous
- **L'IA dans *mon* métier.** C'est la demande n°1 des commanditaires B2B en 2026 : « ok, mais concrètement pour mes équipes RH / commerciales / juridiques ? ». Rien au catalogue.
- **L'IA pour produire des contenus multimédias** (images, présentation, vidéo, voix). Le formateur travaille sur un agent de création vidéo : c'est une expertise différenciante non exploitée. Candidat : « Créer des visuels et des vidéos avec l'IA » (marche 3).
- **Les assistants personnalisés et les connecteurs** (GPTs/Projets/Gems, assistant branché sur ses documents, Copilot dans la suite bureautique). C'est l'étape intermédiaire entre le prompt et l'agent, celle que la majorité des salariés va vraiment vivre. Aujourd'hui elle tombe entre `art-du-prompt` et `agents-ia`.
- **Le suivi.** Aucune offre d'après-session (J+30, communauté, « clinique IA »). Pour le B2B, c'est ce qui transforme une intervention en accompagnement.
- **La littératie IA « certifiable » pour l'AI Act.** Un commanditaire cherche une **preuve** (feuille d'émargement, objectifs, contenu, évaluation) : le quiz final (`14-quiz-final`) et l'avis (`15-avis`) existent déjà, il manque l'attestation et la traçabilité. À noter : ADR-001 exclut comptes et certificats en v1 ; une attestation PDF générée hors site suffit.

---

## 2. Le parcours proposé : 5 marches

### 2.1 Principe
On distingue enfin deux axes :
- **La marche** (où j'en suis dans mon rapport à l'IA) : c'est le parcours.
- **Le niveau** (découverte / intermédiaire / expert) : l'aisance du public *dans* une formation. Il reste tel quel dans le configurateur.

Chaque marche répond à une question simple, que le participant peut se poser lui-même :

| Marche | Question du participant | Résultat en sortie |
|---|---|---|
| **1. Comprendre** | « C'est quoi, et est-ce que je peux m'y fier ? » | Un modèle mental juste, 5 réflexes |
| **2. Utiliser** | « Comment m'en servir vraiment, chaque jour ? » | Des usages installés, des prompts qui marchent, un assistant à soi |
| **3. Créer** | « Qu'est-ce que je peux fabriquer avec ? » | Un objet tangible : site, appli, visuel, vidéo, idées |
| **4. Automatiser** | « Comment la faire travailler pour moi ? » | Un agent ou un workflow qui tourne sur une vraie tâche |
| **5. Construire** | « Comment en faire un produit, une stratégie, une équipe ? » | Un projet outillé (PRD, code, roadmap, plan d'adoption) |

**Fil rouge transverse : Responsable.** Chaque marche contient sa séquence « risques » adaptée (marche 1 : arnaques et données perso ; marche 3 : sécurité de ce qu'on publie ; marche 4 : un agent qui agit en votre nom ; marche 5 : gouvernance). `ia-responsable` reste une formation à part pour managers/dirigeants, en parallèle des marches 2 à 5.

### 2.2 Positionnement des formations

```
                     MARCHE 1        MARCHE 2           MARCHE 3              MARCHE 4          MARCHE 5
                     Comprendre      Utiliser           Créer                 Automatiser       Construire
─────────────────────────────────────────────────────────────────────────────────────────────────────────────
Tous publics         ia-generative → art-du-prompt  →  web-coding (NOUVEAU) → agents-ia       → agentic-coding (tech)
(B2B)                (PILOTE)        assistant-perso    creativite-augmentee                     prd-ere-ia (product)
                                     (NOUVEAU, opt.)    contenus-ia (NOUVEAU)                    fondamentaux-pm
                                     + Atelier métier   design-thinking-express                  
                                       (NOUVEAU module)                                          
Grand public         ia-generative → ia-au-quotidien →  web-coding « mon     (rarement)
(jeunes, seniors)    (1h–2h)         vrai-ou-faux       petit site » (2h)
Managers/dirigeants  ia-generative → ia-responsable  →  ia-strategie       →  embarquer-son-equipe
                     (format dirig.)                                                                   
```

### 2.3 Prérequis et enchaînements

| Formation | Marche | Prérequis conseillé | Peut se passer de… si |
|---|---|---|---|
| `ia-generative` (pilote) | 1 | Aucun | Le public utilise déjà l'IA chaque semaine → aller direct en 2, avec un « rappel 15 min » des réflexes |
| `ia-au-quotidien` | 2 (GP) | Pilote 1h, ou aucun | — |
| `vrai-ou-faux` | 1–2 (GP) | Aucun ; à **ne pas** vendre après un pilote demi-journée | — |
| `art-du-prompt` | 2 | Pilote | Usage hebdo de l'IA |
| Atelier métier (module) | 2 | Pilote ou `art-du-prompt` | — |
| `web-coding` | 3 | `art-du-prompt` conseillé ; avoir créé un compte (voir §5) | Bonne pratique des assistants |
| `creativite-augmentee` | 3 | Pilote | — |
| `agents-ia` | 4 | `art-du-prompt` **obligatoire** (ou test d'entrée) | — |
| `agentic-coding` | 5 | `web-coding` *ou* profil développeur | Profil dev confirmé |
| `prd-ere-ia` | 5 | `fondamentaux-pm` ou métier product | — |
| `ia-responsable` | transverse | Pilote conseillé | — |
| `ia-strategie` / `embarquer-son-equipe` | 5 (managers) | Pilote (format dirigeants) | — |

### 2.4 L'enchaînement depuis le pilote (ce qu'on ajoute au pilote)
Sans toucher à la structure, trois petites choses dans le pilote créent la passerelle :
1. **Dans `13-mise-en-action`** : ajouter une 2e slide « Et après ? », qui affiche **les 3 suites possibles selon le profil** (« je veux m'en servir au quotidien » → `art-du-prompt` / `ia-au-quotidien` ; « je veux créer » → `web-coding` ; « je veux comprendre les règles » → `ia-responsable`). Visibilité filtrable par public (grand public vs B2B).
2. **Dans `12-miroir`** ou au quiz : une question « Qu'aimeriez-vous faire avec l'IA ? » (mots collectés) qui sert à **orienter la suite** et nourrit la proposition commerciale au commanditaire.
3. **Le teaser du formateur** (`01-accroche`, carte « Je construis… y compris ce support ») est le meilleur pont vers le web coding : le rappeler en fin de session (« ce support, je l'ai construit avec une IA ; c'est l'objet d'une autre formation »).

---

## 3. La formation « Web coding » en détail

### 3.1 Identité
- **Titre proposé** : « Créer son site ou son appli avec l'IA, sans être développeur »
  Alternatives : « Du mot à l'appli », « Vibe coding : de l'idée à l'appli en ligne ». Éviter « vibe coding » dans le titre principal : le terme parle aux initiés et inquiète les DSI ; le garder en sous-titre et en vocabulaire.
- **Slug** : `web-coding` (ou `creer-son-appli-avec-ia`).
- **Pilier** : Produits (remplace `prototyper-avec-ia`, n° 5).
- **Marche** : 3 — Créer.
- **Promesse** : « Repartir avec votre site ou votre outil en ligne, construit en décrivant ce que vous voulez, et savoir quand ne pas le mettre en production. »
- **Moment fort** : « **De la phrase au lien** » : à la fin de la session, chaque participant (ou binôme) affiche le **QR code de son appli en ligne** sur l'écran ; la salle scanne et teste en direct sur téléphone. *Mini-salon* hérité de `prototyper-avec-ia`, mais avec un vrai lien qui fonctionne.
  Second temps fort, en ouverture : **« Ce support a été codé par une IA »** : le formateur montre en 3 minutes le repo de ce site, le `CLAUDE.md`, le PRD versionné, et fait une modification en direct avec l'agent (changer un titre, ajouter une slide). Personne d'autre que lui ne peut faire cette démo : c'est un argument de différenciation.

### 3.2 Pourquoi maintenant
- Le web coding/vibe coding est la tendance d'usage marquante de 2025-2026 : des outils (Lovable, Bolt, v0, Replit, Base44…) permettent à un non-développeur de sortir une appli fonctionnelle en une heure.
- **Mais 2026 est aussi l'année des fuites** : plusieurs incidents publics ont montré des applis créées par des non-développeurs exposant des données (base ouverte, clés dans le code, absence de contrôle d'accès). Exemple documenté : une appli hébergée par Lovable, mise en avant par la plateforme, exposait les données de quelque 18 000 utilisateurs (The Register, février 2026) ; la plateforme rappelle que **la sécurité de l'appli reste à la charge de son créateur**. **C'est exactement l'angle d'une bonne formation** : l'enthousiasme *et* le discernement, comme le pilote.
- **Les chiffres et incidents sont à vérifier avant usage en slide** (même règle que les sources « à valider » du pilote).

### 3.3 Publics et objectifs par public
| Public | Ce qu'il vient chercher | Projet type |
|---|---|---|
| **Actifs (métiers non tech)** | Arrêter d'attendre la DSI pour un petit outil | Formulaire + tableau de suivi, calculateur, page d'équipe |
| **Managers produit / innovation** | Prototyper pour convaincre, tester une idée avec de vrais utilisateurs | Prototype cliquable d'un service, landing page de test |
| **Entrepreneurs / TPE / indépendants** | Un site vitrine ou un outil client sans agence | Site vitrine, prise de RDV, devis en ligne |
| **Jeunes (lycée, étudiants)** | Créer, montrer, apprendre | Portfolio, jeu simple, site d'asso |
| **Seniors (format court)** | Faire un petit site pour une passion, une famille, une asso | Page d'un club, carnet de recettes familial |
| **Tech** | Rarement : les orienter vers `agentic-coding` | — |

### 3.4 Formats
- **2h « Mon premier site »** (grand public, découverte) : un seul outil, un site d'une page en ligne. Pas de base de données.
- **Demi-journée (format de référence, 3h30)** : un mini-outil utile avec un peu de données, mise en ligne, séquence sécurité.
- **Journée** : demi-journée + itération sur retours utilisateurs, connexion d'une base de données réelle, passage d'un outil « bulle » (Lovable/Bolt) à un vrai projet de code (export GitHub, ouverture dans Cursor ou Claude Code), et initiation au « fichier de contexte » (pont vers `agentic-coding`).

### 3.5 Déroulé minuté — demi-journée (3h30, pause incluse)

| Heure | Séquence | Durée | Contenu | Interactivité |
|---|---|---|---|---|
| 0:00 | **Accroche** | 10 | « Levez la main si vous avez déjà eu une idée d'outil sans pouvoir le faire faire. » Démo éclair : le formateur décrit une appli en une phrase, elle apparaît en 90 secondes. | Main levée, effet « waouh » |
| 0:10 | **Ce support a été codé par une IA** | 10 | Le repo de ce site, le `CLAUDE.md`, une modif en direct. Message : *ce n'est pas magique, c'est piloté*. | Démo |
| 0:20 | **Comment ça marche** | 15 | Schéma animé : « vous décrivez → l'IA écrit du code → un serveur l'exécute → un lien public ». Vocabulaire minimal : front, base de données, hébergement, déploiement, clé d'API. Différence assistant de code / générateur d'appli / agent de code. | Quiz « Où vivent vos données ? » |
| 0:35 | **Choisir son projet** | 15 | Grille « bon premier projet » : utile à quelqu'un, petit, **sans données sensibles**, testable en 1h. Chacun écrit sa « fiche projet » en 5 lignes (pour qui, quel problème, 3 fonctions max, ce qu'il ne fera pas). | Fiche papier ou dans l'outil ; tour de table express |
| 0:50 | **Le brief qui marche** | 15 | De la fiche au prompt : l'équivalent mini-PRD (contexte, utilisateurs, écrans, données, style). Montrer un mauvais brief et son résultat, puis un bon. Lien direct avec `art-du-prompt` et `prd-ere-ia`. | « Le brief piégé » : la salle corrige |
| 1:05 | **Atelier 1 : première version** | 35 | Chacun (ou en binôme) génère la V1 dans l'outil choisi. Le formateur circule. Règle : **ne pas tout demander d'un coup**. | Défi chronométré |
| 1:40 | *Pause* | 15 | | |
| 1:55 | **Itérer comme un chef de produit** | 10 | Les 4 gestes : demander une chose à la fois, montrer (capture), revenir en arrière (versions), décrire le bug plutôt que « ça marche pas ». Quand l'IA tourne en rond : repartir d'un brief propre. | Cartes « gestes » |
| 2:05 | **Atelier 2 : V2 + test croisé** | 25 | Ajouter une fonction ; puis échange de binômes : chacun teste l'appli de l'autre, note 3 retours. | Test utilisateur express |
| 2:30 | **Ne mettez pas ça en prod (pas tout de suite)** | 20 | Séquence sécurité : les 6 pièges (voir §3.7), illustrés par des incidents réels de 2026. **Moment « Tribunal »** : 6 projets fictifs, la salle vote « je publie / je publie avec précautions / je ne publie pas ». | Vote, débat |
| 2:50 | **Mise en ligne et checklist** | 15 | Publier, passer la checklist « avant de partager » (pas de données réelles, accès protégé, pas de clé dans le code, mentions légales minimales). Générer le QR code. | Checklist cochée par chacun |
| 3:05 | **Moment fort : de la phrase au lien** | 15 | Mini-salon : QR codes affichés, la salle scanne et teste. 3 coups de cœur. | Téléphones, vote |
| 3:20 | **Et après ?** | 10 | Quand passer à un vrai développeur, combien ça coûte vraiment (abonnements, crédits), la dette (personne ne sait maintenir), les suites (`agents-ia`, `agentic-coding`). Défi J+7. Avis. | Défi, avis |

**Version 2h** : supprimer 0:50 (fusionné dans l'atelier), l'atelier 2 et réduire la sécurité à 10 min ; projet = page unique sans données.
**Version journée** : après-midi = connecter une vraie base (Supabase via l'outil), règles d'accès, export vers GitHub, ouvrir le projet dans un agent de code (Claude Code / Cursor), écrire son premier fichier de contexte, corriger un bug par l'agent ; clôture avec revue de sécurité assistée par IA.

### 3.6 Outils 2026 (à vérifier et tester avant chaque session, l'offre bouge tous les trimestres)

| Famille | Outils | Pour qui | Points d'attention |
|---|---|---|---|
| **Générateurs d'appli « tout-en-un »** (on décrit, ils construisent et hébergent) | **Lovable**, **Bolt**, **Base44**, **Replit** (Agent) | Non-développeurs, format découverte | Quotas gratuits limités (prévoir assez de crédits pour une séance, ou des comptes payants le temps de la session) ; défaut de visibilité publique ; base de données intégrée à configurer |
| **Générateurs d'interface** | **v0** (Vercel), Google Stitch / AI Studio, Claude (Artifacts), ChatGPT (Canvas) | Prototype d'écran, page unique, maquettes | Excellent pour la version 2h ; peu ou pas de données |
| **Éditeurs avec IA** | **Cursor**, Windsurf, VS Code + Copilot | Profils à l'aise, format journée | Installation : à faire *avant* la session |
| **Agents de code** | **Claude Code**, Codex (OpenAI), Gemini CLI, Copilot agent | Pont vers `agentic-coding`, démo du formateur | Terminal : intimidant pour les débutants, à réserver à la démo ou à la journée |
| **Briques** | Supabase (données), GitHub (versions), Netlify / Vercel (hébergement) | Journée | Comprendre « qui détient quoi » |

**Recommandation pédagogique** : **un seul outil principal par session** (sinon la moitié du temps passe dans le support technique), choisi selon le public : v0 ou Claude/ChatGPT pour 2h ; Lovable ou Bolt pour la demi-journée ; Lovable puis Cursor/Claude Code pour la journée. **Toujours un plan B** (outil de secours et projet de démonstration préparé), comme pour l'atelier deepfake du pilote. En B2B : vérifier avec la DSI que l'outil est autorisé (sinon on forme au shadow IT…).

### 3.7 Risques à enseigner (séquence « Ne mettez pas ça en prod »)
1. **Données exposées** : base de données ouverte à tous par défaut, absence de contrôle d'accès (« n'importe qui qui devine l'adresse voit tout »). Règle : **jamais de données réelles de personnes** dans un prototype.
2. **Secrets dans le code** : clé d'API visible côté navigateur, facture surprise.
3. **Confidentialité de l'idée et du code** : ce qu'on décrit à l'outil peut servir à l'entraîner selon l'offre ; projets publics par défaut sur certaines formules gratuites.
4. **Conformité** : RGPD dès qu'on collecte un e-mail (finalité, mentions, durée de conservation), accessibilité, mentions légales ; en entreprise, politique interne et DSI.
5. **Dette et dépendance** : une appli que personne ne comprend ni ne sait maintenir ; verrouillage dans une plateforme ; coût réel des crédits à l'usage.
6. **Fausse confiance** : « ça marche sur ma démo » ≠ « ça marche pour 1 000 personnes ». Savoir **quand passer la main** à un développeur (paiement, données de santé, authentification, plus de quelques dizaines d'utilisateurs).

Message clé, cohérent avec le pilote (« garder la main ») : **« Vous êtes le chef de produit. L'IA est l'équipe de dev. Le chef de produit reste responsable de ce qui est publié. »**

### 3.8 Livrable des participants
- **Une appli ou un site en ligne**, avec son lien et son QR code.
- **Sa fiche projet** (5 lignes) et **son brief** réutilisable.
- **La checklist « avant de partager »** remplie.
- **Une carte « 3 prochaines améliorations »** issues du test croisé.
- (Journée) Le projet sur GitHub et un premier fichier de contexte.

### 3.9 Ce que ça demande au site
Composants déjà prévus dans le PRD et suffisants : schémas animés, quiz, défis chronométrés, cartes, QR codes (en pause selon ADR-014, à réactiver pour le moment fort), effet miroir. **Nouveau besoin possible** : une slide « galerie des projets » où le formateur colle les liens des participants (comme `WordCollect`, stocké dans le navigateur). À valider avant d'entrer dans le périmètre.

---

## 4. Déclinaisons par métier

### 4.1 Forme recommandée
Trois niveaux d'effort, à combiner :

| Forme | Description | Quand |
|---|---|---|
| **A. Module « Atelier métier » (30–45 min)** | Ajoutable à la fin du pilote en demi-journée (à la place ou en complément de l'atelier deepfake) et à la fin d'`art-du-prompt`. Même trame pour tous, **cas changés selon le métier**. | Par défaut. Coût de production faible : une trame + une banque de cas. |
| **B. Parcours métier d'une journée** | Pilote condensé (1h30) + `art-du-prompt` appliqué (1h30) + atelier métier long (2h) avec les documents (anonymisés) du client. | Demande B2B récurrente d'un même métier |
| **C. Formation dédiée au catalogue** | Formation à part entière avec sa fiche et son affiche. | Uniquement pour 2–3 métiers à forte demande |

**Trame du module A** (35 min) :
1. *5 min* — « Votre métier : menacé, transformé ou renforcé ? » (reprend la slide de `09-impact-emploi`, avec 3 tâches *du métier* à classer).
2. *20 min* — **Atelier en binômes** : 3 cas d'usage phares du métier, un par groupe, avec un prompt de départ et des données fictives fournies. Objectif : un résultat utilisable.
3. *5 min* — **« Le piège du métier »** : le risque spécifique (donnée sensible, erreur grave, biais).
4. *5 min* — Chacun écrit **sa première tâche à confier à l'IA lundi**, et la règle qu'il s'impose.

Côté contenu, ça s'intègre au `CONTENT_MODEL` existant : un module `kind: core` avec visibilité par public, ou une variante par métier. **Point à trancher** : les publics actuels (jeunes, actifs, managers, dirigeants, seniors, tech) ne décrivent pas les métiers. Il faudrait **une 3e dimension « métier »** dans le configurateur (ou un module par métier). C'est un changement du modèle de contenu, à valider (ADR).

### 4.2 Cas d'usage phares par métier

| Métier / fonction | 3 cas d'usage phares | Le piège du métier | Forme conseillée |
|---|---|---|---|
| **RH** | 1. Rédiger une offre d'emploi inclusive et attractive à partir d'une fiche de poste. 2. Préparer une grille d'entretien et un plan d'intégration. 3. Synthétiser des retours d'enquête interne (verbatims anonymisés). | **Tri de CV par IA = système à haut risque (AI Act, annexe III)** ; biais ; données personnelles des candidats. | **C** (formation dédiée : forte demande, enjeu réglementaire) |
| **Commercial** | 1. Préparer un rendez-vous (synthèse publique d'un compte, questions de découverte). 2. Rédiger une proposition et des relances personnalisées. 3. S'entraîner : jeu de rôle avec l'IA en client difficile, traitement d'objections. | Données clients et CRM dans un outil non autorisé ; promesses inventées par l'IA dans une offre. | **C** couplé marketing |
| **Marketing / communication** | 1. Décliner un message par cible et par canal (post, newsletter, script). 2. Créer visuels et courtes vidéos (lien avec l'expertise vidéo du formateur). 3. Analyser une veille ou des avis clients. | Droits d'auteur et droit à l'image ; transparence sur les contenus générés (obligations de l'AI Act sur les contenus synthétiques) ; ton générique. | **C** (avec RH et commercial) ou parcours **B** avec `contenus-ia` |
| **Finance / comptabilité** | 1. Expliquer et documenter une formule ou un tableur complexe ; générer des formules. 2. Rédiger le commentaire d'un reporting à partir de chiffres. 3. Préparer une checklist de clôture ou une procédure. | **Erreurs de calcul** présentées avec assurance ; données financières confidentielles. Règle : l'IA *explique* et *rédige*, le tableur *calcule*. | **A** |
| **Juridique** | 1. Résumer un contrat et lister les clauses à risque. 2. Comparer deux versions d'un document. 3. Vulgariser une règle pour les opérationnels (FAQ interne). | **Jurisprudence inventée** (cas de sanctions d'avocats documentés) ; secret professionnel. Vérification systématique des sources. | **A** (+ `ia-responsable` pour la partie AI Act) |
| **Enseignants / formateurs** | 1. Différencier un exercice en 3 niveaux. 2. Créer un quiz ou une grille d'évaluation. 3. Préparer une séance « apprendre aux élèves à vérifier l'IA » (reprendre le défi « un sujet que je connais bien »). | Triche et détecteurs non fiables ; données des élèves ; dépendance. | **C** possible (grand volume, lien avec `vrai-ou-faux` pour les élèves) |
| **Santé / soignants** | 1. Reformuler une consigne de soin en langage simple ou dans une autre langue. 2. Préparer des supports d'éducation thérapeutique. 3. Résumer de la littérature ou des recommandations (avec sources). | **Aucune donnée de patient dans un outil grand public** ; diagnostic par IA hors dispositif médical certifié ; hallucinations. Le MASAI du pilote (05) sert d'accroche positive. | **A** avec grande prudence ; **B** pour établissements |
| **Artisans / TPE / commerçants** | 1. Répondre aux avis clients, rédiger devis et e-mails. 2. Créer posts, visuels et fiche Google de l'entreprise. 3. Faire son site vitrine (→ `web-coding` en 2h). | Coût des abonnements ; arnaques visant les TPE (faux fournisseur, deepfake vocal) ; mentions légales du site. | **B** « Mon entreprise et l'IA » (pilote 1h + usages + mini-site), format CCI/CMA |
| **Fonction publique / collectivités** | 1. Simplifier un courrier administratif (langage clair). 2. Synthétiser une consultation ou un compte rendu de conseil. 3. Préparer une FAQ usagers. | Souveraineté et outils autorisés (outils d'État comme Albert, politiques internes) ; égalité de traitement ; transparence vis-à-vis de l'usager. | **C** ou **B** (marchés publics : prévoir un format répétable) |
| **Product / tech** | 1. Écrire et challenger un PRD, des user stories. 2. Prototyper (→ `web-coding`). 3. Coder avec des agents, revue de code (→ `agentic-coding`). | Fuite de code propriétaire ; dette technique ; sécurité. | Déjà couvert : `prd-ere-ia`, `agentic-coding`, `fondamentaux-pm` |

### 4.3 Recommandation métier
- **Commencer par le module A**, avec 4 banques de cas : RH, commercial/marketing, fonction publique, enseignants. Ce sont les demandes les plus fréquentes et les plus faciles à rendre concrètes.
- **Une seule formation dédiée en premier** : « **L'IA pour les RH** » (ou « RH, recrutement et IA ») : l'enjeu réglementaire (haut risque AI Act) en fait une formation à forte valeur pour un commanditaire, et elle se vend seule.
- **Banques de cas avec données fictives prêtes** (fausses fiches de poste, faux contrats, faux reportings) : c'est le vrai travail de production, et c'est ce qui rend l'atelier sûr.

---

## 5. Les prémices : avant et après

### 5.1 Avant la session
**Ce qu'on va chercher** : connaître la salle pour régler le niveau, le public et les cas métier dans le configurateur ; supprimer les frictions techniques (comptes, accès) qui mangent le temps d'atelier.

**Pré-questionnaire (5 questions, 2 minutes, envoyé J-7 par le commanditaire)** :
1. À quelle fréquence utilisez-vous une IA (ChatGPT, Le Chat, Copilot, Gemini, Claude…) ? *Jamais / parfois / chaque semaine / chaque jour*
2. Pour quoi faire, en une phrase ?
3. Votre métier ou votre fonction ?
4. Une tâche de votre quotidien que vous aimeriez confier à l'IA ?
5. Votre principale crainte ou question sur l'IA ?

→ Q1 fixe le niveau, Q3 le module métier, Q4 alimente les cas de l'atelier, Q5 alimente le miroir (`12-miroir`) et la séquence risques. *Ce questionnaire passe par un formulaire externe (pas de backend, ADR-001).*

**Compte gratuit créé avant ?**
| Formation | Compte avant ? | Quoi |
|---|---|---|
| Pilote (1h–2h) | **Non** | Le pilote est conçu sans écran pour les participants. C'est une force : aucune barrière. |
| Pilote demi-journée avec atelier métier | Conseillé | Un assistant autorisé par l'entreprise (souvent Copilot) ou un compte gratuit |
| `art-du-prompt`, `ia-au-quotidien` | **Oui** | Un assistant sur le téléphone ou l'ordinateur ; tutoriel d'une page envoyé J-7 |
| `web-coding` | **Oui, obligatoire** | Compte sur l'outil retenu + test de connexion J-2 ; en entreprise, validation DSI de l'outil |
| `agents-ia`, `agentic-coding` | Oui + installation | Installation guidée, prérequis vérifié |

**Règle de prudence** : ne jamais demander aux participants de créer un compte sur un outil non validé par leur employeur ; proposer une alternative (démo projetée, binôme).

**Côté formateur** : fiche commanditaire (objectif, public, outils autorisés, politique de données), test des outils la veille, plan B.

### 5.2 Après la session
**Ce qu'on va chercher** : que l'usage s'installe (la mémoire d'une formation chute vite sans pratique) ; une preuve pour le commanditaire (AI Act art. 4) ; la suite naturelle (marche suivante).

| Quand | Quoi | Support |
|---|---|---|
| **J0** (fin de session) | Défi de la semaine (déjà dans `13-mise-en-action`) + « Et après ? » (3 suites) + avis (`15-avis`) | Slides existantes |
| **J+1** | **Récap envoyé** : les 5 réflexes, les prompts de la séance, les ressources, les mots du miroir (avant/après), le lien vers la suite. Une page, belle, dans la DA. | Export PDF (question ouverte du PRD §6) ou page récap statique |
| **J+7** | Relance « défi » : « Avez-vous testé l'IA sur un sujet que vous maîtrisez ? Qu'avez-vous repéré ? » | E-mail par le commanditaire |
| **J+30** | **Session de suivi en visio (45–60 min)** : retours d'expérience, 3 réussites, 3 blocages résolus en direct, questions nouvelles. Option payante, très appréciée en B2B. | Visio |
| **Continu** (option) | Communauté : canal Teams/Slack interne au client animé par ses « ambassadeurs IA » (lien avec `embarquer-son-equipe`). En grand public : pas de communauté gérée par le formateur, renvoyer vers des ressources publiques. | Chez le client |
| **Pour le commanditaire** | **Attestation de sensibilisation** (objectifs, contenu, durée, émargement, résultats agrégés du quiz) utile comme élément de preuve des mesures de littératie IA (AI Act art. 4) | Document hors site |

**Point réglementaire (à vérifier avec un juriste avant d'en faire un argument commercial)** : l'article 4 de l'AI Act s'applique depuis février 2025 ; l'omnibus numérique sur l'IA (règlement (UE) 2026/1744, en vigueur depuis fin juillet 2026) a reformulé l'obligation, qui consiste désormais à *prendre des mesures pour favoriser* la littératie IA du personnel, plutôt qu'à *garantir un niveau suffisant* ; et la supervision par les autorités nationales a commencé le 2 août 2026. L'obligation reste, donc la demande de formation reste, mais **aucune formation ne « met en conformité » à elle seule** : formuler l'argument avec prudence.

---

## 6. Recommandations priorisées

| Priorité | Action | Pourquoi | Effort |
|---|---|---|---|
| **P0** | **Ajouter « Et après ? » au pilote** (2e slide dans `13-mise-en-action`, filtrée par public) | Coût quasi nul, crée la conversion vers la suite | XS |
| **P0** | **Décider le modèle « marches »** et l'ajouter à `CATALOGUE.md` (champ `step: 1–5` + `prerequisites`) — ADR + nouvelle version de PRD si le site affiche le parcours | Rend le catalogue lisible pour les commanditaires | S (doc), M (site) |
| **P1** | **Créer `web-coding` en fusionnant `prototyper-avec-ia`** (garder le slug ou rediriger) | Formation différenciante, le formateur en est la preuve, demande forte, pont vers `agentic-coding` | L |
| **P1** | **Rédiger `art-du-prompt`** (déjà v1) en le branchant explicitement sur la séquence 10 du pilote | Marche 2 indispensable : sans elle, le parcours a un trou dès la 2e marche | M |
| **P1** | **Module « Atelier métier »** + 4 banques de cas (RH, commercial/marketing, fonction publique, enseignants) | Répond à la question n°1 des commanditaires ; réutilisable partout | M |
| **P2** | **Kit avant/après** : pré-questionnaire, récap J+1, offre J+30, attestation | Transforme une intervention en accompagnement, argument AI Act | S |
| **P2** | **Recentrer `ia-au-quotidien`** sur la pratique au téléphone ; **réutiliser les séquences 07–08** pour `vrai-ou-faux` | Supprime les doublons ; production très réduite | S–M |
| **P2** | **Formation dédiée « L'IA pour les RH »** | Seule formation métier à créer tout de suite (enjeu haut risque) | M |
| **P3** | **« Créer des visuels et des vidéos avec l'IA »** (marche 3) | Expertise vidéo du formateur, différenciant | M |
| **P3** | **Assistant personnel / connecteurs** comme module d'`art-du-prompt` (niveau intermédiaire) plutôt qu'une formation de plus | Comble l'écart prompt → agent | S |
| **P3** | `agents-ia`, puis `agentic-coding` (qui réutilise ce repo comme cas) | Marches 4–5 ; public plus restreint | L |

**À fusionner / simplifier** :
- `prototyper-avec-ia` → `web-coding` (fusion).
- `vrai-ou-faux` → déclinaison grand public des séquences 07–08 du pilote (même source, configuration différente).
- `ia-au-quotidien` → recentrer ; sinon fusionner dans le pilote format 1h–2h grand public.
- `prd-ere-ia` → garder, mais concevoir son cœur comme module partagé avec `agentic-coding` et `web-coding` (le « brief qui marche »).

**Questions à trancher par le porteur de projet** (ne pas inventer) :
1. Valide-t-on le modèle à 5 marches, et le site doit-il l'afficher (changement de périmètre, PRD v0.5) ?
2. Ajoute-t-on une dimension « métier » au configurateur (modèle de contenu), ou des modules séparés par métier ?
3. Fusion `prototyper-avec-ia` → `web-coding` : quel titre, quel slug ?
4. L'offre de suivi J+30 et l'attestation font-elles partie de l'offre (et donc du site) ?
5. Peut-on montrer le repo de ce site en formation (question de marque employeur déjà ouverte au PRD §6 : mention d'onepoint) ?

## Incohérences relevées entre les docs
- `art-du-prompt` exclut les seniors (`actifs, jeunes, managers`), alors que le parcours grand public proposé (pilote → `ia-au-quotidien`) suppose que les seniors apprennent aussi à bien demander : à clarifier lors du recentrage d'`ia-au-quotidien`.
- Le PRD liste les QR codes en v1 alors que l'ADR-014 (cité par le PRD v0.4) met le mode QR code en pause : le moment fort proposé pour `web-coding` en dépend.
- Le pilote existe en niveau « expert » alors qu'il est la marche 1 : à garder (un public expert peut vouloir la version « pourquoi l'IA s'est trahie »), mais à expliquer dans la fiche.

---

## Sources (à vérifier avant usage en slide)
- [White & Case — EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [Lewis Silkin — The Digital Omnibus on AI enters into force (juillet 2026)](https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo)
- [KI-Campus — AI Omnibus recalibrates Article 4, AI literacy remains mandatory](https://ki-campus.org/en/blog/eu-ai-act-ai-omnibus-recalibrates-article-4-ai-literacy-remains-mandatory)
- [Modulos — AI Act article 4, AI literacy training by role](https://www.modulos.ai/blog/eu-ai-act-article-4-ai-literacy-training-by-role)
- [The Register — Lovable-hosted app littered with basic flaws exposed 18K users (février 2026)](https://www.theregister.com/2026/02/27/lovable_app_vulnerabilities)
- [eWeek — Thousands of AI vibe coding apps may expose sensitive data](https://www.eweek.com/news/ai-vibe-coding-apps-data-leaks/)
- [The Next Web — Lovable left thousands of projects exposed for 48 days](https://thenextweb.com/news/lovable-vibe-coding-security-crisis-exposed)
