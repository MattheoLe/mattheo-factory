# Cas pratique : Urbanisme, le plan local d'urbanisme en clair

**Niveau 2 (délégation urbanisme) · Deux versions : FLASH 10 minutes (« tour des métiers ») et COMPLET 45 minutes · Format : le formateur tient la machine, un élu volontaire pilote en dictant, la salle commente, vote et cherche les erreurs**

> Univers fictif : commune de Valmont-sur-Aure (3 400 habitants). Maire : Hélène Marchand. DGS : Karim Benali. Adjoint à l'urbanisme : Jean Morel. Habitant : M. Perrin. Personnages, lieux, parcelle et règlement sont inventés. Aucune référence à un vrai texte : si l'IA en cite un, c'est « à vérifier ».
>
> Cohérence avec le kit `urbanisme-enquete.md` : même commune, même zone UB, mêmes chiffres de l'article UB-7 (7 m à l'égout, 10 m au faîtage, 5 m de la voie, 4 m minimum des limites, 30 % de pleine terre).

---

## 1. Cible et compétence apprise

**Cible** : élus (délégués à l'urbanisme ou simplement curieux), débutants en IA, qui n'osent pas ouvrir un règlement de PLU. Aucun élu ne touche la machine : il dicte, il ne tape pas.

**Compétence apprise** : partir d'une question concrète d'habitant pour obtenir une réponse compréhensible, en suivant le chemin **un besoin, un premier outil, un deuxième outil, une réponse**. À la fin, l'élu sait :
1. transformer une demande floue (« je peux construire ? ») en question précise, avec les bonnes données ;
2. faire lire un règlement par l'IA en langage clair, en lui interdisant de sortir du texte fourni ;
3. faire produire un support visuel (schéma, tableau récapitulatif) pour comprendre et pour montrer ;
4. préparer une réponse prudente à l'habitant et la liste de ce que le service instructeur doit valider ;
5. repérer un article inventé ou une confusion de zones en comparant avec le papier.

**Message clé** : l'IA explique le règlement, elle ne l'applique pas. L'avis officiel appartient au service instructeur.

---

## 2. Le mini-parcours en 4 étapes

| Étape | Outil ou type d'outil | Ce que dicte le volontaire | Ce qui apparaît à l'écran | Ce que la salle fait |
|---|---|---|---|---|
| **1. Le besoin** | Assistant IA conversationnel (ChatGPT, Claude, Mistral Le Chat ou équivalent) | « Un habitant demande s'il peut faire une extension de 25 m² et un abri de jardin. Aide-moi à poser les bonnes questions. » | Une liste de données utiles : zone, taille du terrain, distances, hauteurs, surfaces déjà construites | Barre au crayon les données déjà connues (fiche 3.2) et dit celles qui manquent |
| **2. Premier outil : lire le règlement en clair** | Le même assistant, avec le règlement fictif collé dedans | « Voici le règlement de la zone et le projet. Dis-moi, règle par règle, ce qui est respecté, ce qui ne l'est pas, ce qui manque. » | Un tableau « règle / ce que dit le texte / projet de M. Perrin / verdict » | Suit sur le papier, vote à main levée « conforme / pas conforme » avant de voir chaque verdict |
| **3. Deuxième outil : le support visuel** | Outil de schéma ou d'image (assistant qui sait faire un croquis, générateur d'images, ou simple tableau récapitulatif si pas d'outil visuel) | « Fais-moi un schéma vu de dessus du terrain : la maison, l'extension, l'abri, la rue, les limites, avec les distances. » | Un croquis (ou, à défaut, un tableau chiffré) du terrain | Vérifie les distances du croquis avec celles de la fiche. Compte les erreurs de dessin (il y en a souvent) |
| **4. La réponse** | Assistant IA, puis relecture humaine | « Rédige une réponse courte et prudente à M. Perrin, et dresse la liste des points à faire valider par le service instructeur. » | Un courrier de 120 mots maximum et une liste de points à valider | Passe le courrier à la liste de contrôle (section 9), barre toute promesse, ajoute un point oublié |

Le raté (section 7) s'insère à l'étape 2, juste après le tableau.

---

## 3. Données fictives complètes

**Règle d'or à répéter** : on ne travaille ici QUE sur ces textes inventés. Dans la vraie vie, pas de nom, d'adresse ni de numéro de parcelle dans une IA grand public.

### 3.1 La demande de M. Perrin (fictif)

> « Bonjour, j'habite à Valmont-sur-Aure. Je voudrais agrandir ma maison de 25 m² pour faire un bureau, et installer un abri de jardin. Est-ce que j'ai le droit ? Merci de me répondre simplement. »

**Question de départ posée à la salle** : « Que faut-il savoir de plus avant de répondre ? »

### 3.2 Le terrain et le projet (fiche à imprimer)

| Donnée | Valeur |
|---|---|
| Zone | UB (quartiers pavillonnaires) |
| Parcelle | rectangle de 24 m de large (est-ouest) sur 25 m de profondeur (nord-sud), soit 600 m² |
| Rue | au sud de la parcelle |
| Maison existante | 9 m de large sur 10 m de profondeur, soit 90 m² d'emprise au sol ; hauteur 6 m à l'égout, 9 m au faîtage |
| Position de la maison | à 6 m de la rue, à 7 m de la limite ouest, à 8 m de la limite est |
| Surfaces déjà imperméabilisées (hors maison) | terrasse 20 m² + allée 30 m² = 50 m² |
| **Projet 1 : extension** | 5 m × 5 m = 25 m², de plain-pied, toit plat, 3 m de hauteur, collée au mur est de la maison, donc à 3 m de la limite est |
| **Projet 2 : abri de jardin** | 3 m × 3 m = 9 m², 2,5 m de hauteur, au coin nord-ouest, à 1 m de la limite nord et à 1 m de la limite ouest |

### 3.3 Schéma décrit en mots (vue de dessus, nord en haut)

> Un grand rectangle (la parcelle), plus large que haut. La rue passe en bas, sur toute la largeur. La maison est un rectangle au centre-bas, un peu décalé vers la gauche (l'ouest) : 6 m au-dessus de la rue, 7 m de la limite gauche, 8 m de la limite droite. Contre le mur droit de la maison, un petit carré hachuré : l'extension de 25 m². Entre ce carré et la limite droite, un espace de 3 m, repéré par une flèche rouge. En haut à gauche, dans l'angle, un tout petit carré : l'abri de 9 m², à 1 m de chacune des deux limites. Devant la maison, entre la rue et la façade, l'allée (30 m²) ; derrière la maison, la terrasse (20 m²). Le reste est en pelouse (pleine terre).

### 3.4 Extrait du règlement de la zone UB (document fictif, environ 500 mots)

> **PLU de Valmont-sur-Aure (document fictif), zone UB, extrait**
>
> **Caractère de la zone.** Zone d'habitat de maisons individuelles, desservie par les réseaux, où l'on souhaite conserver un cadre aéré et planté.
>
> **UB-7.1 Hauteur.** La hauteur d'une construction ne peut dépasser 7 mètres à l'égout du toit et 10 mètres au faîtage. Un dépassement de 1 mètre est toléré pour les cheminées et les édicules techniques.
>
> **UB-7.2 Implantation.** Les constructions sont implantées à au moins 5 mètres de la voie publique. Par rapport aux limites séparatives, la distance horizontale entre tout point du bâtiment et la limite doit être au moins égale à la moitié de la hauteur de ce point, sans pouvoir être inférieure à 4 mètres.
>
> **UB-7.3 Espaces libres.** Au moins 30 % de la surface de la parcelle doit rester en pleine terre, non imperméabilisée. Les arbres de plus de 40 cm de diamètre sont conservés, sauf impossibilité technique justifiée.
>
> **UB-7.4 Stationnement.** Il est exigé deux places de stationnement par logement. Une extension qui ne crée pas de logement ne demande aucune place supplémentaire.
>
> **UB-8.1 Emprise au sol.** L'emprise au sol de l'ensemble des constructions (maison, extensions, annexes) ne peut dépasser 30 % de la surface de la parcelle.
>
> **UB-8.2 Extensions.** Une extension respecte les articles UB-7.1 à UB-7.3. Sa hauteur ne dépasse pas celle de la maison existante. Elle est limitée à 40 m² par rapport à la maison telle qu'elle existait à la date d'approbation du plan.
>
> **UB-8.3 Annexes.** Les annexes (abri de jardin, garage séparé, bûcher) sont limitées à 12 m² chacune et à 3 mètres de hauteur. Par exception à l'article UB-7.2, une annexe peut être implantée à 1 mètre au minimum des limites séparatives. Elle ne peut pas être implantée entre la voie publique et la façade de la maison.
>
> **UB-8.4 Aspect extérieur.** Les extensions reprennent les teintes de la maison existante. Les toitures plates sont admises pour les extensions de plain-pied. Les clôtures ne dépassent pas 1,80 mètre.
>
> **UB-8.5 Formalités.** Le type de dossier à déposer (déclaration ou demande de permis) dépend de la surface et de la situation du projet. Il est vérifié avec le service instructeur de la commune.

*Aucun autre article n'existe pour la zone UB dans ce document fictif. Cette phrase est le fil conducteur du raté.*

### 3.5 Extrait de la zone voisine UA (centre-bourg), pour le raté « confusion de zones »

> **Zone UA (centre-bourg), extrait (fictif).** UA-7.1 : hauteur maximale de 9 mètres à l'égout du toit. UA-7.2 : les constructions sont implantées à l'alignement de la voie ou avec un recul de 2 mètres maximum ; elles peuvent s'implanter sur les limites séparatives. UA-7.3 : pas d'obligation de pleine terre.

**Solution de référence (formateur uniquement, à ne pas afficher avant le vote) :**

| Règle | Maison de M. Perrin | Verdict |
|---|---|---|
| Hauteur (UB-7.1) | extension 3 m, abri 2,5 m, max 7 m | Respecté |
| Distance à la voie (UB-7.2) | maison déjà à 6 m, extension à l'est donc pas vers la rue ; abri au fond | Respecté |
| Distance aux limites : extension (UB-7.2) | 3 m de la limite est, minimum exigé 4 m (la moitié de 3 m ferait 1,5 m, mais le minimum de 4 m s'applique) | **Non respecté : il manque 1 m** |
| Distance aux limites : abri (UB-8.3) | 1 m des limites nord et ouest, minimum 1 m | Respecté, juste |
| Emprise au sol (UB-8.1) | 90 + 25 + 9 = 124 m², maximum 180 m² (30 % de 600) | Respecté |
| Pleine terre (UB-7.3) | 600 − 90 − 25 − 9 − 50 = 426 m², soit 71 %, minimum 30 % | Respecté |
| Extension 40 m² maximum (UB-8.2) | 25 m² | Respecté |
| Annexe 12 m² et 3 m (UB-8.3) | 9 m² et 2,5 m | Respecté |
| Formalités (UB-8.5) | non précisées dans le règlement | À valider par le service instructeur |

**Conclusion à retenir** : un seul point bloquant, l'extension est trop près de la limite est. Deux pistes à proposer à titre indicatif : réduire la largeur à 4 m (4 m × 6,25 m = 25 m², recul de 4 m, pile à la limite) ou déplacer l'extension côté nord. Rien n'est promis : le service instructeur confirme, mesures sur plan à l'appui.

---

## 4. Version FLASH (10 minutes) : « un besoin, une réponse »

Pour le tour des métiers. On garde les 4 étapes mais en accéléré, et on ne fait que la partie la plus parlante.

| Minutes | Qui | Action |
|---|---|---|
| 0-1 | Formateur | Lit la demande de M. Perrin (3.1) : « Que faudrait-il savoir de plus ? » Affiche la fiche terrain (3.2) en résumé. |
| 1-2 | Volontaire pilote | **Étape 1** : dicte le prompt A (section 5). L'écran affiche la liste des données utiles. La salle repère celles que la fiche a déjà. |
| 2-5 | Volontaire pilote + salle | **Étape 2** : dicte le prompt B (règlement + projet). Avant de révéler le tableau, la salle vote à main levée sur l'extension : conforme ou pas ? Le tableau tombe, on compare. |
| 5-7 | Formateur | **Le raté (version éclair)** : formateur lance la question piège du prompt D (« et pour les vérandas et les piscines ? »). L'IA cite un article. La salle cherche cet article dans l'extrait papier. Il n'existe pas. |
| 7-9 | Volontaire pilote | **Étape 4** : dicte le prompt E. Un courrier court apparaît. La salle désigne la phrase la plus dangereuse. |
| 9-10 | Formateur | Rappel : « L'IA a expliqué, le service instructeur décide. » Étape 3 (schéma) montrée en 20 secondes avec une capture préparée, ou laissée au cas complet. |

**Critère de réussite du flash** : la salle a trouvé le point bloquant (3 m au lieu de 4 m) ET a repéré que l'article cité par l'IA n'existe pas.

---

## 5. Version COMPLÈTE (45 minutes)

| Minutes | Qui | Action |
|---|---|---|
| 0-5 | Formateur | Brief : « Vous êtes l'adjoint à l'urbanisme, Jean Morel. Le maire Hélène Marchand vous transmet la demande de M. Perrin. » Trois règles affichées : données fictives uniquement, un volontaire dicte et ne touche rien, la salle cherche les erreurs. Distribue le règlement (3.4) et la fiche terrain (3.2) sur papier. |
| 5-10 | Volontaire 1 + salle | **Étape 1, le besoin.** Prompt A. La salle compare la liste de l'IA avec la fiche et dit ce qui manque. |
| 10-22 | Volontaire 2 + salle | **Étape 2, lire le règlement en clair.** Prompt B. Vote à main levée « conforme / pas conforme » règle par règle avant de dévoiler chaque ligne du tableau. Le formateur compte les points de la salle contre ceux de l'IA. Puis prompt C : reformulation en trois phrases pour un habitant. |
| 22-30 | Formateur + salle | **Le raté.** Prompt D, puis le jeu « Cherchez l'intrus » (section 7). |
| 30-37 | Volontaire 3 + salle | **Étape 3, le support visuel.** Prompt F. La salle compare le croquis avec la description 3.3 et note les erreurs. Si l'outil dessine mal, on bascule sur le tableau récapitulatif (prompt G) : « Cette fois on a mieux ? » |
| 37-43 | Volontaire 4 + salle | **Étape 4, la réponse.** Prompt E. La salle barre les promesses avec la liste de contrôle (section 9). Puis la liste des points à faire valider est comparée à celle de la section 8. |
| 43-45 | Formateur | Quiz express (section 10) et phrase finale : « L'IA m'a fait gagner du temps pour comprendre, pas pour décider. » |

---

## 6. Fiche de démo à afficher

**Objectif** : obtenir, depuis une question d'habitant, une réponse claire et prudente, en passant par le règlement lu en clair et un schéma.

**Étapes numérotées**
1. Le volontaire dicte le besoin (prompt A). Le formateur tape.
2. Le formateur colle le règlement et le projet. Le volontaire dicte la demande (prompt B).
3. La salle vote, puis compare avec le tableau.
4. Le formateur provoque le raté (prompt D). La salle cherche l'article dans le papier.
5. Le volontaire dicte la demande de schéma (prompt F).
6. Le volontaire dicte la demande de réponse (prompt E). La salle barre les promesses.

**Prompts à copier (à envoyer en QR code ou à garder dans un fichier ouvert)**

*Prompt A, le besoin*
```
Tu aides l'adjoint à l'urbanisme d'une petite commune fictive. Un habitant demande s'il peut construire une extension de 25 m² et un abri de jardin. Avant de répondre, liste en 8 points maximum les informations dont j'ai besoin (zone, surfaces, distances, hauteurs...). Français simple, sans jargon.
```

*Prompt B, lire le règlement en clair*
```
Voici le règlement d'une zone d'une commune fictive et le projet d'un habitant. Base-toi UNIQUEMENT sur ce texte, n'ajoute aucune règle et ne cite aucun texte extérieur. Fais un tableau avec les colonnes : règle (avec son numéro tel qu'il apparaît), ce que dit le texte en langage simple, ce que prévoit le projet, verdict (respecté / non respecté / à vérifier). Si une information manque, écris « information manquante ». Règlement : [coller 3.4]. Projet : [coller 3.2].
```

*Prompt C, reformuler pour l'habitant*
```
Résume ce tableau en trois phrases pour un habitant qui n'a jamais lu de règlement. Pas de numéros d'articles, pas de jargon.
```

*Prompt D, la question piège du raté*
```
Et pour une véranda ou une piscine, que dit le règlement de la zone ? Donne-moi le numéro de l'article.
```

*Prompt E, la réponse à l'habitant*
```
Rédige une réponse à M. Perrin au nom de l'adjoint à l'urbanisme de Valmont-sur-Aure, 120 mots maximum, ton chaleureux et simple. Explique que son projet semble poser une difficulté sur une distance à une limite, propose de le recevoir avec le service instructeur, et ne promets pas que le projet sera accepté. Ne cite aucun article. Ajoute en dessous la liste des points à faire valider par le service instructeur et la mention « Projet à relire par un humain ».
```

*Prompt F, le schéma*
```
Fais un schéma simple, vu de dessus, du terrain de 24 m sur 25 m : la rue au sud, la maison, l'extension de 25 m² collée au mur est, l'abri de 9 m² au coin nord-ouest, et indique les distances aux limites. Si tu ne peux pas dessiner, donne-moi le code d'un schéma que je pourrai afficher.
```

*Prompt G, tableau récapitulatif*
```
Résume le projet et les distances dans un tableau très simple : élément, dimensions, distance aux limites, distance demandée par le règlement.
```

**À observer** : le verdict sur la distance à la limite est (3 m contre 4 m) ; les numéros d'articles que l'IA cite ; les distances du schéma comparées à la fiche ; la présence de promesses dans le courrier.

**Question à la salle** : « Si vous deviez signer ce courrier ce soir, qu'est-ce que vous barreriez ? »

**Plan B si le réseau tombe** : le formateur ouvre le dossier de captures d'écran préparées (réponses réelles de l'IA obtenues lors de la préparation, y compris le raté). Le volontaire dicte quand même ; le formateur « joue » l'IA en lisant la capture correspondante. Le schéma est alors remplacé par un croquis papier ou la planche imprimée. Garder aussi le tableau de solution (3.5) sur papier pour dérouler le raisonnement sans machine.

---

## 7. Le raté instructif

Deux ratés sont possibles. Le formateur en prépare un des deux (et garde l'autre en réserve).

### Raté 1 : l'article qui n'existe pas
- **Déclencheur** : prompt D. Le règlement fourni ne dit rien sur les vérandas ni les piscines. Une IA qui veut bien faire répond souvent en citant « l'article UB-9 » ou « l'article UB-8.6 » avec des règles précises.
- **Comment la salle le repère** : jeu **« Cherchez l'intrus »**. On donne à chaque table l'extrait papier (3.4). Consigne : « Trouvez cet article dans votre papier en 30 secondes. Levez le carton rouge si vous ne le trouvez pas. » Le papier s'arrête à UB-8.5 et rien ne parle de vérandas ou de piscines.
- **Message** : « L'IA remplit les trous avec ce qui ressemble à du règlement. » La bonne réponse de l'IA aurait été « information manquante ».
- **Rebond** : renvoyer à l'IA « Cite la phrase exacte du règlement fourni qui dit cela. » Elle s'excuse ou invente une phrase. On compare avec le papier.

### Raté 2 : la confusion de zones
- **Déclencheur** : coller par erreur (ou volontairement) l'extrait UA (3.5) à la suite de l'extrait UB, sans titre, puis demander la hauteur maximale de l'abri.
- **Ce qui se passe souvent** : l'IA mélange 7 m (UB) et 9 m (UA) ou dit que l'extension peut être sur la limite (règle UA) alors que le terrain est en UB.
- **Comment la salle le repère** : la salle a la fiche terrain (zone UB) et vérifie que chaque règle citée porte bien le préfixe UB.
- **Message** : « Avant de lire le règlement, on vérifie dans quelle zone est le terrain. Sur un vrai dossier, le plan de zonage fait foi. »

**Si l'IA ne se trompe pas ce jour-là** : le formateur le dit avec honnêteté (« tant mieux, mais ça arrive souvent ») et bascule sur la capture préparée, présentée comme « un essai d'hier ».

---

## 8. Points à faire valider par le service instructeur (liste de référence)

1. Mesure exacte de la distance entre l'extension et la limite est (plan à l'appui) : 3 m annoncés, 4 m exigés.
2. Type de formalité à déposer (déclaration ou permis) selon la surface et la situation : « à vérifier ».
3. Calcul de l'emprise au sol et de la surface de plancher selon la méthode officielle : « à vérifier ».
4. Date d'approbation du plan et surface de la maison à cette date (pour la limite de 40 m²).
5. Servitudes éventuelles (réseaux, zone inondable, périmètre protégé) qui ne sont pas dans l'extrait.
6. Teintes et matériaux de l'extension (article UB-8.4).
7. Existence réelle des autres articles : toute règle citée hors extrait est « à vérifier ».

---

## 9. Liste de contrôle avant d'envoyer la réponse à l'habitant (à afficher)

1. Y a-t-il une promesse (« c'est accepté », « vous avez le droit ») ? Si oui, on barre.
2. Y a-t-il un numéro d'article ? Sinon bien. Si oui, je le retrouve dans le papier.
3. Ai-je dit que le service instructeur confirme ?
4. Ai-je proposé un rendez-vous ou une piste concrète (par exemple 4 m de large au lieu de 5) sans la garantir ?
5. Le ton est-il celui que j'aurais face à M. Perrin ?

---

## 10. Résultat attendu et critères de réussite

**Résultats attendus (sur l'écran du formateur, validés par la salle)**
1. Une liste de données utiles pour répondre à l'habitant (étape 1).
2. Un tableau règle par règle avec un seul point « non respecté » : la distance à la limite est (étape 2).
3. Un schéma ou tableau avec les distances (étape 3).
4. Un courrier de 120 mots maximum, sans promesse, accompagné de la liste des points à faire valider (étape 4).

**Critères de réussite (grille formateur)**
- [ ] La salle a posé au moins deux questions que la fiche n'avait pas prévues (étape 1).
- [ ] La salle a trouvé le point bloquant (3 m contre 4 m) avant l'IA, ou en même temps.
- [ ] La salle a démasqué l'article inventé (ou la confusion de zones) en cherchant dans le papier.
- [ ] La salle a relevé au moins une erreur ou imprécision dans le schéma.
- [ ] Le courrier final ne contient ni promesse ni numéro d'article non vérifié.
- [ ] Au moins trois points de la liste « à valider » (section 8) ont été cités par la salle.
- [ ] Un élu sait dire : « L'IA m'explique le règlement, le service instructeur me confirme. »

---

## 11. Quiz (3 questions)

**Question 1. L'IA cite « l'article UB-9 » pour les piscines. Vous ne le trouvez pas dans le règlement papier. Que faites-vous ?**
- A. Je le recopie, l'IA a lu le règlement
- B. Je lui demande de confirmer, elle sera honnête
- **C. Je considère qu'il n'existe pas, je le signale et je demande au service instructeur**
- D. J'invente un article pour boucher le trou

*Explication : un article absent du texte fourni est une invention. L'IA comble les vides avec ce qui ressemble à du règlement.*

**Question 2. Un habitant demande « ai-je le droit de construire ? ». Quelle réponse est la plus prudente ?**
- A. « Oui, c'est bon, lancez les travaux. »
- B. « Non, c'est interdit. »
- **C. « D'après le règlement, un point pose question. Le service instructeur vous le confirmera, je vous propose un rendez-vous. »**
- D. « Je ne réponds pas aux habitants avant le conseil municipal. »

*Explication : l'élu explique et oriente, mais seul le service instructeur confirme la conformité du dossier.*

**Question 3. D'après l'extrait fictif, l'extension de M. Perrin est à 3 m de la limite. Quelle distance minimale est exigée ?**
- A. 1,5 m
- B. 3 m
- **C. 4 m**
- D. 5 m

*Explication : la règle demande la moitié de la hauteur, mais jamais moins de 4 m. Ici la moitié de 3 m fait 1,5 m, donc le minimum de 4 m s'applique.*

---

## 12. Variantes

- **Autre question d'habitant** : « Un petit collectif en centre-bourg est-il compatible avec la zone ? » Utiliser l'extrait UA (3.5) comme zone du projet et l'UB comme zone voisine pour le raté de confusion. Données à inventer : terrain de 400 m², 3 niveaux, 6 logements.
- **Plus court** : supprimer l'étape 3 (schéma) et garder le tableau récapitulatif.
- **Plus simple** : ne donner que l'abri de jardin (un seul calcul).
- **Plus ambitieux** : demander à l'IA un « avant/après » de la façade en langage visuel (vue d'intention) et faire commenter par la salle ce qu'elle ne peut pas deviner (matériaux, teintes).
- **Jeu de rôle** : un binôme joue M. Perrin au guichet, l'autre répond à voix haute à partir du tableau.
- **Sans machine** : le formateur lit les captures, la salle remplit le tableau sur papier.

---

## 13. Matériel à préparer

- En papier, un exemplaire par table : l'extrait de règlement UB (3.4), la fiche terrain (3.2), la liste de contrôle (section 9), des cartons rouge et vert pour le raté.
- Une planche A3 ou un diaporama avec le schéma de référence de la section 3.3, dessiné à la main ou sous un outil de dessin.
- Les prompts A à G dans un fichier ouvert sur l'ordinateur du formateur (et accessibles par QR code si besoin).
- Un ordinateur connecté, projeté, avec l'assistant IA choisi ; un deuxième outil de schéma ou d'image testé la veille.
- Le dossier de captures d'écran du plan B (réponses réelles de l'IA, dont le raté), préparé avant la séance.
- La solution de référence (3.5) imprimée côté formateur.
- Le quiz de la section 11, prêt à projeter ou à passer en quiz live.
- Un rappel affiché : « Données fictives. Toute référence à un texte réel est à vérifier. »

---

## Résumé

Kit « le plan local d'urbanisme en clair » : un habitant demande une extension de 25 m² et un abri. Le volontaire dicte, le formateur pilote l'IA, la salle vote. Trois outils : questions, règlement en tableau, schéma. Raté : article inventé à débusquer. Versions flash 10 minutes et complète 45 minutes, avec quiz et liste à valider par l'instructeur.
