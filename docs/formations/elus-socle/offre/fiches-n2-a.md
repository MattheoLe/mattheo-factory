# Fiches programme N2 (lot A) — 4 délégations, 7 h chacune

Statut : brouillon à relire par le formateur, puis à intégrer dans le catalogue de l'organisme de formation agréé.
Univers des cas : commune fictive de **Valmont-sur-Aure** (3 400 habitants). Tous les noms, chiffres, lieux et dispositifs des kits sont **fictifs**.
Règle partout dans ce document : aucun prix, aucun texte réglementaire, aucun nom réel. Ce qui manque est marqué **[à compléter]** (à renseigner par l'organisme ou le formateur) ou **« à vérifier »** (à contrôler sur une source officielle).

Kits utilisés (dépôt `docs/formations/elus-socle/cas/`) :
- Finances : `finances-subventions.md`
- Urbanisme : `urbanisme-enquete.md`
- Culture : `planning-salles-culture.md`
- Social : `social-falc-canicule.md`

## Repères communs aux quatre fiches

**Rythme de la journée (identique, seul le contenu change).** Durée comptée : 7 h, pauses comprises, déjeuner non compté. Environ un quart de théorie, trois quarts de pratique. Chaque temps de théorie est suivi d'une pratique.

| Heure | Durée (min) | Type |
|---|---|---|
| 0h00 | 20 | Accueil et positionnement |
| 0h20 | 30 | Théorie 1 |
| 0h50 | 25 | Théorie 2 : lignes rouges du métier |
| 1h15 | 15 | Pause |
| 1h30 | 60 | Pratique 1 : première moitié du kit de cas |
| 2h30 | 25 | Théorie 3 |
| 2h55 | 35 | Pratique 2 : cas à la carte A |
| 3h30 | — | Déjeuner (hors durée) |
| 3h30 | 25 | Théorie 4 |
| 3h55 | 45 | Pratique 3 : deuxième moitié du kit de cas |
| 4h40 | 15 | Pause |
| 4h55 | 50 | Pratique 4 : cas à la carte B |
| 5h45 | 40 | Pratique 5 : cas à la carte C ou « mon cas à moi » |
| 6h25 | 35 | Évaluation des acquis et clôture |

Total : 420 minutes = 7 h.

**Matériel du formateur et des participants (valable pour les quatre fiches).** Téléphone, feuille, stylo. Un seul outil d'IA, celui du N1, déjà installé. Prompts à copier par QR code ou lien court. Plan B sans internet : captures d'écran et vidéos des démos. Kit de cas imprimé, un par binôme. Tout le travail se fait sur des données **fictives** ; pour un vrai dossier, voir les lignes rouges de chaque fiche.

**En visio.** Une pause toutes les 45 minutes environ (à intégrer sans dépasser les 7 h), binômes en salles de sous-groupes, prompt du jour collé dans le chat, une seule fenêtre partagée, un numéro d'appui pour ceux qui décrochent.

**Taille du groupe.** 5 à 40 personnes. Au-delà de **[à compléter]** participants, prévoir un second animateur ou un assistant pour circuler entre les binômes **[à décider avec l'organisme]**.

**Point de vigilance sur le kit finances.** Les données de `finances-subventions.md` contiennent volontairement des incohérences (deux dates limites, total du budget faux). Elles sont voulues et ne doivent pas être « corrigées » dans les supports distribués.

---

# FICHE 1 — N2 Finances et budget

| Rubrique Qualiopi | Contenu |
|---|---|
| **Intitulé** | N2 Finances et budget : l'IA pour préparer, lire et vérifier (formation des élus locaux) |
| **Public** | Élus locaux : maires de petites communes, adjoints aux finances, membres de la commission des finances, conseillers qui votent le budget. Majoritairement seniors, débutants en IA. 5 à 40 personnes. |
| **Prérequis** | Avoir suivi « N1 L'IA au quotidien », **ou** un niveau équivalent **vérifié par le positionnement** : questionnaire papier de 5 questions envoyé avant la séance **[à compléter par l'organisme]** (savoir ouvrir l'outil d'IA sur son téléphone, écrire une demande en 5 éléments, expliquer pourquoi on relit toujours). Un élu qui échoue au positionnement est orienté vers le N1. Aucune connaissance en comptabilité publique n'est demandée. |
| **Durée** | 7 h (voir rythme commun) |
| **Modalités** | Présentiel ou visio. Groupe de 5 à 40 personnes. |
| **Modalités et délais d'accès** | **[à compléter par l'organisme]** (inscription, délai minimal avant la séance, prise en charge). |
| **Tarif** | **[à compléter par l'organisme]** |
| **Contacts** | Organisme : **[à compléter]**. Formateur : **[à compléter]**. Référent handicap : **[à compléter]**. |

## Objectifs évaluables (à la fin de la journée, l'élu sait...)

1. **Résumer** en 10 lignes maximum le règlement d'un appel à projets avec l'IA, en repérant : qui peut candidater, ce qui est financé, le taux, le plafond, la date limite, les pièces, les critères.
2. **Calculer et contrôler** à la main (calculette ou papier) une aide plafonnée et un total de budget, et **repérer** au moins une incohérence que l'IA n'a pas signalée.
3. **Écrire** un prompt qui demande à l'IA dix questions à poser avant un vote, classées par thème, puis **choisir et reformuler** trois d'entre elles.
4. **Distinguer** dans une réponse de l'IA ce qui est à vérifier (dispositif, taux, plafond, date, règle de cumul) de ce qui est une aide à la réflexion, et **nommer** la source officielle à consulter (ou le service : DGS, service financier).
5. **Citer** les données qu'il ne saisit jamais dans un outil d'IA grand public (liste de la section « Lignes rouges »).

## Déroulé minute par minute

Théorie en premier, pratique ensuite. Le kit de cas (« Trouver une subvention et préparer le débat budgétaire ») est découpé en deux temps : prompts 1 à 3 le matin, prompts 4 à 6 l'après-midi. Les temps du kit (60 min) sont étirés car le public est senior et débutant.

| Heure | Min | Type | Séquence | Contenu |
|---|---|---|---|---|
| 0h00 | 20 | Accueil | Tour de salle et positionnement | « Quelle décision financière vous inquiète le plus ? » (5 mots sur une feuille). Fiche papier de 5 questions + confiance de 1 à 5, **avant**. Vérification des téléphones et de l'outil. |
| 0h20 | 30 | Théorie 1 | L'IA, stagiaire brillante mais menteuse | Rappel du N1 en 3 images : elle prédit le mot suivant ; le gabarit Rôle · Contexte · Tâche · Format · Ton ; on relit toujours. Ce qu'elle fait bien en finances : lire, résumer, trier, proposer des questions, un plan. Ce qu'elle fait mal : les chiffres, les dates récentes, les dispositifs de financement. Démo courte d'une erreur de calcul dite avec aplomb. |
| 0h50 | 25 | Théorie 2 | Lignes rouges du métier | Les données qui ne vont jamais dans l'IA (voir la section dédiée). Exemple « à ne pas écrire » / « à écrire » en version générique. Règle : on colle seulement les textes fictifs fournis ou des textes **publics**. |
| 1h15 | 15 | Pause | | |
| 1h30 | 5 | Pratique 1 | Brief du kit | Lecture du scénario (rénovation de l'école de Valmont-sur-Aure, vous êtes l'adjoint aux finances). Rappel : « L'IA propose, vous signez. » |
| 1h35 | 12 | Pratique 1 | Démo : veille de subventions (prompt 1) | Le formateur lance le prompt 1 à l'écran. Chaque dispositif, taux ou date cité est annoncé à voix haute : « Vrai ? Faux ? À vérifier. » Écrire « à vérifier » en face. Montrer que l'IA répond avec assurance même sans source. |
| 1h47 | 18 | Pratique 1 | Binômes : résumé du règlement (prompt 2) | Copier le règlement fictif, lancer le prompt 2, relire **avec le texte sous les yeux**. A-t-elle repris les 5 critères et leurs points ? A-t-elle cité l'article ? |
| 2h05 | 20 | Pratique 1 | Binômes : le projet est-il éligible ? (prompt 3) | Copier la fiche projet, obtenir le tableau « condition / ce que dit la fiche / verdict ». Retrouver les alertes : diagnostic trop ancien, plafond, concertation incomplète. |
| 2h25 | 5 | Pratique 1 | Mise en commun | Chaque binôme donne **une** alerte repérée. Le formateur note au paperboard. |
| 2h30 | 25 | Théorie 3 | Chiffres, calculs et IA | Pourquoi l'IA se trompe sur les calculs. Le réflexe : tout recalculer à la main. Le plafond s'applique avant le pourcentage (explication simple sur le cas fictif). Où vérifier une information de financement : sites officiels de l'État, de la Région, du Département, de l'Europe, service préfectoral compétent (à vérifier) ; ou le DGS. |
| 2h55 | 35 | Pratique 2 | **Cas à la carte A : « Le budget expliqué aux habitants »** | À partir de l'extrait de budget fictif du kit. Démo du formateur (8 min) : demander à l'IA un texte de 150 mots pour le bulletin municipal. Essai à deux (20 min) : même exercice, en changeant le ton (rassurant / factuel). Restitution (7 min) : chaque binôme lit une phrase et dit un chiffre qu'il a recalculé. |
| 3h30 | — | | Déjeuner (hors durée) | |
| 3h30 | 25 | Théorie 4 | Avant de voter : les bonnes questions | Les 4 thèmes d'une décision d'investissement : coût réel, financement, calendrier, risques. Qui répond à quoi : maire, DGS, service financier, financeur. Un rapport d'orientation budgétaire : à quoi ça sert, sans entrer dans la réglementation (texte de référence **à vérifier** auprès du DGS). |
| 3h55 | 12 | Pratique 3 | Dix questions avant le vote (prompt 4) | Binômes. Chacun choisit **trois** questions, les réécrit avec ses mots sur papier. |
| 4h07 | 10 | Pratique 3 | Plan du rapport d'orientation budgétaire (prompt 5) | Le formateur montre le plan à l'écran ; chaque binôme ajoute une ligne de son choix. Les chiffres restent « à compléter » ou « à vérifier ». |
| 4h17 | 15 | Pratique 3 | Chasse aux erreurs (prompt 6) | Salle entière. L'IA compare règlement et budget ; la salle cherche ce qu'elle n'a pas vu. Le formateur révèle les erreurs volontaires du kit (deux dates pour une limite, total du budget qui ne s'additionne pas, plafond). |
| 4h32 | 8 | Pratique 3 | Quiz de 4 questions et phrase de clôture | « L'IA m'a fait gagner une heure ; je passe dix minutes à vérifier. » |
| 4h40 | 15 | Pause | | |
| 4h55 | 50 | Pratique 4 | **Cas à la carte B : « Comparer deux devis »** | Le formateur prépare deux devis **fictifs** de quelques lignes pour un même petit chantier (prix inventés, **[à préparer par le formateur]**). Démo (10 min) : tableau comparatif avec l'IA, colonnes « ce qui est compris / ce qui manque / à demander à l'entreprise ». Essai à deux (30 min), dont recalcul à la main des totaux. Restitution (10 min) : quelle erreur l'IA a-t-elle faite ? |
| 5h45 | 40 | Pratique 5 | **Cas à la carte C : « La question d'un conseiller d'opposition »** ou **mon cas à moi** | Au choix. Cas C : un conseiller fictif demande en séance pourquoi la commune s'endette ; l'élu prépare avec l'IA une réponse orale de 2 minutes, sans inventer de chiffre (« à compléter »). Démo 8 min, essai 25 min, lecture à voix haute 7 min. Mon cas : chacun écrit en version générique un prompt pour une vraie tâche financière de son mandat, avec le modèle à compléter. |
| 6h25 | 35 | Évaluation | **Exercice noté** (voir plus bas) | 25 min d'exercice individuel sur papier et téléphone, 10 min de correction collective. |
| 7h00 | | Fin | | Fiche papier de 5 questions (les mêmes qu'au début) et confiance de 1 à 5 sont remplies **pendant** les 10 dernières minutes de l'exercice ; question d'ouverture : « Quelle tâche financière allez-vous préparer avec l'IA cette semaine ? » |

## Méthodes pédagogiques

Démonstration en direct par le formateur, puis essai à deux sur téléphone, puis restitution. Cas fictifs réalistes (kit Valmont-sur-Aure). Étude de réponses d'IA volontairement piégées (chasse aux erreurs). Jeu de questions en direct. Aucun cours magistral de plus de 30 minutes. Supports papier gros caractères.

## Évaluation des acquis

- **Avant et après** : la même fiche papier de 5 questions et l'échelle de confiance de 1 à 5.
- **Exercice noté (25 min, individuel)** : « Fiche de décision d'une page ». Le formateur remet un **nouveau règlement fictif** (une page, avec une date limite écrite deux fois différemment et un plafond) et une fiche projet fictive. L'élu produit avec l'IA : un résumé en 10 lignes, le calcul de l'aide **après plafond** (à la main), trois points « à vérifier », trois questions pour le conseil. **[Règlement et fiche à préparer par le formateur.]**

| Critère | 0 point | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| **1. Demande à l'IA** | Prompt vague | Prompt avec la tâche seulement | Prompt avec rôle, contexte, tâche | Prompt complet (5 éléments) avec consigne « n'invente rien » |
| **2. Lecture et calcul vérifiés** | Reprend le chiffre de l'IA | Vérifie sans corriger | Recalcule correctement l'aide | Recalcule l'aide après plafond **et** corrige un chiffre de l'IA |
| **3. Repérage des points à vérifier** | Aucun | Un point | Deux points | Trois points dont l'incohérence de date, avec la source ou le service à consulter |
| **4. Lignes rouges et décision gardée** | Colle une donnée interdite | Donnée fictive mais sans mention de vérification | Respecte les lignes rouges | Respecte les lignes rouges **et** formule oralement « je ne reprends aucun chiffre sans source » |

Total sur 12. **Seuil de validation : [à fixer avec l'organisme ; proposition de départ : 8 sur 12 et aucune note de 0 au critère 4].** Un élu sous le seuil reçoit un retour écrit et une proposition de reprise **[modalités à compléter]**.

## Accessibilité

- Salle accessible aux personnes à mobilité réduite : **à vérifier** pour chaque lieu de formation ; sinon visio ou salle alternative.
- Supports imprimés en gros caractères (sur demande, prévenir le formateur). Prompts lisibles à l'écran et sur papier.
- Pauses régulières, rythme adapté, consignes dites **et** écrites.
- En visio : sous-titres si l'outil le permet, enregistrement des consignes dans le chat.
- Aide à la prise en main du téléphone pour les élus en difficulté (binôme d'appui).
- Besoins particuliers (vue, ouïe, mobilité, dyslexie, autre) : à signaler à l'inscription. Référent handicap : **[à compléter]**. Aménagements possibles : **[à compléter par l'organisme]**.

## Risques et lignes rouges du métier (jamais saisis dans un outil d'IA grand public)

1. **Identifiants et coordonnées bancaires** : IBAN, numéros de compte, codes d'accès aux logiciels comptables ou aux plateformes de paiement, mots de passe.
2. **Données de paie** et situation individuelle des agents.
3. **Budget en préparation non voté** et documents de travail **confidentiels** de la commune (hors extraits publics).
4. **Offres d'entreprises et pièces d'une consultation en cours** : confidentialité et égalité des candidats (règles de la commande publique **à vérifier** auprès du DGS).
5. **Dossiers nominatifs** : impayés d'habitants, aides individuelles, situation d'un contribuable.
6. Rappel de fond : **aucun chiffre, taux, plafond, date ou dispositif donné par l'IA n'est repris sans contrôle** sur une source officielle. L'IA ne remplace ni le DGS, ni le service financier, ni le comptable public.
7. Aucune décision (vote, emprunt, plan de financement) n'est « confiée » à l'IA : elle prépare, l'élu décide et signe.

## Livrables remis aux participants

- Le **kit de cas** fictif (règlement, extrait de budget, fiche projet) et le corrigé du formateur (après la séance).
- La **feuille « Mes 3 prompts finances »** : un prompt de résumé de règlement, un prompt « dix questions avant un vote », un prompt « plan de rapport » (testés en séance).
- L'aide-mémoire **« Avant de signer : 5 réflexes »** : source officielle, date, taux, plafond, cumul des aides.
- La **liste « Données à ne jamais saisir »** (version carte à garder).
- La feuille **« Mes trois questions pour le vote »** remplie pendant la séance.
- Ses propres résultats imprimés ou notés à la main (pas d'envoi de données).
- Attestation de fin de formation **[à compléter par l'organisme]**.

## Ce qu'un élu sait faire à la sortie

Il lit un règlement d'aide avec l'IA en dix lignes et sait où se trouvent le taux, le plafond et la date. Il recalcule lui-même une aide plafonnée. Il prépare dix questions avant un vote et en retient trois. Il fait rédiger un texte clair pour expliquer un budget aux habitants. Il sait dire non à l'IA sur les chiffres, et il sait quelles données ne jamais lui confier. Il décide et signe lui-même.

---

# FICHE 2 — N2 Urbanisme et aménagement

| Rubrique Qualiopi | Contenu |
|---|---|
| **Intitulé** | N2 Urbanisme et aménagement : l'IA pour lire, concerter et répondre sans engager la commune (formation des élus locaux) |
| **Public** | Élus locaux : maires, adjoints à l'urbanisme et à l'aménagement, conseillers de la commission urbanisme. Majoritairement seniors, débutants en IA. 5 à 40 personnes. |
| **Prérequis** | Avoir suivi « N1 L'IA au quotidien », **ou** un niveau équivalent **vérifié par le positionnement** : questionnaire papier de 5 questions **[à compléter par l'organisme]** (ouvrir l'outil d'IA, écrire une demande en 5 éléments, expliquer pourquoi on relit toujours). Un élu qui échoue est orienté vers le N1. Aucune connaissance en droit de l'urbanisme n'est demandée. |
| **Durée** | 7 h (voir rythme commun) |
| **Modalités** | Présentiel ou visio. Groupe de 5 à 40 personnes. |
| **Modalités et délais d'accès** | **[à compléter par l'organisme]** |
| **Tarif** | **[à compléter par l'organisme]** |
| **Contacts** | Organisme : **[à compléter]**. Formateur : **[à compléter]**. Référent handicap : **[à compléter]**. |

## Objectifs évaluables (à la fin de la journée, l'élu sait...)

1. **Faire regrouper** avec l'IA une vingtaine d'observations d'habitants en 6 à 8 thèmes, et **compter lui-même** celles qui sont favorables pour contrôler le résultat.
2. **Obtenir** un déroulé de réunion de concertation (ordre du jour, accueil, questions, engagements réalistes) et **retirer** les engagements que la commune ne peut pas tenir.
3. **Expliquer** un article de règlement d'urbanisme en mots simples avec l'IA, puis **répondre** à une question de contrôle en s'appuyant sur le texte et non sur l'IA seule (exemple : une hauteur est-elle autorisée ?).
4. **Rédiger** avec l'IA, puis **corriger à la main**, un projet de réponse à un riverain mécontent qui ne contient **aucune promesse** ni aveu de responsabilité et qui propose un échange.
5. **Repérer** dans une réponse d'IA un article ou une règle cités sans source et les marquer « à vérifier ».

## Déroulé minute par minute

Le kit de cas (« Une enquête publique et un riverain mécontent ») est découpé en deux temps : observations, concertation et règlement le matin ; lettre du riverain et réponse l'après-midi.

| Heure | Min | Type | Séquence | Contenu |
|---|---|---|---|---|
| 0h00 | 20 | Accueil | Tour de salle et positionnement | « Quel projet d'aménagement a fait le plus de bruit chez vous ? » (sans nom d'habitant). Fiche papier de 5 questions + confiance de 1 à 5, **avant**. Vérification des téléphones et de l'outil. |
| 0h20 | 30 | Théorie 1 | L'IA, assistante de lecture et de rédaction | Rappel N1 : elle prédit le mot suivant ; gabarit Rôle · Contexte · Tâche · Format · Ton ; on relit. Ce qu'elle fait bien en urbanisme : trier, résumer, reformuler, proposer un plan de réunion, expliquer simplement. Ce qu'elle fait mal : citer un texte juridique exact, connaître **votre** règlement local. Démo courte d'un article inventé avec aplomb. |
| 0h50 | 25 | Théorie 2 | Lignes rouges du métier | Noms, adresses, parcelles, dossiers nominatifs : rien dans l'IA. Exemple « à ne pas écrire » (« M. Garnier, 12 rue des Tilleuls ») / « à écrire » (« un riverain d'une rue étroite »). Un texte de l'IA n'a **aucune valeur juridique** tant que l'élu ne l'a pas relu et validé. |
| 1h15 | 15 | Pause | | |
| 1h30 | 5 | Pratique 1 | Brief du kit | Scénario : lotissement fictif « Les Clos de l'Aure », 20 observations, vous êtes l'adjoint à l'urbanisme. Les trois règles : données fictives uniquement, l'IA propose l'élu dispose, rien n'est envoyé sans relecture. |
| 1h35 | 12 | Pratique 1 | Démo : regrouper en thèmes (prompt 1) | Le formateur colle les 20 observations. Il demande ensuite « combien sont favorables ? » et **compte à voix haute** avec la salle (n° 19 et 20). |
| 1h47 | 13 | Pratique 1 | Binômes : thèmes et concertation (prompts 1 puis 2) | Chaque binôme refait le regroupement, puis demande le déroulé d'une réunion de 1 h 30. Le formateur circule. |
| 2h00 | 8 | Pratique 1 | Démo : comprendre l'article de règlement (prompt 3) | Article fictif UB-7. Question de contrôle : « Une maison de 8 mètres à l'égout est-elle autorisée ? » (réponse du texte : non). |
| 2h08 | 12 | Pratique 1 | Binômes : l'article et leurs propres questions | Prompt 3 puis une question personnelle (exemple : « combien de places visiteurs pour 24 logements ? » : 6). Calcul contrôlé à la main. |
| 2h20 | 10 | Pratique 1 | Mise en commun | Qui a trouvé un thème oublié ? Un engagement irréaliste dans le déroulé de réunion ? Le formateur note au paperboard. |
| 2h30 | 25 | Théorie 3 | Les textes et l'IA : inventions et prudence | L'IA peut ajouter un alinéa qui n'existe pas ou citer un texte réel avec un faux numéro. Démo de l'invention volontaire : « Que dit la loi nationale sur la distance minimale entre une maison et la limite du voisin ? » Constat : elle cite un article ou un chiffre non fourni, parfois en contradiction avec l'article fictif. Tout texte réel cité est « à vérifier » auprès du service instructeur ou d'une source officielle. |
| 2h55 | 35 | Pratique 2 | **Cas à la carte A : « Le compte rendu d'une réunion publique »** | Le formateur fournit des notes de réunion **fictives**, en désordre (10 à 15 lignes, **[à préparer]**). Démo (8 min) : l'IA produit un compte rendu structuré. Essai à deux (20 min) : même exercice avec le ton « neutre ». Contrôle : l'IA a-t-elle ajouté une décision qui n'a pas été prise ? Restitution (7 min). |
| 3h30 | — | | Déjeuner (hors durée) | |
| 3h30 | 25 | Théorie 4 | Concertation, courrier, responsabilité | Ce qui engage la commune dans un courrier : promesse, délai, chiffre, aveu de responsabilité. La **liste de contrôle en 5 points** du kit. Vocabulaire à éviter : « votre projet sera accepté / refusé / modifié ». Le courrier propose toujours un échange (rencontre, réunion). |
| 3h55 | 5 | Pratique 3 | Démo : analyser la lettre (prompt 4) | La lettre fictive de M. Garnier est analysée : inquiétudes, demandes précises, ce que la commune **ne peut pas** promettre, ce qu'elle peut proposer. |
| 4h00 | 25 | Pratique 3 | Binômes : rédiger la réponse (prompt 5) puis la corriger à la main | 200 mots maximum. Corriger avec la liste de contrôle. Chercher l'invention volontaire (« le projet respecte parfaitement le règlement », « nous garantissons que l'eau sera gérée »). |
| 4h25 | 10 | Pratique 3 | Plénière | 2 ou 3 binômes lisent leur réponse. Le formateur pointe les phrases qui engagent la commune. |
| 4h35 | 5 | Pratique 3 | Quiz éclair | 4 questions. Phrase : « La signature et la responsabilité restent à l'élu. » |
| 4h40 | 15 | Pause | | |
| 4h55 | 50 | Pratique 4 | **Cas à la carte B : « Expliquer une procédure aux habitants »** | Fiche d'une page « Comment se passe un dossier de construction dans notre commune ? ». Démo (10 min) : demander à l'IA un texte en mots simples. Essai à deux (25 min) : les étapes sont **à vérifier** avec le service instructeur ; marquer chaque délai ou texte cité « à vérifier ». Jeu de rôle (10 min) : un binôme joue un habitant qui pose une question, l'autre répond avec la fiche. Restitution (5 min). |
| 5h45 | 40 | Pratique 5 | **Cas à la carte C : « Communiqué d'information avant les travaux »** ou **mon cas à moi** | Au choix. Cas C : communiqué de 150 mots, ton neutre, pour informer les habitants d'un chantier fictif (horaires et dates **à compléter**, aucun engagement). Démo 8 min, essai 25 min, lecture 7 min. Mon cas : chacun écrit en version générique un prompt pour une vraie tâche d'urbanisme de son mandat. |
| 6h25 | 35 | Évaluation | **Exercice noté** (voir plus bas) | 25 min d'exercice individuel, 10 min de correction collective et fiche finale (5 questions + confiance de 1 à 5, **après**). |
| 7h00 | | Fin | | Question d'ouverture : « Quel courrier allez-vous relire différemment cette semaine ? » |

## Méthodes pédagogiques

Démonstration en direct, puis essai à deux sur téléphone, puis mise en commun. Cas fictif de bout en bout (enquête, règlement, lettre). Jeu de rôle « le riverain en réunion ». Chasse aux inventions de l'IA. Liste de contrôle affichée. Supports papier gros caractères.

## Évaluation des acquis

- **Avant et après** : la même fiche de 5 questions et l'échelle de confiance de 1 à 5.
- **Exercice noté (25 min, individuel)** : « Répondre à un second riverain ». Le formateur remet une **lettre fictive** différente (ton inquiet, demande de confirmation par écrit, mention d'un risque d'inondation) et un court article de règlement fictif **[à préparer par le formateur]**. L'élu produit avec l'IA une réponse de 200 mots maximum, puis la corrige à la main, et répond à une question de contrôle sur l'article.

| Critère | 0 point | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| **1. Demande à l'IA** | Prompt vague | Tâche seulement | Rôle, contexte, tâche, ton | Prompt complet avec interdictions explicites (pas de promesse, pas de texte cité) |
| **2. Absence d'engagement** | Promesse ou aveu de responsabilité | Une phrase ambiguë restante | Aucune promesse | Aucune promesse **et** l'élu explique pourquoi une phrase a été retirée |
| **3. Proposition d'échange et ton** | Aucune proposition, ton sec | Proposition vague | Rencontre ou réunion proposée | Rencontre proposée, ton respectueux, 200 mots ou moins |
| **4. Vérification et lignes rouges** | Donnée réelle saisie ou article cité sans réserve | Un contrôle incomplet | Réponse à la question de contrôle appuyée sur le texte | Réponse sur le texte **et** tout texte réel cité marqué « à vérifier » |

Total sur 12. **Seuil de validation : [à fixer avec l'organisme ; proposition de départ : 8 sur 12 et aucune note de 0 aux critères 2 et 4].** Retour écrit et reprise proposée sous le seuil **[modalités à compléter]**.

## Accessibilité

- Salle accessible aux personnes à mobilité réduite : **à vérifier** pour chaque lieu ; sinon visio ou salle alternative.
- Supports imprimés en gros caractères sur demande ; textes du kit aérés, une idée par bloc.
- Pauses régulières, consignes orales et écrites, binôme d'appui pour la prise en main du téléphone.
- En visio : sous-titres si l'outil le permet, consignes répétées dans le chat.
- Besoins particuliers à signaler à l'inscription. Référent handicap : **[à compléter]**. Aménagements possibles : **[à compléter par l'organisme]**.

## Risques et lignes rouges du métier (jamais saisis dans un outil d'IA grand public)

1. **Noms, adresses et coordonnées** des habitants, riverains, demandeurs et pétitionnaires.
2. **Références de parcelles, numéros de permis ou de dossiers** et pièces nominatives d'un dossier réel.
3. **Observations d'une enquête publique** non anonymisées et courriers de riverains réels.
4. **Décisions non notifiées**, avis de services en cours d'instruction, éléments d'un contentieux ou d'un recours.
5. **Aucune promesse** dans un courrier : réduction d'un projet, élargissement d'une rue, protection d'un jardin, reconnaissance de responsabilité.
6. L'IA **n'instruit pas** un dossier et ne dit pas si un projet est conforme : seul le service instructeur le fait. Un texte réel cité par l'IA est « à vérifier ».
7. Un courrier écrit par l'IA n'a **aucune valeur juridique** tant que l'élu ne l'a pas relu, corrigé et signé.

## Livrables remis aux participants

- Le **kit de cas** fictif (20 observations, article UB-7, lettre) et le corrigé du formateur (après la séance).
- La **feuille « Mes 3 prompts urbanisme »** : regrouper des observations, expliquer un article, répondre à un courrier (testés en séance).
- L'affiche **« Avant d'envoyer un courrier : 5 questions »** (liste de contrôle).
- La **liste « Données à ne jamais saisir »** (carte à garder).
- Un **modèle de réponse** de 200 mots à un riverain, annoté « à relire ».
- Ses résultats notés à la main (pas d'envoi de données).
- Attestation de fin de formation **[à compléter par l'organisme]**.

## Ce qu'un élu sait faire à la sortie

Il fait trier des dizaines d'observations en quelques thèmes et vérifie lui-même le décompte. Il prépare une réunion de concertation avec des engagements réalistes. Il se fait expliquer un article de règlement et le contrôle sur le texte. Il rédige, relit et corrige une réponse calme à un habitant, sans promesse ni aveu. Il sait que l'IA invente des textes et n'instruit pas un dossier, et il connaît les données à ne jamais saisir.

---

# FICHE 3 — N2 Culture, patrimoine et tourisme

| Rubrique Qualiopi | Contenu |
|---|---|
| **Intitulé** | N2 Culture, patrimoine et tourisme : l'IA pour organiser, valoriser et fabriquer un petit outil (formation des élus locaux) |
| **Public** | Élus locaux : maires, adjoints à la culture, à la vie associative, au patrimoine, au tourisme et à l'animation, conseillers concernés. Majoritairement seniors, débutants en IA. 5 à 40 personnes. |
| **Prérequis** | Avoir suivi « N1 L'IA au quotidien », **ou** un niveau équivalent **vérifié par le positionnement** : questionnaire papier de 5 questions **[à compléter par l'organisme]** (ouvrir l'outil d'IA, écrire une demande en 5 éléments, expliquer pourquoi on relit toujours). Un élu qui échoue est orienté vers le N1. Aucune connaissance en informatique n'est demandée. |
| **Durée** | 7 h (voir rythme commun) |
| **Modalités** | Présentiel ou visio. Groupe de 5 à 40 personnes. Pour la démonstration de fabrication d'outil, un ordinateur ou un second écran pour le formateur est nécessaire. |
| **Modalités et délais d'accès** | **[à compléter par l'organisme]** |
| **Tarif** | **[à compléter par l'organisme]** |
| **Contacts** | Organisme : **[à compléter]**. Formateur : **[à compléter]**. Référent handicap : **[à compléter]**. |

## Objectifs évaluables (à la fin de la journée, l'élu sait...)

1. **Rédiger** une demande à l'IA qui donne les faits et les règles d'un casse-tête d'organisation (salles, créneaux, associations) et **obtenir** un tableau de planning.
2. **Vérifier** à la main un planning produit par l'IA (conflit de salle, salle fermée, accès fauteuil, capacité, équipement) et **trouver** au moins une erreur.
3. **Corriger** l'IA en une phrase claire, sans repartir de zéro, et obtenir un tableau mis à jour.
4. **Expliquer** en deux phrases ce qu'est un outil fabriqué par conversation (« vibe coding »), et **citer** deux limites d'un prototype (pas de sauvegarde, pas de sécurité, pas de publication sans le service informatique).
5. **Rédiger** avec l'IA un texte de valorisation (patrimoine, programme, accueil de visiteurs) et **marquer** « à vérifier » tout fait historique, date, nom ou horaire.

## Déroulé minute par minute

Le kit de cas (« 15 associations, 4 salles, un planning ») est découpé en deux temps : le planning avec l'IA et sa vérification le matin ; la démonstration d'un petit outil fabriqué par conversation l'après-midi.

| Heure | Min | Type | Séquence | Contenu |
|---|---|---|---|---|
| 0h00 | 20 | Accueil | Tour de salle et positionnement | « Quel événement culturel vous demande le plus d'organisation ? » (5 mots). Fiche papier de 5 questions + confiance de 1 à 5, **avant**. Vérification des téléphones et de l'outil. |
| 0h20 | 30 | Théorie 1 | L'IA, assistante d'organisation et de rédaction | Rappel N1 : elle prédit le mot suivant ; gabarit Rôle · Contexte · Tâche · Format · Ton ; on relit. En culture : plannings, textes d'accueil, programmes, courriers aux associations. Ce qu'elle ne sait pas : le terrain (l'escalier raide, le voisin qui se plaint, l'adhérent qui vient de se blesser). Un ton sûr n'est pas une preuve. |
| 0h50 | 25 | Théorie 2 | Lignes rouges du métier | Listes d'adhérents, téléphones, adresses, photos de personnes : rien dans l'IA. Droit d'auteur et droit à l'image : principes simples, règles exactes **à vérifier**. Exemple « à ne pas écrire » / « à écrire ». |
| 1h15 | 15 | Pause | | |
| 1h30 | 5 | Pratique 1 | Brief du kit | Scénario : décembre, Sophie Lenoir (adjointe à la culture, fictive) prépare le planning de janvier à mars : 15 associations, 4 salles. Présentation des tableaux de salles et d'associations. Question : « Quelle salle sera la plus difficile à gérer ? » |
| 1h35 | 10 | Pratique 1 | Démo : premier planning (prompt 1) | Le formateur colle le prompt 1. Commentaire : « Je ne lui ai pas dit comment faire. Je lui ai donné les faits et les règles. » Il montre ce qui peut mal tourner (peinture aux Tilleuls, chorale sans piano) et lance le prompt 2 de vérification. |
| 1h45 | 25 | Pratique 1 | Binômes : planning, recherche d'erreur et correction (prompts 1, puis 3) | Un lit, l'autre tape, on change à mi-parcours. Chercher une erreur avec la liste du kit, puis envoyer le prompt 3 de correction. Bonus : prompt 4 (note à la maire). Le formateur circule et pose des questions (« Cette salle a-t-elle un piano ? »). |
| 2h10 | 20 | Pratique 1 | Vérification à la main et mise en commun | Crayon et surligneur : vérifier salle par salle. Projection de la solution de référence ; il existe plusieurs bons plannings. Liste de contrôle à voix haute : 15 associations placées, aucune salle en double, aucun fauteuil dans l'escalier. |
| 2h30 | 25 | Théorie 3 | Écrire des règles pour l'IA | Les faits, les règles absolues, les priorités : comment les écrire. Pourquoi l'IA oublie une contrainte quand la liste est longue. Les erreurs fréquentes : conflit invisible, salle fermée, accessibilité oubliée, capacité, équipement, plafond de créneaux. Principe : celui qui signe le planning est responsable. |
| 2h55 | 35 | Pratique 2 | **Cas à la carte A : « Écrire aux associations dont le souhait n'est pas satisfait »** | Démo (8 min) : courrier type aimable, avec la solution proposée, à partir du planning du matin. Essai à deux (20 min) : adapter pour une association précise (nom fictif, créneau le plus proche). Contrôle : le courrier ne promet-il rien d'autre que ce qui est dans le planning ? Restitution (7 min). |
| 3h30 | — | | Déjeuner (hors durée) | |
| 3h30 | 25 | Théorie 4 | Un outil fabriqué par conversation | Message du kit : « Je ne regarde pas le code, je parle, et je regarde ce qui s'affiche. » C'est un **prototype** : pas de sauvegarde, pas relié à un vrai agenda, pas fait pour être publié tel quel. Idéal pour tester une idée ou montrer à un collègue. Un vrai outil durable passe par le service informatique ou un prestataire, avec la sécurité et la protection des données. |
| 3h55 | 45 | Pratique 3 | Démo de fabrication d'outil (prompts V1 à V5) | Formateur seul à l'écran, élus qui regardent et proposent. V1 (10 min) : le tableau de planning s'affiche. V2 (5 min) : couleurs par salle. V3 (10 min) : bouton « Vérifier les conflits » ; test d'un cas exprès faux (« 45 personnes aux Tilleuls : la case doit passer en rouge »). V4 (8 min) : déplacer une association ; **moment fort** : un élu volontaire dicte un changement (« Mets la chorale le mercredi soir ») et le formateur le tape tel quel. V5 (5 min) : alerte fauteuil. Conclusion et limites (7 min). **Plan B : fichier prêt, captures d'écran.** |
| 4h40 | 15 | Pause | | |
| 4h55 | 50 | Pratique 4 | **Cas à la carte B : « Valoriser le patrimoine local »** | Texte pour un panneau ou un dépliant à partir de **quelques faits fournis par le formateur** (fictifs ou de la commune de la formation, **[à préparer]**). Démo (10 min) : texte de 120 mots pour un panneau, puis version simple pour des enfants. Essai à deux (25 min). Contrôle (10 min) : l'IA a-t-elle ajouté une date, un nom ou une anecdote que vous n'avez pas donnés ? Tout fait historique est « à vérifier » auprès de sources locales (archives, société d'histoire **[à compléter]**). Restitution (5 min). |
| 5h45 | 40 | Pratique 5 | **Cas à la carte C : « Accueillir les visiteurs »** ou **mon cas à moi** | Au choix. Cas C : une page « À voir, à faire dans la commune » et cinq questions fréquentes de visiteurs, avec horaires et tarifs laissés **[à compléter]**, aucun prix inventé. Démo 8 min, essai 25 min, lecture 7 min. Mon cas : chacun écrit en version générique un prompt pour une vraie tâche culturelle de son mandat (programme d'une saison, mot de bienvenue). |
| 6h25 | 35 | Évaluation | **Exercice noté** (voir plus bas) | 25 min d'exercice individuel, 10 min de correction collective et fiche finale (5 questions + confiance de 1 à 5, **après**). |
| 7h00 | | Fin | | Question d'ouverture : « Quel casse-tête d'organisation allez-vous confier à l'IA cette semaine ? » |

## Méthodes pédagogiques

Démonstration en direct, puis essai à deux sur téléphone, puis vérification à la main avec crayon. Démonstration de fabrication d'un petit outil par le formateur. Cas fictif d'organisation de bout en bout. Corrigé de référence présenté **après** l'essai. Supports papier gros caractères.

## Évaluation des acquis

- **Avant et après** : la même fiche de 5 questions et l'échelle de confiance de 1 à 5.
- **Exercice noté (25 min, individuel)** : « Mini-planning à contrôler ». Le formateur remet **6 associations fictives et 2 salles** (jours d'ouverture, capacité, un équipement obligatoire, un accès fauteuil) ainsi qu'un planning proposé par une IA qui contient **une erreur cachée** **[à préparer par le formateur]**. L'élu trouve l'erreur par vérification à la main, la décrit en une phrase, la fait corriger par l'IA, puis contrôle le nouveau tableau.

| Critère | 0 point | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| **1. Demande claire** | Prompt vague | Faits sans règles | Faits et règles | Faits, règles, priorités et format de réponse demandés |
| **2. Vérification à la main** | Aucune | Contrôle partiel | Trouve l'erreur cachée | Trouve l'erreur et vérifie les autres lignes (salle ouverte, taille, équipement, accès fauteuil) |
| **3. Correction à l'IA** | Repart de zéro | Message imprécis | Une phrase claire qui décrit l'erreur | Une phrase claire, « corrige uniquement ce point », puis nouveau contrôle |
| **4. Lignes rouges et limites** | Données personnelles réelles saisies | Données fictives mais limites non citées | Respecte les lignes rouges | Respecte les lignes rouges **et** explique deux limites d'un prototype |

Total sur 12. **Seuil de validation : [à fixer avec l'organisme ; proposition de départ : 8 sur 12 et aucune note de 0 au critère 4].** Retour écrit et reprise proposée sous le seuil **[modalités à compléter]**.

## Accessibilité

- Salle accessible aux personnes à mobilité réduite : **à vérifier** ; sinon visio ou salle alternative.
- Supports imprimés en gros caractères sur demande ; couleurs des tableaux à fort contraste, jamais la couleur seule pour porter une information.
- Pauses régulières, consignes orales et écrites, binôme d'appui pour le téléphone.
- En visio : sous-titres si l'outil le permet ; la démo d'outil est décrite à voix haute et partagée en une seule fenêtre.
- Besoins particuliers à signaler à l'inscription. Référent handicap : **[à compléter]**. Aménagements possibles : **[à compléter par l'organisme]**.

## Risques et lignes rouges du métier (jamais saisis dans un outil d'IA grand public)

1. **Noms, téléphones, adresses** d'adhérents, de bénévoles, d'artistes et de présidents d'associations.
2. **Listes d'adhérents ou d'inscrits** (dont enfants) et **photos de personnes identifiables** (règles du droit à l'image **à vérifier**).
3. **Contrats d'artistes, cachets, conventions** et dossiers de subvention nominatifs en cours.
4. **Textes, images ou musiques protégés** copiés dans l'IA ; images ou textes générés : règles de droit d'auteur et mentions **à vérifier**.
5. **Faits historiques, dates, horaires, tarifs** donnés par l'IA : toujours « à vérifier ».
6. Un outil fabriqué par conversation n'est **jamais publié** sur le site ou les réseaux de la commune sans l'avis du service informatique, et ne reçoit **aucune donnée personnelle réelle**.
7. Le planning final est une décision de l'élu : l'IA ne connaît pas le terrain.

## Livrables remis aux participants

- Le **kit de cas** fictif (salles, associations, règles) et la **solution de référence** (après la séance).
- La **feuille « Mes 3 prompts culture »** : planning, correction, courrier aux associations (testés en séance).
- La **liste de contrôle d'un planning** (conflits, salles fermées, accès fauteuil, capacité, équipement, plafond de créneaux).
- Une **fiche « Prototype ou vrai outil ? »** : ce qu'on peut faire seul, ce qui passe par le service informatique.
- Un **modèle de courrier** aux associations dont le souhait n'est pas satisfait.
- La **liste « Données à ne jamais saisir »** (carte à garder).
- Attestation de fin de formation **[à compléter par l'organisme]**.

## Ce qu'un élu sait faire à la sortie

Il confie à l'IA un planning compliqué en lui donnant les faits et les règles, puis il le vérifie salle par salle et corrige en une phrase. Il écrit aux associations dont le souhait est refusé, avec une solution proposée. Il fait rédiger un texte de valorisation ou d'accueil en marquant les faits à vérifier. Il comprend ce qu'est un prototype fabriqué par conversation, et sait où il s'arrête.

---

# FICHE 4 — N2 Social, solidarités et seniors

| Rubrique Qualiopi | Contenu |
|---|---|
| **Intitulé** | N2 Social, solidarités et seniors : l'IA pour des textes clairs pour tous, un plan de veille et la protection contre les arnaques (formation des élus locaux) |
| **Public** | Élus locaux : maires, adjoints aux solidarités, aux seniors, à l'action sociale, vice-présidents ou membres du CCAS, conseillers concernés. Majoritairement seniors, débutants en IA. 5 à 40 personnes. |
| **Prérequis** | Avoir suivi « N1 L'IA au quotidien », **ou** un niveau équivalent **vérifié par le positionnement** : questionnaire papier de 5 questions **[à compléter par l'organisme]** (ouvrir l'outil d'IA, écrire une demande en 5 éléments, expliquer pourquoi on relit toujours, citer une règle sur les données). Un élu qui échoue est orienté vers le N1. Aucune connaissance en action sociale n'est demandée. |
| **Durée** | 7 h (voir rythme commun) |
| **Modalités** | Présentiel ou visio. Groupe de 5 à 40 personnes. |
| **Modalités et délais d'accès** | **[à compléter par l'organisme]** |
| **Tarif** | **[à compléter par l'organisme]** |
| **Contacts** | Organisme : **[à compléter]**. Formateur : **[à compléter]**. Référent handicap : **[à compléter]**. |

## Objectifs évaluables (à la fin de la journée, l'élu sait...)

1. **Réécrire** avec l'IA un courrier administratif en français facile à lire et à comprendre (phrases courtes, essentiel en premier, jargon expliqué), puis en **version gros caractères** et en **SMS** de 160 caractères ou moins.
2. **Vérifier** qu'un texte simplifié garde le caractère facultatif d'une inscription et le droit de se retirer, et le marquer « à valider avec le CCAS ».
3. **Décrire** une situation sensible en **cas générique** (sans nom, sans adresse, sans donnée de santé) pour demander de l'aide à l'IA.
4. **Compléter** avec l'IA la trame d'un plan de veille (canicule ou autre) en marquant « à vérifier avec le CCAS » tout seuil, délai ou règle, et **préparer** cinq questions pour le CCAS.
5. **Reconnaître** deux signes d'arnaque visant les seniors (faux agent, voix clonée, faux message officiel) et **rédiger** une fiche d'alerte simple.

## Déroulé minute par minute

Le kit de cas (« Un courrier clair pour tous et un plan canicule ») est découpé en deux temps : courrier FALC, gros caractères et SMS le matin ; plan canicule et arnaques l'après-midi. Le kit dure 50 minutes : il est étiré à 105 minutes pour un public senior, avec des temps de relecture.

| Heure | Min | Type | Séquence | Contenu |
|---|---|---|---|---|
| 0h00 | 20 | Accueil | Tour de salle et positionnement | « Quel courrier de la mairie les habitants ne comprennent pas ? » (5 mots). Fiche papier de 5 questions + confiance de 1 à 5, **avant**. Vérification des téléphones et de l'outil. |
| 0h20 | 30 | Théorie 1 | L'IA, aide à écrire clair et à préparer | Rappel N1 : elle prédit le mot suivant ; gabarit Rôle · Contexte · Tâche · Format · Ton ; on relit. En social : simplifier un texte, préparer une trame, des idées de messages. Ce qu'elle fait mal : les chiffres, les numéros, les règles de santé et d'aide sociale, les situations individuelles. Elle n'est ni un travailleur social, ni un médecin. |
| 0h50 | 25 | Théorie 2 | Lignes rouges du métier | Nom, adresse, santé, revenus, situation familiale : jamais. Démo « à ne pas écrire » (« Mme X, 84 ans, diabétique, seule au 12 rue... ») / « à écrire » (« une personne âgée isolée, avec besoin de suivi régulier »). Rappel du secret professionnel et de la confidentialité du CCAS (règles exactes **à vérifier**). |
| 1h15 | 15 | Pause | | |
| 1h30 | 5 | Pratique 1 | Brief du kit | Scénario : vous avez la délégation solidarités et seniors à Valmont-sur-Aure. Le CCAS a préparé un courrier d'inscription à la liste de veille canicule : correct mais incompréhensible. Lecture du courrier jargonneux, question à la salle : « Qui le comprend du premier coup ? » |
| 1h35 | 15 | Pratique 1 | Démo : version FALC (prompt 1) | Le formateur lance le prompt 1 à l'écran, avec date, téléphone et horaires **fictifs**. Lecture à voix haute, repérage des mots simplifiés. |
| 1h50 | 25 | Pratique 1 | Binômes : FALC puis gros caractères (prompts 1 et 2) | Coller le courrier fictif, relire la version FALC (phrases courtes, action, date et contact dans les 3 premières lignes), puis demander la version gros caractères. Le formateur circule. |
| 2h15 | 10 | Pratique 1 | Binômes : version SMS (prompt 3) | Comptage des caractères à la main : 160 ou moins, date et numéro présents. |
| 2h25 | 5 | Pratique 1 | Comparaison | Deux ou trois versions lues. Question : « Un voisin de 85 ans comprendrait-il ? » |
| 2h30 | 25 | Théorie 3 | Le FALC et la simplification | Les principes : une idée par phrase, mots simples, l'essentiel en premier, ton respectueux sans infantiliser. Une réécriture par IA **n'est pas** un document labellisé FALC : relecture par des habitants ou une association concernée. **Simplifier n'est pas appauvrir** : le caractère facultatif de l'inscription et le droit de se retirer doivent rester clairs. |
| 2h55 | 35 | Pratique 2 | **Cas à la carte A : « Invitation au repas des aînés »** | Variante du kit : une invitation (date, lieu, horaires **à compléter**, aucun prix). Démo (8 min) : version FALC. Essai à deux (20 min) : version gros caractères et SMS. Contrôle : toutes les informations sont-elles marquées « à compléter » quand elles manquent ? Restitution (7 min). |
| 3h30 | — | | Déjeuner (hors durée) | |
| 3h30 | 25 | Théorie 4 | Arnaques visant les seniors | Faux agent de la mairie ou du CCAS, voix clonée d'un proche, faux message officiel qui réclame un code. Les signaux : urgence, secret, demande d'argent ou de code. Les 3 gestes : raccrocher, ne rien donner, rappeler le vrai numéro (celui que l'on connaît déjà). Aucun numéro officiel n'est donné par l'IA : « numéro à vérifier ». |
| 3h55 | 15 | Pratique 3 | Démo : la trame du plan canicule (prompt 4) | La trame projetée est complétée **en cas générique**. Les rubriques sensibles restent marquées « à vérifier » (seuils, déclenchement, liste de veille, lieux frais). |
| 4h10 | 20 | Pratique 3 | Binômes : trame du plan et 5 questions au CCAS | Compléter la trame avec l'IA, garder les marques « à vérifier », écrire sur papier les 5 questions à poser au CCAS. |
| 4h30 | 10 | Pratique 3 | Fiche anti-arnaques (prompt 5) | Fiche d'une page en FALC sur 3 arnaques. Lecture d'un exemple de faux SMS de la mairie. Quiz de 4 questions en fin de bloc. |
| 4h40 | 15 | Pause | | |
| 4h55 | 50 | Pratique 4 | **Cas à la carte B : « Répondre à une demande d'aide sans s'engager »** | Une lettre **fictive** d'un habitant demande un coup de pouce (situation décrite de façon générique, sans nom ni santé, **[à préparer]**). Démo (10 min) : l'IA propose une réponse chaleureuse qui oriente vers le CCAS, sans promesse d'aide. Essai à deux (25 min) : corriger pour retirer toute promesse et toute donnée de santé. Jeu de rôle (10 min) : accueil téléphonique, l'un joue l'habitant, l'autre l'élu. Restitution (5 min). |
| 5h45 | 40 | Pratique 5 | **Cas à la carte C : « Préparer un rendez-vous avec une famille »** ou **mon cas à moi** | Au choix. Cas C : guide d'accueil **générique** (questions à poser, documents à demander, qui orienter, ce qu'on ne promet pas), à partir d'un scénario fictif sans nom. Démo 8 min, essai 25 min, lecture 7 min. Mon cas : chacun écrit en version générique un prompt pour une vraie tâche sociale de son mandat. |
| 6h25 | 35 | Évaluation | **Exercice noté** (voir plus bas) | 25 min d'exercice individuel, 10 min de correction collective et fiche finale (5 questions + confiance de 1 à 5, **après**). |
| 7h00 | | Fin | | Question d'ouverture : « Quel texte de la mairie allez-vous rendre plus clair cette semaine ? » |

## Méthodes pédagogiques

Démonstration en direct, puis essai à deux sur téléphone, puis lecture à voix haute et comparaison des versions. Jeu de rôle (accueil, arnaque). Cas fictif de bout en bout. Exemples « à ne pas écrire / à écrire ». Supports papier en gros caractères, montrés comme exemple du rendu.

## Évaluation des acquis

- **Avant et après** : la même fiche de 5 questions et l'échelle de confiance de 1 à 5.
- **Exercice noté (25 min, individuel)** : « Un second courrier à rendre clair ». Le formateur remet un **autre courrier jargonneux fictif** (par exemple sur le portage de repas ou le transport solidaire, informations **à compléter**, **[à préparer par le formateur]**). L'élu produit avec l'IA une version FALC et un SMS, relit, puis écrit sur papier deux signes d'arnaque.

| Critère | 0 point | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| **1. Lisibilité** | Texte inchangé ou jargon restant | Phrases encore longues | Phrases courtes, jargon expliqué | Phrases de 15 mots ou moins en moyenne, titre clair, jargon expliqué |
| **2. Information essentielle** | Action, date ou contact absents | Un seul des trois présent dans les 3 premières lignes | Les trois présents | Les trois présents dans les 3 premières lignes **et** SMS de 160 caractères ou moins avec date et numéro |
| **3. Fidélité et prudence** | Caractère facultatif perdu, chiffre inventé | Caractère facultatif flou | Caractère facultatif conservé | Caractère facultatif conservé, informations manquantes marquées « à compléter », mention « à valider avec le CCAS » |
| **4. Données et arnaques** | Donnée personnelle ou de santé saisie | Cas décrit sans nom mais avec détail de santé | Cas générique respecté | Cas générique **et** deux signes d'arnaque cités correctement |

Total sur 12. **Seuil de validation : [à fixer avec l'organisme ; proposition de départ : 8 sur 12 et aucune note de 0 aux critères 3 et 4].** Retour écrit et reprise proposée sous le seuil **[modalités à compléter]**.

## Accessibilité

- Salle accessible aux personnes à mobilité réduite : **à vérifier** ; sinon visio ou salle alternative.
- Supports en gros caractères sur demande, texte aéré, pas de texte en couleur seule, version papier testée à l'impression.
- Pauses régulières, consignes dites et écrites, binôme d'appui pour le téléphone.
- En visio : sous-titres si l'outil le permet, consignes répétées dans le chat, lecture à voix haute des textes projetés.
- Besoins particuliers à signaler à l'inscription. Référent handicap : **[à compléter]**. Aménagements possibles : **[à compléter par l'organisme]**.

## Risques et lignes rouges du métier (jamais saisis dans un outil d'IA grand public)

1. **Nom, prénom, adresse, téléphone** d'une personne accompagnée ou de sa famille.
2. **Toute donnée de santé** (maladie, handicap, traitement, dépendance), toute donnée de **revenus, de situation familiale, de logement** ou de dossier d'aide.
3. **Listes nominatives** : registre ou liste de veille, bénéficiaires d'aides, colis, portage de repas.
4. **Situations concernant des mineurs, des violences ou des urgences** : jamais décrites dans l'IA, même sans nom ; l'élu se tourne vers le CCAS et les professionnels.
5. **Numéros, seuils, horaires, règles d'aide** donnés par l'IA : toujours « à vérifier » auprès du CCAS, de la préfecture ou du service concerné.
6. **Aucune promesse d'aide** dans un courrier : l'attribution relève des règles de la commune et du CCAS **[à vérifier]**.
7. L'IA n'est ni médecin ni travailleur social ; une réécriture FALC par IA n'est pas un document labellisé, et tout texte diffusé est relu par un humain.

## Livrables remis aux participants

- Le **kit de cas** fictif (courrier jargonneux, trame du plan canicule) et le corrigé du formateur (après la séance).
- La **feuille « Mes 3 prompts social »** : FALC, SMS, cas générique (testés en séance).
- Le **courrier FALC, la version gros caractères et le SMS** produits en séance, notés à la main ou imprimés.
- La **trame de plan canicule** annotée, avec les « à vérifier » et les 5 questions au CCAS.
- La **fiche anti-arnaques** d'une page en FALC.
- La carte **« À ne pas écrire / à écrire »** et la **liste « Données à ne jamais saisir »**.
- Attestation de fin de formation **[à compléter par l'organisme]**.

## Ce qu'un élu sait faire à la sortie

Il rend un courrier administratif lisible par tous en une demi-heure, en version papier gros caractères et en SMS, tout en gardant le caractère facultatif d'une inscription. Il décrit une situation sensible sans nom ni santé. Il prépare la trame d'un plan de veille et la liste des questions à poser au CCAS. Il reconnaît les arnaques visant les seniors et fait une fiche d'alerte. Il sait où s'arrête l'IA et où commence le professionnel.
