# 05 — Adaptation au temps et au public : audit et propositions

**Formation** : `ia-generative` (pilote) · **Date** : novembre 2026 · **Statut** : analyse, rien n'est codé.
**Sources lues** : `docs/CONTENT_MODEL.md`, `docs/DECISIONS.md` (ADR-003, 004, 012, 014), `docs/REVIEW-2026-10-30.md` §3, `docs/formations/ia-generative/storyboard.md`, `content/formations/ia-generative/index.mdx` et les 16 modules, `velite.config.ts`, `lib/session.ts`, `lib/canvas/model.ts`, `lib/content.ts`, `components/adapt/*`, `components/presenter/{SessionContext,ModuleGate,Deck}.tsx`, `app/formations/[slug]/{configurer,session}`.

**Objectif du formateur** : adapter la formation « en un clic » selon le **temps** (1 h, 2 h, demi-journée, plus) et le **profil** (experts, seniors, juniors, étudiants, managers, dirigeants, tech…) : vulgarisation, exemples, cas d'usage, démos.

> ⚠️ Tous les faits, chiffres et cas cités ci-dessous comme **nouveaux** (absents du pilote) sont des pistes à **valider** par le formateur avant intégration, comme le reste des contenus du pilote.

---

## Synthèse en 10 points

1. **Le pilote s'adapte surtout au temps, très peu au public.** Sur **94 slides**, **7** varient selon le niveau (7 %) et **1 seule** selon le public (≈ 1 %).
2. **Le niveau `intermediaire` n'a aucun contenu propre** : il n'est jamais ciblé positivement, c'est « découverte moins deux slides ».
3. **En 1 h, aucune adaptation au public n'est jouée** : la seule variante de public (séquence 04) est absente du format 1 h.
4. **Les durées ne dépendent pas du niveau** : en expert, la séquence 02 perd 6 slides sur 10 mais garde 8 min dans le minutage.
5. **Le format ne choisit que des séquences**, pas des slides : en 1 h, la séquence 03 passe de 14 à 10 min… avec exactement les mêmes 10 slides.
6. **Les publics demandés ne correspondent pas aux clés** : « étudiants » et « juniors » sont fondus dans `jeunes` / `actifs` ; « experts » est un **niveau**, pas un public.
7. **Un seul public par session** (`public=` accepte une seule clé) : pas de public mixte, alors que c'est le cas le plus fréquent en entreprise.
8. **Pas de presets** : le formateur doit recomposer niveau + public + format + décochages à chaque fois, et les démos/arnaques ne sont pas sélectionnables.
9. **Le principe ADR-004 tient**, à condition d'ajouter 4 briques légères : `<Variants>/<Example>`, `<Format>`, `presets` dans le frontmatter, et un aperçu des variantes.
10. **Risque ADR-014** : la conversion du pilote au format canvas (E5) perdra toute l'adaptation si la « visibilité niveau / public / format » (E3) n'est pas faite avant, avec le même moteur de règles.

---

## 1. Audit de l'adaptation actuelle

### 1.1 Comment ça marche aujourd'hui (code)

| Brique | Fichier | Comportement |
|---|---|---|
| Clés | `velite.config.ts` **et** `lib/session.ts` (dupliquées) | Niveaux `decouverte · intermediaire · expert` ; publics `jeunes · actifs · managers · dirigeants · seniors · tech` ; formats `1h · 2h · demi-journee · journee`. |
| URL | `lib/session.ts` → `parseSessionConfig` | `niveau` (défaut `decouverte`), `public` (**une** clé ou `null`), `format` (défaut `2h` s'il existe, sinon le premier), `modules` (liste d'ids). |
| Séquences par format | `index.mdx` → `formats` | Liste ordonnée d'ids par format. L'ordre réel reste celui des fichiers (`getModules` trie par id). |
| Durées | module → `duration` (réf. 2 h) + `durations` par format | Aucune dépendance au niveau ni au public. |
| Séquence masquée par niveau | module → `levels[]` + `ModuleGate` | **Jamais utilisé** dans le pilote. |
| Bloc par niveau | `<Level is / not>` | Matcher partagé `matches()` (dans `SessionContext.tsx`). |
| Bloc par public | `<Audience is / not>` | Sans public choisi, seuls les blocs `not` s'affichent ; les blocs `is` sont masqués. |
| Configurateur | `SessionForm.tsx` | 1 select niveau, 1 select public (« Tous publics » = `null`), radio format, cases à décocher, total des minutes. |
| Canvas | `lib/canvas/model.ts` | `CanvasModule.levels` existe ; **aucune visibilité** au niveau slide ou élément (prévu en E3). |

### 1.2 Comptage précis des variantes

**Blocs conditionnels : 9 au total** (5 `<Level>`, 4 `<Audience>`), concentrés dans **3 séquences sur 16**.

| Séquence | Slides | `<Level>` | `<Audience>` | Slides concernées |
|---|---|---|---|---|
| 02 C'est quoi l'IA ? | 10 | 4 blocs : 2 × `not="expert"` (1 + 3 slides), 2 × `is="decouverte"` (1 + 1 slide) | — | 6 slides |
| 03 Comment ça marche | 10 | 1 bloc `is="expert"` (tokens / température / contexte) | — | 1 slide |
| 04 Ce qu'elle fait bien | 9 | — | 4 blocs dans **une seule slide** (« Concrètement, pour vous ») : `seniors`, `jeunes`, `actifs+managers+dirigeants+tech`, générique (`not` les 6) | 1 slide |
| 13 autres séquences | 65 | 0 | 0 | 0 |
| **Total** | **94** | **5** | **4** | **8 slides (8,5 %)** |

**Slides projetées par niveau** (format 2 h, soit les 89 slides hors atelier 08) :

| Niveau | Slides vues | Contenu propre |
|---|---|---|
| Découverte | 88 | 2 slides (définition « programme qui apprend », « reconnaître ou créer ») |
| Intermédiaire | 86 | **aucun** |
| Expert | 83 | 1 slide (« trois réglages ») |

**Publics réellement distingués** : 3 variantes de contenu + 1 générique, sur 4 lignes de liste. `managers`, `dirigeants` et `tech` reçoivent **exactement** le même contenu qu'`actifs`.

**Adaptations « à l'oral seulement »** (dans `<Notes>`, visibles quel que soit le réglage) : 5 mentions — 02 (comportement par niveau), 03 (« **Expert** : embeddings, cosinus, biais »), 06 (« **Expert** : moyenne statistique »), 07 (voix clonée → seniors / jeunes ; visio truquée → actifs / managers / dirigeants). Elles montrent l'intention, mais ne s'affichent pas de façon ciblée en vue présentateur.

**Levels de modules** : 0 module sur 16 utilise `levels[]`.

**Durées par format** :

| Module | 2 h (réf.) | 1 h | Demi-journée |
|---|---|---|---|
| 01 Accroche | 8 | 8 | 8 |
| 02 C'est quoi l'IA ? | 8 | — | 12 |
| 03 Comment ça marche | 14 | 10 | 20 |
| 04 Ce qu'elle fait bien | 12 | — | 25 |
| 05 Ce qu'elle rend possible | 8 | — | 12 |
| 06 Où elle se trompe | 15 | 12 | 20 |
| 07 Prévention | 12 | 8 | 18 |
| 08 Atelier deepfake | — | — | 30 |
| 09 L'IA et l'emploi | 10 | — | 15 |
| 10 Bien l'utiliser | 6 | 6 | 6 |
| 11 Récap | 3 | 3 | 3 |
| 12 Miroir | 4 | 4 | 4 |
| 13 Mise en action | 2 | — | 2 |
| 14 Quiz final | 8 | — | 10 |
| 15 Avis | 2 | — | 2 |
| 16 Ouverture | 2 | 2 | 2 |
| **Total** | **114 min** (15 séq.) | **53 min** (8 séq.) | **189 min** (16 séq.) |

8 modules sur 16 ont au moins une durée spécifique ; 5 overrides pour 1 h, 9 pour la demi-journée. Le format `journee` est déclaré dans les clés mais aucune formation ne l'utilise.

### 1.3 Les trous : séquences identiques pour tous les publics

**13 séquences sur 16 sont strictement identiques pour tous les publics et tous les niveaux.** Les plus problématiques, parce que c'est là que le public fait la différence :

| Séquence | Pourquoi c'est un trou |
|---|---|
| **04 — les 3 démos** | Démo texte toujours sur « l'inflation expliquée à 10 ans », démo vidéo toujours « phare breton » : rien pour un étudiant (réviser), un manager (compte rendu), un dev (code). Le storyboard prévoyait « Exemples adaptés au public » : fait pour 1 slide sur 9. |
| **05 — ce qu'elle rend possible** | Santé, AlphaFold, météo pour tous. Un comité de direction attend des gains de productivité sourcés et des cas d'entreprise. |
| **06 — où elle se trompe** | Un seul cas d'hallucination (avocat, *Mata v. Avianca*) : parlant pour actifs et dirigeants, lointain pour seniors et étudiants (citation inventée dans un mémoire), et rien pour les tech (paquets de code inventés). Le jeu « Humain ou IA ? » utilise toujours de la poésie classique. |
| **07 — les arnaques** | Les 3 arnaques sont jouées pour tous, dans le même ordre, alors que les notes elles-mêmes disent laquelle compte pour qui. Aucune arnaque propre aux étudiants (faux recruteur, sextorsion par deepfake) ni aux tech (injection de prompt). |
| **09 — emploi** | Chiffres WEF mondiaux pour tous. Le storyboard prévoyait « Chiffres adaptés au public ». Peu pertinent tel quel pour des seniors retraités ; à recentrer « mon premier emploi » pour étudiants et juniors, « mon équipe » pour managers. |
| **10 — bien l'utiliser** | Un seul exemple de prompt (« mail au propriétaire »). C'est la séquence la plus actionnable, donc celle où l'exemple du public compte le plus. |
| **13 — mise en action** | Défi identique. Storyboard : « Usage adapté au public » — non fait. |
| **14 — quiz final** | 10 questions identiques. Storyboard : « Questions adaptées au niveau » — non fait. |

### 1.4 Incohérences relevées

**Publics demandés vs clés existantes**

| Public demandé | Clé actuelle | Problème |
|---|---|---|
| Étudiants | `jeunes` | `jeunes` mélange lycéens, étudiants, 18-25 ans hors études. Les exemples actuels (réviser, stage, lettre de motivation) sont déjà « étudiants ». |
| Juniors | aucune (`jeunes` ou `actifs`) | Un junior en poste n'est ni étudiant ni actif expérimenté : besoins propres (premier emploi, montée en compétences, peur d'être remplacé sur les tâches d'entrée). |
| Experts | `expert` est un **niveau** | Ambigu : « experts » = utilisateurs avancés d'IA (niveau) ou « experts métier » (médecins, juristes, ingénieurs) qui sont débutants en IA ? **Question à trancher par le formateur.** |
| Managers, dirigeants, seniors, tech | identiques | OK, mais `managers`, `dirigeants` et `tech` n'ont aucun contenu propre. |
| Grand public | `null` (« Tous publics ») | Pas de clé : impossible de cibler un exemple « grand public » distinct du générique. |

**Niveau vs public**

- `tech` (public) et `expert` (niveau) se recouvrent ; rien n'empêche « tech + découverte » ou « seniors + expert ». Certaines combinaisons ont du sens (un senior ingénieur retraité), mais le configurateur ne propose **aucun niveau par défaut selon le public**.
- `CONTENT_MODEL.md` et `REVIEW` §3 disent que le public « change les exemples, pas le fond ». C'est faux pour `dirigeants` (gouvernance, AI Act, responsabilité) et `tech` (fonctionnement interne) : le public doit pouvoir changer **l'angle**, pas seulement l'exemple.

**Format vs contenu**

- En 1 h, 03 (10 slides dont un moment « waouh » de 4 min) doit tenir en 10 min, et 06 en 12 min alors que ses notes annoncent **12 min pour le seul jeu** « Humain ou IA ? » (4 extraits + photo + images virales). Sans `<Format>`, rien ne s'allège : c'est au formateur de sauter des slides en direct.
- En 1 h, le récap (11) annonce « elle soigne… transforme des emplois » alors que 05 et 09 ne sont pas joués : le récap promet des contenus absents.
- En 1 h, 02 est absent : la salle n'a jamais la définition de l'IA ni les familles (« poupées russes »). Pour un public découverte, c'est le socle.
- En 1 h, 04 est absent : la moitié « formidable » du message clé (« un outil formidable quand on s'en sert bien ») n'est jamais montrée.
- La demi-journée (3 h 09 nets) n'a **pas de pause** prévue ; une vraie demi-journée fait 3 h 30 avec 15 min de pause.

**Niveau vs minutage**

- 02 en expert : 4 slides sur 10, toujours 8 min. Le total du configurateur est faux pour le niveau expert (et légèrement pour intermédiaire).

**Fragilités techniques**

- Le bloc générique de 04 est écrit `not={["seniors","jeunes","actifs","managers","dirigeants","tech"]}` : ajouter une clé (ex. `etudiants`) oblige à retoucher tous les blocs génériques, sinon le générique s'affiche **en plus** de la variante.
- Il n'existe pas de notion de « variante exclusive avec repli » : chaque bloc est indépendant, donc doublons ou trous possibles sans que rien ne le signale.

### 1.5 Limites du système

| Limite | Conséquence |
|---|---|
| **Un seul public par session** | Une équipe « managers + collaborateurs », une famille « seniors + petits-enfants », une promo « étudiants + enseignants » : le formateur doit choisir un public et en sacrifier un. |
| Pas de variante au niveau du **format** | Les formats raccourcissent le minutage, pas le contenu. |
| Pas de **choix de démo / d'arnaque / d'exemple** | Les démos sont dans les notes ; impossible de dire « pour ce public, démo B ». |
| Pas de **preset** | Pas de « un clic » : 4 réglages + décochages à refaire, risque d'erreur avant la session. |
| Ordre figé par le nom de fichier | Un preset ne peut pas réordonner les séquences ni insérer une pause ailleurs qu'à une position d'id. |
| Pas d'**aperçu des variantes** (ADR-004, toujours à faire dans PROGRESS) | Impossible de relire le cours « en seniors » sans lancer la session, et impossible de voir les trous. |
| Canvas sans visibilité | Toute slide créée dans l'éditeur est la même pour tous ; la conversion E5 effacerait les 9 blocs actuels. |

---

## 2. Matrice d'adaptation

### 2.1 Publics de référence proposés

Pour la matrice, 8 publics (voir §4.1 pour les clés) :

| Clé proposée | Profil | Ton | Ce qui l'intéresse | Arnaque n°1 à mettre en avant |
|---|---|---|---|---|
| `grand-public` | Tout venant, conférence ouverte | Chaleureux, imagé | Le quotidien, démystifier | Faux livreur (SMS) |
| `seniors` | 60 ans et plus, souvent retraités | Patient, rassurant, concret, pas infantilisant | Administratif, santé, famille, sécurité | **Voix clonée** (« Maman, c'est moi ») |
| `etudiants` | Supérieur, 18-25 ans | Direct, complice, sans moraliser | Révisions, mémoire, stage, triche vs apprentissage | **Deepfake sexuel / « nudify »**, faux recruteur |
| `juniors` | 0-3 ans d'expérience en poste | Pragmatique, valorisant | Être efficace sans perdre en compétence, sa place dans l'équipe | Faux recruteur / faux RH, phishing soigné |
| `actifs` | Salariés expérimentés, tous métiers | Opérationnel | Gagner du temps, données de l'entreprise | Hameçonnage sans fautes |
| `managers` | Encadrants d'équipe | Partenaire, enjeux humains | Usages d'équipe, règles, accompagnement, évaluation | Visio truquée, fuite de données (« shadow AI ») |
| `dirigeants` | Codir, COMEX, DG de PME | Synthétique, chiffré, décisionnel | Stratégie, risques, conformité, ROI, image | **Fraude au président par deepfake** (Arup) |
| `tech` | Devs, data, IT, ingénieurs | Précis, technique, pas de simplification non signalée | Fonctionnement réel, code, sécurité, coûts | **Injection de prompt**, paquets inventés |

### 2.2 Matrice séquence × public

Lecture : ce qui **change** par rapport au tronc commun. « = » signifie « tronc commun suffisant ».

#### 01 — Accroche

| Public | Exemples / relances | Ton, profondeur | Interaction |
|---|---|---|---|
| grand-public | Relances : film, objet, émotion | = | Nuage de mots + baromètre |
| seniors | « Avez-vous déjà parlé à une machine au téléphone ? » | Rassurer d'emblée : « aucune question n'est bête » appuyé | Main levée, saisie par le formateur |
| etudiants | « Qui l'a utilisée cette semaine pour un devoir ? » (main levée anonyme : yeux fermés) | Ludique | Ajouter un 4ᵉ choix au baromètre : « Je l'utilise déjà tous les jours » |
| juniors | « Qui l'utilise au travail ? Avec l'accord de son manager ? » | = | = |
| actifs | = | = | = |
| managers | « Votre équipe l'utilise-t-elle ? Le savez-vous ? » | = | Baromètre double : pour moi / pour mon équipe |
| dirigeants | Raccourci : baromètre seul, pas de nuage | Rapide (4 min) | « Opportunité / Menace / Les deux » |
| tech | « Quel modèle, quel outil, quel usage ? » | Pair à pair | Nuage de **noms d'outils** plutôt que d'émotions |

#### 02 — C'est quoi l'IA ?

| Public | Exemples « où avez-vous croisé l'IA » | Profondeur | Remarque |
|---|---|---|---|
| grand-public | GPS, anti-spam, recommandations, Face ID, traduction (actuel) | Complet | = |
| seniors | Ajouter : sous-titres de la TV, assistant vocal, détection de fraude par la banque | Complet, plus lent, définition imagée | Garder « reconnaître ou créer » |
| etudiants | TikTok/Instagram (fil), correcteur, traduction, filtres photo | Rapide | Familles : insister sur l'agentique (déjà dans leurs outils) |
| juniors | Outils de l'entreprise (CRM, messagerie, Copilot) | Rapide | = |
| actifs | Idem juniors | Rapide | = |
| managers | Logiciels RH (tri de CV), planning | Rapide | Agentique : « qui valide ce que l'agent fait ? » |
| dirigeants | Une slide : les 5 familles + l'agentique | Survol (3 min) | Lien direct vers enjeux (agents = délégation = responsabilité) |
| tech | Rien à démontrer | Survol : poupées russes + agentique (outils, boucles, MCP/fonctions) | Remplacer les exemples par l'architecture d'un agent |

#### 03 — Comment ça marche

| Public | Exemples | Démo choisie | Profondeur |
|---|---|---|---|
| grand-public | « Le chat dort sur le… », autocomplétion du téléphone | NextWord + Embeddings3D (métaphore de la carte) | Découverte |
| seniors | Phrase plus familière : « Il pleut, je prends mon… » | NextWord (faire jouer), Embeddings3D en version courte, **Captcha** (effet garanti) | Pas de « vecteur », seulement « adresse sur une carte » |
| etudiants | Phrase de cours ; montrer qu'une réponse « fluide » n'est pas « juste » | NextWord + Embeddings3D complet ; mentionner tokens et date de coupure | Intermédiaire : tokens nommés |
| juniors | = actifs | = | = |
| actifs | « Bonjour, suite à notre… » (autocomplétion mail) | NextWord, Embeddings3D | = |
| managers | = actifs | Raccourcir Embeddings3D | Insister sur « elle ne sait rien » → responsabilité |
| dirigeants | Une seule démo (NextWord) + statement | Pas de 3D (gain 4 min) | « Ce que ça implique pour vos décisions » |
| tech | Vrai tokenizer (un mot coupé en morceaux) | Embeddings3D + **attention**, température en direct dans un playground | Expert : embeddings, cosinus, attention, pré-entraînement → ajustement (RLHF), contexte, coûts en tokens |

#### 04 — Ce qu'elle fait bien

| Public | « Concrètement, pour vous » | Démo texte | Démo image / vidéo |
|---|---|---|---|
| grand-public | Courrier compliqué, réunion, premier jet, idées (actuel générique) | Inflation « à 10 ans / à un économiste » | Image choisie par la salle ; vidéo phare |
| seniors | Courrier administratif, questions au médecin, message aux petits-enfants, recette (actuel) | **Photo d'un courrier → explication simple** (démo multimodale, données fictives) | Image : carte d'anniversaire pour un petit-enfant ; vidéo optionnelle |
| etudiants | Réviser, entretien, explication, lettre de motivation (actuel « jeunes ») | **Générer un quiz de révision à partir d'un cours** | Affiche d'association étudiante |
| juniors | Préparer une réunion, reformuler un mail délicat, comprendre un jargon métier | Mail délicat à un client, deux tons | = |
| actifs | Préparer, résumer, premier jet, brainstorm (actuel) | **Résumer un long fil d'e-mails** (fictif) | = |
| managers | Préparer un entretien annuel, compte rendu, communication d'équipe | **Compte rendu de réunion à partir de notes** | Vidéo : message d'équipe (et sa limite : authenticité) |
| dirigeants | Note de synthèse, veille concurrentielle, préparation de board | **Synthèse d'un rapport en 5 points + risques** | Pas de démo image ; montrer un agent (recherche) |
| tech | Code, tests, documentation, revue | **Générer une petite fonction + ses tests, puis trouver le bug** | Image : schéma d'architecture (et ses erreurs) |

#### 05 — Ce qu'elle rend possible

| Public | Cas mis en avant | Remarque |
|---|---|---|
| grand-public | Dépistage du cancer (MASAI), accessibilité, langues | = |
| seniors | Dépistage, **voix retrouvée (Charcot)**, description d'images pour malvoyants | Retirer AlphaFold (trop abstrait) ou le raconter en une phrase |
| etudiants | AlphaFold (Nobel 2024), halicine, météo | Le côté « science qui avance » |
| juniors / actifs | Accessibilité, langues, météo | = |
| managers | Inclusion : sous-titrage, accessibilité au travail | Lien avec l'équipe |
| dirigeants | Remplacer par 2-3 chiffres **de productivité sourcés** (études en entreprise) + un cas sectoriel | ⚠️ chiffres à trouver et valider |
| tech | AlphaFold, GraphCast : *comment* (architecture, données) | Plus court, plus technique |

#### 06 — Où elle se trompe

| Public | Hallucination racontée | Biais | « Humain ou IA ? » |
|---|---|---|---|
| grand-public | Avocat *Mata v. Avianca* | « Un PDG » en image | 4 extraits poétiques (actuel) |
| seniors | Une **fausse information de santé** donnée avec assurance (exemple fabriqué en démo, pas un cas réel) | = | 2 extraits + **photos** (plus parlant que la poésie) |
| etudiants | **Bibliographie inventée** dans un mémoire | Biais d'orientation (métiers genrés) | Extraits de **copies / dissertations** + un post réseau social |
| juniors | Chiffre inventé dans un livrable client | Biais de recrutement | Extraits de **mails pro** et posts LinkedIn |
| actifs | *Mata v. Avianca* | Recrutement | Posts LinkedIn + mail pro |
| managers | *Mata v. Avianca* + responsabilité du manager qui valide | **Tri de CV**, évaluation | 2 extraits pro |
| dirigeants | *Mata v. Avianca* (sanction) ; un chatbot client qui s'engage à tort (ex. cas Air Canada 2024, ⚠️ à valider) | Risque juridique / image | 1 extrait seulement (gain de temps) |
| tech | **Paquets logiciels inventés** (« slopsquatting », ⚠️ à valider) ; API inexistante | Biais lisibles dans les embeddings | Extrait de **code** humain vs généré + 1 poème (pourquoi « statistiquement prévisible ») |

#### 07 — Prévention : coûts et arnaques

| Public | Coût mis en avant | Arnaque n°1 | Arnaques 2 et 3 | Réflexe final |
|---|---|---|---|---|
| grand-public | Énergie + une requête | Faux livreur | Voix clonée, visio truquée | S'arrêter, vérifier, rappeler |
| seniors | Données personnelles (ce qu'on tape) | **Voix clonée** | Faux livreur ; **faux conseiller bancaire** (voix + numéro usurpé) | **Mot de passe familial**, 33700, raccrocher et rappeler |
| etudiants | Esprit critique (dépendance) + énergie | **Deepfake sexuel / « nudify »** (loi SREN) | **Faux recruteur / faux stage** ; voix clonée (leur voix est en ligne) | Ne pas partager, signaler (Pharos, 3018 ⚠️ à valider), limiter ce qu'on publie |
| juniors | Données de l'entreprise | **Faux RH / faux recruteur** | Hameçonnage soigné ; visio truquée | Vérifier par un autre canal, en parler à son manager |
| actifs | Données de l'entreprise | Hameçonnage sans fautes | Visio truquée ; faux livreur | Double canal |
| managers | Données + **shadow AI** (outils non autorisés) | **Visio truquée** | Fuite de données d'équipe ; hameçonnage | Règles d'équipe, double validation |
| dirigeants | Énergie (reporting extra-financier) + données | **Fraude au président (Arup)** | Faux communiqué / deepfake du dirigeant (atteinte à l'image) | Procédure de double validation, plan de crise |
| tech | Coût par requête (méthodes Google vs Mistral), entraînement | **Injection de prompt** (instructions cachées dans une page ou un document) | Exfiltration de données via un agent ; paquets malveillants | Moindre privilège pour les agents, validation humaine des actions |

#### 08 — Atelier deepfake (demi-journée)

| Public | Variante d'atelier |
|---|---|
| grand-public, seniors | Clonage vocal (actuel), insister sur le mot de passe familial |
| etudiants | Clonage vocal + débat « où est la limite » (humour, harcèlement, loi) |
| juniors, actifs | Clonage vocal ou **atelier prompts** (alternative à créer) |
| managers | **Atelier « cartographier les tâches de l'équipe »** (alternative à créer) |
| dirigeants | Atelier non adapté au format codir ; remplacer par un **exercice de crise** (deepfake du dirigeant, 30 min) |
| tech | Clonage + détection (métadonnées, filigranes, C2PA ⚠️ à valider) |

#### 09 — L'IA et l'emploi

| Public | Angle | Chiffre / débat |
|---|---|---|
| grand-public | Emplois supprimés vs créés (actuel) | WEF + poll « mon métier » |
| seniors | Angle **transmission** : « et vos enfants, petits-enfants ? » | Réduire à 5 min ou retirer |
| etudiants | « Mon futur métier » ; les tâches d'entrée de carrière sont les plus exposées | Poll « mon futur métier » |
| juniors | « Comment rester indispensable en début de carrière » | Poll + 3 compétences qui protègent |
| actifs | = (actuel) | = |
| managers | **Transformer les tâches de l'équipe**, accompagner, former | Poll double : pour moi / pour mon équipe |
| dirigeants | Productivité, réorganisation, obligation de **littératie IA** (AI Act, art. 4, applicable depuis février 2025 ⚠️ à valider) | Débat : « qui forme-t-on en premier ? » |
| tech | Assistants de code : ce qui change dans le métier de dev | Débat « menacé / transformé / renforcé » |

#### 10 — Bien l'utiliser

| Public | Exemple « demande vague / précise » | Règle à appuyer |
|---|---|---|
| grand-public | Mail au propriétaire (actuel) | = |
| seniors | **Lettre à la caisse de retraite** / mail au propriétaire | Ne jamais taper ses codes, ni son numéro de sécurité sociale |
| etudiants | « Explique-moi le chapitre 3 » → contexte, niveau, format fiche | **Citer son usage**, règles de l'établissement, apprendre vs faire faire |
| juniors | Mail à un client mécontent | Vérifier avant d'envoyer sous son nom |
| actifs | Compte rendu de réunion | Pas de données clients |
| managers | Message d'annonce d'une réorganisation (et pourquoi ne pas le déléguer) | Garder la main sur l'humain |
| dirigeants | Brief pour une note stratégique | **Charte d'usage**, outils autorisés, gouvernance |
| tech | Prompt système + exemples + format de sortie (JSON) | Ne jamais coller de secret ; relire le code généré |

#### 11 à 16 — Clôture

| Séquence | Variation utile |
|---|---|
| 11 Récap | Pilier 3 conditionnel : n'évoquer emploi et santé que si 05 / 09 ont été joués (`<Format>` ou condition sur modules). Dirigeants : pilier « gouvernance ». |
| 12 Miroir | = (fonctionne pour tous). Managers : baromètre « pour mon équipe ». |
| 13 Mise en action | Défi par public : seniors → faire expliquer un courrier ; étudiants → faire un quiz sur un cours connu et traquer les erreurs ; juniors/actifs → une tâche réelle vérifiée ; managers → en parler en réunion d'équipe ; dirigeants → **lister les usages actuels dans l'entreprise** ; tech → mesurer une tâche avec et sans assistant. |
| 14 Quiz final | Deux jeux : **découverte** (actuel, 10 Q) et **expert** (tokens, température, injection de prompt, hallucination de paquets…). Seniors : 6 questions. Dirigeants : 0 (pas de quiz en codir). |
| 15 Avis | = |
| 16 Ouverture | = (Kranzberg fonctionne pour tous). |

### 2.3 Matrice de vulgarisation par niveau

Le niveau change **la profondeur et le vocabulaire**, indépendamment du public.

| Notion | Découverte | Intermédiaire | Expert |
|---|---|---|---|
| Définition de l'IA | « Un programme qui apprend à partir d'exemples » (spam, chat) | Les familles, ML vs règles | Poupées russes en rappel, agentique = LLM + outils + boucle |
| Prédiction du mot suivant | « Le chat dort sur le… » ; autocomplétion du téléphone | + « morceaux de mots » | **Tokens**, distribution de probabilité, échantillonnage |
| Vecteurs (Embeddings3D) | **Métaphore** : « chaque mot a une adresse sur une carte ; les mots qui vont ensemble sont voisins » ; pas de « vecteur » | « Une liste de nombres » ; roi − homme + femme ≈ reine | **Embeddings**, similarité cosinus, centaines/milliers de dimensions, **attention** (le sens d'un mot dépend des voisins dans la phrase), biais dans les directions |
| Apprentissage | « Elle a lu énormément » ; Captcha | Pré-entraînement + humains qui notent | Pré-entraînement, ajustement, RLHF, date de coupure, données synthétiques |
| Réglages | — | Température en une phrase | Tokens, température, fenêtre de contexte (slide actuelle) + coûts |
| Hallucinations | « Elle invente sans douter » + un cas | + pourquoi : probable ≠ vrai | + pourquoi les modèles « s'auto-confirment », RAG et citations comme parade, limites |
| « Humain ou IA ? » | Vote + indices simples | + indices de style | « Moyenne statistique » : faible surprise, tics, pourquoi les détecteurs échouent |
| Coûts | Ordres de grandeur, comparaison TV | Deux chiffres, deux méthodes | Inférence vs entraînement, méthodes de mesure, cycle de vie |
| Bien l'utiliser | 5 réflexes | + recette du bon prompt | + prompt système, exemples, format structuré, évaluation |
| Quiz | 10 Q actuelles | 10 Q actuelles | 10 Q expert |

**Correction à faire dans 03** : les notes d'Embeddings3D disent « on l'aplatit ici sur 2 [dimensions] » alors que la visualisation est en **3D** (incohérence notes / composant).

**Contenu propre à l'intermédiaire** (aujourd'hui inexistant) : c'est le niveau du « bon usage ». Proposer : la recette du prompt dès la séquence 04, la température en une phrase en 03, les « morceaux de mots » nommés, les deux méthodes de mesure des coûts en 07.

---

## 3. Presets de session « en un clic »

Principes communs :
- **Marge de 2 à 5 min** par heure ; une **pause** au-delà de 1 h 45.
- Ordre des séquences inchangé (contrainte technique actuelle : ordre des fichiers).
- Les minutes ci-dessous **remplacent** les durées du module pour ce preset.
- « Allégé » = slides à masquer via `<Format>` ou via le preset (voir §4.4).

### P1 — Conférence 1 h grand public

| | |
|---|---|
| Niveau | découverte |
| Public | grand-public |
| Format | 1h |
| Intention | Démystifier, faire rire, repartir avec 3 réflexes |

| Séq. | Min | Contenu retenu |
|---|---|---|
| 01 | 6 | Titre, nuage de mots, baromètre (formateur présenté à l'oral) |
| 02 | 4 | **Allégé** : « où avez-vous croisé l'IA » + poupées russes |
| 03 | 10 | Statement, NextWord, Embeddings3D court, autocomplétion |
| 04 | 8 | **Allégé** : points forts + **1 démo** (image choisie par la salle) |
| 06 | 12 | Statement, hallucinations, **2 extraits** « Humain ou IA ? », pape en doudoune |
| 07 | 8 | **Allégé** : 1 coût (une requête) + **voix clonée** + faux livreur |
| 10 | 5 | 5 réflexes + bien demander |
| 11 | 2 | Récap (pilier 3 sans emploi) |
| 12 | 3 | Miroir |
| 16 | 2 | Ouverture |
| **Total** | **60** | Démos : image (salle). Marge : à prendre sur 03. |

> Différence avec le 1 h actuel : on **réintroduit 02 et 04** (allégés) parce que sans eux la moitié « formidable » du message clé manque ; on **compense** en allégeant 06 et 07.

### P2 — Atelier 2 h seniors

| | |
|---|---|
| Niveau | découverte |
| Public | seniors |
| Format | 2h |
| Intention | Rassurer, rendre autonome sur 2-3 usages, se protéger des arnaques |

| Séq. | Min | Adaptation |
|---|---|---|
| 01 | 8 | Main levée, relances familières |
| 02 | 10 | Complet, exemples TV / banque / assistant vocal |
| 03 | 12 | NextWord, **Captcha**, Embeddings3D court (métaphore) |
| 04 | 15 | Exemples seniors ; **démo : photo d'un courrier → explication** ; image : carte pour un petit-enfant |
| 05 | 6 | Dépistage cancer, voix retrouvée, malvoyants |
| — | **8** | **Pause** |
| 06 | 14 | Fausse info de santé ; 2 extraits + photos |
| 07 | 18 | **Voix clonée**, faux conseiller bancaire, faux livreur ; mot de passe familial, 33700 |
| 10 | 8 | Lettre à la caisse de retraite ; données à ne jamais taper |
| 11 | 3 | Récap |
| 12 | 4 | Miroir |
| 13 | 3 | Défi : faire expliquer un courrier |
| 14 | 6 | **6 questions** (1, 3, 5, 6, 9, 10) |
| 15 | 3 | Avis (aide au scan du QR code) |
| 16 | 2 | Ouverture |
| **Total** | **120** | 09 (emploi) retiré. Démos : courrier (texte multimodal), image. |

### P3 — Demi-journée équipe managers

| | |
|---|---|
| Niveau | intermédiaire |
| Public | managers (mixte possible : `managers,actifs`) |
| Format | demi-journee |
| Intention | Comprendre, cadrer les usages de l'équipe, repartir avec une règle du jeu |

| Séq. | Min | Adaptation |
|---|---|---|
| 01 | 10 | Baromètre double (moi / mon équipe) |
| 02 | 8 | Intermédiaire ; agentique = « qui valide ? » |
| 03 | 15 | Embeddings3D, température en une phrase |
| 04 | 25 | Exemples managers ; **démo : compte rendu à partir de notes** ; mini-atelier prompts (10 min) |
| 05 | 8 | Inclusion, accessibilité |
| 06 | 20 | *Mata v. Avianca*, **tri de CV**, 2 extraits pro |
| 07 | 18 | **Visio truquée**, shadow AI, données d'équipe |
| — | **15** | **Pause** |
| 08 | 30 | **Variante managers** : cartographier les tâches de l'équipe (à créer) — ou deepfake si souhaité |
| 09 | 20 | Transformer les tâches, accompagner ; poll double |
| 10 | 12 | **Brouillon de charte d'équipe** (5 règles) |
| 11 | 3 | Récap |
| 12 | 4 | Miroir |
| 13 | 5 | Défi d'équipe |
| 14 | 10 | Quiz |
| 15 | 2 | Avis |
| 16 | 3 | Ouverture |
| **Total** | **208** (3 h 28) | Démos : compte rendu, mini-atelier prompts. |

### P4 — 2 h étudiants

| | |
|---|---|
| Niveau | intermédiaire |
| Public | etudiants |
| Format | 2h |
| Intention | Usage lucide pour apprendre (pas pour tricher), se protéger en ligne |

| Séq. | Min | Adaptation |
|---|---|---|
| 01 | 8 | Baromètre avec « je l'utilise déjà tous les jours » |
| 02 | 6 | Rapide, agentique mis en avant |
| 03 | 16 | Embeddings3D complet, tokens et date de coupure nommés |
| 04 | 14 | Exemples étudiants ; **démo : quiz de révision à partir d'un cours** |
| 05 | 6 | AlphaFold, halicine |
| 06 | 17 | **Bibliographie inventée** ; extraits de copies + post réseau social |
| 07 | 12 | **Deepfake sexuel / nudify** (loi SREN), **faux recruteur**, voix clonée |
| 09 | 10 | « Mon futur métier », tâches d'entrée exposées |
| 10 | 8 | Citer son usage, règles de l'établissement, apprendre vs faire faire |
| 11 | 3 | Récap |
| 12 | 4 | Miroir |
| 13 | 2 | Défi : quiz sur un cours connu, traquer les erreurs |
| 14 | 8 | Quiz |
| 15 | 2 | Avis |
| 16 | 2 | Ouverture |
| **Total** | **118** | Pas de pause (public habitué aux cours de 2 h) ; démos : quiz de révision, image. |

### P5 — 1 h comité de direction

| | |
|---|---|
| Niveau | intermédiaire |
| Public | dirigeants |
| Format | 1h |
| Intention | Décider : opportunités, risques, gouvernance, premières actions |

| Séq. | Min | Adaptation |
|---|---|---|
| 01 | 4 | Baromètre « opportunité / menace / les deux » seul |
| 02 | 3 | Une slide : familles + agentique |
| 03 | 8 | Statement + NextWord + autocomplétion (pas de 3D) |
| 05 | 7 | **Chiffres de productivité sourcés** (à trouver) + MASAI |
| 06 | 8 | *Mata v. Avianca*, chatbot client, 1 extrait |
| 07 | 10 | **Arup**, deepfake du dirigeant, données, énergie (reporting) |
| 09 | 9 | Réorganisation, **littératie IA (AI Act art. 4)**, débat |
| 10 | 6 | **Gouvernance** : charte, outils autorisés, double validation |
| 11 | 2 | Récap (pilier gouvernance) |
| 16 | 2 | Ouverture |
| **Total** | **59** | Pas de démo en direct (risque réseau, temps). Pas de quiz ni d'avis. Miroir remplacé par le baromètre de fin dans 11 (à ajouter) ou retiré. |

### P6 — 2 h profils tech

| | |
|---|---|
| Niveau | expert |
| Public | tech |
| Format | 2h |
| Intention | Comprendre le fonctionnement réel, les risques de sécurité et le bon usage en production |

| Séq. | Min | Adaptation |
|---|---|---|
| 01 | 6 | Nuage d'outils |
| 02 | 4 | Survol (expert) + architecture d'un agent |
| 03 | 25 | **Tokenizer réel**, Embeddings3D + **attention**, température en direct, contexte, RLHF, slide « trois réglages » |
| 04 | 10 | **Démo code** : fonction + tests, trouver le bug |
| 05 | 5 | AlphaFold, GraphCast : comment |
| 06 | 18 | **Paquets inventés**, API inexistante ; extrait de code humain vs généré |
| 07 | 12 | Coûts (méthodes), **injection de prompt**, exfiltration via agent |
| 09 | 8 | Métier de dev : menacé / transformé / renforcé |
| 10 | 10 | Prompt système, format structuré, secrets, revue |
| 11 | 2 | Récap |
| 12 | 3 | Miroir |
| 13 | 3 | Défi : mesurer une tâche avec et sans assistant |
| 14 | 8 | **Quiz expert** |
| 15 | 2 | Avis |
| 16 | 2 | Ouverture |
| **Total** | **118** | Démos : tokenizer, température, code. |

### Presets complémentaires suggérés

| Preset | Niveau | Public | Format | Note |
|---|---|---|---|---|
| P7 — 2 h juniors (onboarding) | intermédiaire | juniors | 2h | Base P4, exemples pro (mail client, livrable), 07 faux RH, 09 « rester indispensable » |
| P8 — Demi-journée grand public | découverte | grand-public | demi-journee | Format actuel + **pause de 15 min** (avant 08) |
| P9 — 2 h référence | découverte | — | 2h | Le 2 h actuel, pour garder un point de repère |

---

## 4. Évolutions techniques minimales (non codées)

Contraintes respectées : un seul contenu source (ADR-004), tout dans l'URL (ADR-003), rendu côté client (ADR-012), compatible canvas et éditeur local (ADR-014), pas de backend (ADR-001).

### 4.1 Clés de public

| Action | Détail |
|---|---|
| **Renommer** `jeunes` → `etudiants` | Alias de compatibilité dans `parseSessionConfig` : `public=jeunes` lu comme `etudiants` (les URL déjà partagées restent valides). |
| **Ajouter** `juniors` | Jeunes actifs, 0-3 ans. |
| **Ajouter** `grand-public` | Clé explicite pour la conférence ouverte ; « Tous publics » (`null`) reste le générique. |
| **Garder** `actifs`, `managers`, `dirigeants`, `seniors`, `tech` | Libellé suggéré pour `actifs` : « Salariés ». |
| **Ne pas créer** `experts` sans arbitrage | Si « experts » = utilisateurs avancés → niveau `expert`. Si « experts métier » → nouvelle clé `experts-metier`. **Question au formateur.** |
| **Repli par parenté** | `AUDIENCE_FALLBACK = { juniors: "actifs", managers: "actifs", dirigeants: "managers", etudiants: "grand-public", seniors: "grand-public" }` : une variante absente pour un public prend celle du parent, puis le générique. Évite de tout écrire 8 fois. |
| **Niveau par défaut par public** | `seniors`, `grand-public` → découverte ; `etudiants`, `juniors`, `actifs`, `managers`, `dirigeants` → intermédiaire ; `tech` → expert. Le configurateur pré-remplit, le formateur peut changer. |
| **Source unique des clés** | Aujourd'hui dupliquées dans `velite.config.ts` et `lib/session.ts` : faire importer `lib/session.ts` par la config Velite. |

À mettre à jour en même temps : `CONTENT_MODEL.md` §1, `CATALOGUE.md` (publics des 14 formations), `audiences[]` de chaque `index.mdx`, le bloc générique de 04.

### 4.2 Public mixte

- **URL** : `public=managers,actifs` (liste ordonnée ; le premier est le **public principal**).
- **`<Audience is>`** : visible si **au moins un** public de la session est dans la liste.
- **`<Audience not>`** : masqué seulement si **tous** les publics de la session sont exclus (sinon un public mixte perdrait le générique).
- **Variantes exclusives** (`<Variants>`, §4.3) : deux stratégies, choisies par le preset ou le configurateur :
  - `principal` (défaut) : la variante du public principal ;
  - `mix` : une variante **par public** sélectionné, dans l'ordre (utile pour « Concrètement, pour vous » : 2 lignes seniors + 2 lignes actifs).
- **Configurateur** : remplacer le select public par des **pastilles multi-choix**, la première cochée = principale (marquée).
- **Compatibilité** : `public=seniors` (une clé) reste valide ; `SessionConfig.audience` devient `audiences: Audience[]` (vide = générique).

### 4.3 Composant de variante d'exemple : `<Variants>` / `<Example>`

```mdx
<Variants name="concretement">
  <Example for="seniors">…</Example>
  <Example for={["etudiants", "juniors"]}>…</Example>
  <Example for="dirigeants">…</Example>
  <Example default>…</Example>
</Variants>
```

Règles de résolution (une seule fonction pure, partagée MDX + canvas) :
1. **Choix forcé** par le preset ou l'URL (`variantes=demo-texte:resume-mails`) ;
2. sinon l'`Example` dont `for` contient le public principal (ou un par public en mode `mix`) ;
3. sinon repli par parenté (§4.1) ;
4. sinon `default`.

Avantages par rapport à `<Audience>` : **exactement une** variante affichée, pas de liste `not` à maintenir, et l'ajout d'une clé ne casse rien. `<Audience>` reste pour les blocs « en plus » (une slide seulement pour les managers).

**Démos et arnaques** : même mécanisme, avec un `id` par option pour pouvoir les forcer :

```mdx
<Variants name="demo-texte">
  <Example id="inflation" default>…</Example>
  <Example id="courrier" for="seniors">…</Example>
  <Example id="quiz-revision" for="etudiants">…</Example>
  <Example id="code" for="tech">…</Example>
</Variants>
```

Les notes de l'orateur peuvent suivre la même logique (`<Notes>` à l'intérieur d'un `Example`), pour que la vue présentateur n'affiche que la démo jouée.

### 4.4 Variantes de format : `<Format>`

`<Format is="demi-journee">` / `<Format not="1h">`, même matcher que `<Level>`. Permet d'alléger une séquence en 1 h (06 : 2 extraits au lieu de 4 ; 07 : 1 coût au lieu de 3) sans dupliquer de fichier. Le récap (11) peut aussi conditionner son pilier 3.

Alternative plus souple (si on veut éviter de toucher au MDX) : le preset liste les **slides à masquer** par id. Plus fragile (ids de slides à stabiliser) ; **recommandation : `<Format>`**.

### 4.5 Presets dans le frontmatter

Dans `index.mdx` :

```yaml
presets:
  - id: conference-1h
    label: Conférence 1 h grand public
    level: decouverte
    audiences: [grand-public]
    format: 1h
    modules: { "01": 6, "02": 4, "03": 10, "04": 8, "06": 12, "07": 8, "10": 5, "11": 2, "12": 3, "16": 2 }
    variants: { demo-texte: inflation, arnaque-1: voix-clonee }
    breaks: []          # ex. [{ after: "05", minutes: 8 }]
    description: Démystifier en une heure, sans démo vidéo.
```

- **Velite** : nouveau champ optionnel `presets` (zod) ; un contrôle au build vérifie que les ids de modules existent et que les niveaux/publics/formats sont dans les clés.
- **URL** : `session?preset=conference-1h` ; tout paramètre explicite (`niveau=`, `public=`, `modules=`…) **surcharge** le preset. Reste partageable et sans état serveur (ADR-003).
- **Durées** : les minutes du preset remplacent `duration` / `durations` dans le configurateur et le chrono. Cela corrige aussi le problème « niveau expert = même minutage ».
- **Pauses** : `breaks` génère une slide de pause standard (chrono visible) à la position indiquée, sans nouveau fichier ni nouveau `kind`.
- **Configurateur** : une rangée de **cartes de presets** au-dessus du formulaire (« un clic » → le formulaire se pré-remplit) ; le formateur peut ensuite ajuster. Bouton « Enregistrer comme preset » réservé à l'éditeur local (écrit dans le frontmatter, ADR-014).
- **Limite assumée** : un preset ne réordonne pas les séquences (ordre = noms de fichiers).

### 4.6 Aperçu de toutes les variantes (ADR-004, à faire)

Deux outils complémentaires :

1. **Mode aperçu** : `session?apercu=variantes`. `<Level>`, `<Audience>`, `<Format>`, `<Example>` rendent **toutes** leurs branches, chacune encadrée et étiquetée (« Expert », « Seniors », « Non joué en 1 h »…) avec les tokens existants (pas de couleur en dur). Les variantes exclusives s'affichent côte à côte ou en étapes. Un sélecteur « Voir comme : niveau / public / format » permet de basculer sans repasser par le configurateur.
2. **Rapport de couverture** généré au build (les dépendances `mdast-util-from-markdown`, `mdast-util-mdx`, `micromark-extension-mdxjs` sont déjà installées pour la conversion E5) : une table séquence × public × niveau indiquant « variante propre / repli / générique ». Il rend les trous visibles (ex. aujourd'hui : 13 séquences sur 16 « générique » partout). Page dev-only, comme l'éditeur.

### 4.7 Compatibilité avec le format canvas (ADR-014)

| Besoin | Proposition pour `lib/canvas/model.ts` |
|---|---|
| Visibilité d'un élément ou d'une slide | `visibility?: { levels?: Level[]; audiences?: Audience[]; formats?: Format[]; not?: {...} }` sur `CanvasElement` **et** `CanvasSlide` — c'est la « visibilité niveau / public / format » déjà prévue en E3. |
| Variantes exclusives | `variant?: { group: string; id: string; for?: Audience[]; default?: boolean }` sur une slide ou un groupe d'éléments : même résolution que `<Variants>`. |
| Règles partagées | Déplacer `matches()` de `components/presenter/SessionContext.tsx` vers `lib/session.ts` et y ajouter `resolveVariant()`, fonctions pures utilisées par les composants MDX **et** `CanvasSlideSection`. |
| Éditeur | Sélecteur « Voir comme » dans la barre de l'éditeur ; badge sur les éléments conditionnels ; le panneau de propriétés expose la visibilité. |
| Conversion E5 | Le convertisseur MDX → JSON doit traduire `<Level>`, `<Audience>`, `<Format>`, `<Variants>` en `visibility` / `variant`. **Ordre impératif : E3 (visibilité) avant E5 (conversion)**, sinon les 9 blocs actuels sont perdus. |

### 4.8 Ce qui ne change pas

Un seul fichier source par séquence ; aucune duplication par public ; aucune donnée envoyée ; site statique ; URL partageable. Les nouveaux composants ne sont que des filtres côté client, comme `<Level>` aujourd'hui (ADR-012).

---

## 5. Incohérences entre documents (à arbitrer par le porteur de projet)

| # | Documents | Incohérence |
|---|---|---|
| 1 | `CONTENT_MODEL.md` §2 vs `velite.config.ts` | Le modèle annonce un champ `order` dans le frontmatter des modules ; il n'existe pas (l'id vient du nom de fichier). |
| 2 | `CONTENT_MODEL.md` §2 vs code | « pour chaque format la liste ordonnée des modules **et leur durée** » dans `index.mdx` : les durées sont en réalité dans chaque module. |
| 3 | `CONTENT_MODEL.md` §6 vs `lib/session.ts` | Format par défaut : « le premier format de la formation » (doc) vs « `2h` s'il existe, sinon le premier » (code). |
| 4 | `CONTENT_MODEL.md` §1 vs demande du formateur | Clés de public `jeunes`, `actifs` vs « étudiants », « juniors », « experts ». |
| 5 | `CONTENT_MODEL.md` §5 et `REVIEW` §3 | « Le public change les exemples, pas le fond » : contredit par les besoins dirigeants / tech (angle et profondeur différents). |
| 6 | `storyboard.md` §3 vs contenu | Storyboard : 13 séquences, 120 min, « L'impact, en chiffres » ; contenu : 16 modules, 114 min, impact éclaté en 05 / 07 / 09. Le storyboard n'a pas été mis à jour. |
| 7 | `storyboard.md` §3 vs contenu | Adaptations prévues et non faites (numéros du storyboard) : n°4 « exemples adaptés au public » (1 slide sur 9 dans le module 04), n°5 « expert : pourquoi l'IA s'est trahie » (notes seulement, module 06), n°6 « chiffres adaptés au public » (module 09), n°10 « usage adapté au public » (module 13), n°11 « questions adaptées au niveau » (module 14). |
| 8 | Module 03 (notes) | « On y revient **séquence 4** » à propos des biais : ils sont en séquence **06**. |
| 9 | Module 03 (notes) vs composant | « On l'aplatit ici sur 2 [dimensions] » alors que le composant est `Embeddings3D`. |
| 10 | Module 06 (notes) vs durées | Le jeu « Humain ou IA ? » est annoncé à 12 min ; la séquence entière dure 12 min en 1 h et 15 min en 2 h (avec 4 autres slides et la photo bonus). |
| 11 | Module 02 (notes) vs code | « Plus rapide en intermédiaire » : aucune différence de durée ni de contenu propre à l'intermédiaire. |
| 12 | Module 11 vs format 1 h | Le récap évoque santé et emploi, non joués en 1 h. |
| 13 | `REVIEW` §3 | « Une dizaine de blocs » : exact (9), mais concentrés sur 3 séquences et **aucun** n'est joué en 1 h côté public. |
| 14 | `CATALOGUE.md` vs clés | « managers produit », « actifs (product) » : pas des clés valides ; à normaliser (clé + précision dans le texte). |
| 15 | `CONTENT_MODEL.md` §1 / `velite.config.ts` | Format `journee` déclaré mais jamais utilisé ; à garder (le formateur veut « plus ») mais sans formation ni preset pour l'instant. |
| 16 | `PROGRESS.md` vs ADR-014 | E3 (visibilité) et E5 (conversion) sont listées sans dépendance explicite : la conversion avant la visibilité ferait perdre l'adaptation. |

---

## 6. Questions pour le formateur

1. « **Experts** » : niveau (utilisateurs avancés) ou public (experts métier débutants en IA) ?
2. **Étudiants** : faut-il aussi un public `lyceens` (mineurs : contraintes sur les sujets deepfake sexuel, outils autorisés selon l'âge) ?
3. **Public mixte** : stratégie par défaut `principal` ou `mix` ?
4. Les **nouveaux contenus** (exemples par public, chiffres de productivité pour les dirigeants, cas tech) : priorité aux séquences 04, 07 et 10 (les plus rentables) ?
5. **Variantes d'atelier** (managers : cartographie des tâches ; dirigeants : exercice de crise) : à créer comme modules alternatifs ou comme `<Variants>` dans 08 ?
6. **Pause** : 8 min pour 2 h seniors, 15 min pour une demi-journée : à valider.

---

## 7. Ordre de mise en œuvre suggéré

| Étape | Contenu | Effort |
|---|---|---|
| 1 | Clés de public (renommage + alias + `grand-public` + `juniors`), source unique, mise à jour des docs | Faible |
| 2 | `<Variants>` / `<Example>` + `<Format>` + déplacement de `matches()` dans `lib/session.ts` | Faible à moyen |
| 3 | Presets dans le frontmatter + cartes dans le configurateur + durées par preset + pauses | Moyen |
| 4 | Aperçu des variantes + rapport de couverture | Moyen |
| 5 | Écriture des variantes de contenu (04, 07, 10 d'abord ; puis 06, 09, 13, 14) | Contenu (formateur) |
| 6 | Public mixte | Moyen |
| 7 | Visibilité et variantes dans le modèle canvas (E3), **puis** conversion du pilote (E5) | Moyen, déjà planifié |

Chaque étape demande un plan validé avant de coder (méthode du projet).
