# Cas pratique : « Culture : 15 associations, 4 salles, un planning »

**Niveau 2 (délégation culture) · Durée : 60 minutes · Format : démo en direct, puis travail à deux sur téléphone, puis démo de vibe coding**

> Univers fictif commun : commune de Valmont-sur-Aure (3 400 habitants). Maire : Hélène Marchand. DGS : Karim Benali. Adjoint aux finances : Paul Rivière. Adjointe à la culture : Sophie Lenoir. Toutes les personnes, associations et salles de ce cas sont imaginaires.

---

## 1. Cible et compétence apprise

**Cible** : élus locaux seniors, débutants en IA, ayant une délégation « culture, vie associative, animation » (ou curieux de ce sujet).

**Compétence apprise** (une seule, à retenir) :
> Confier à l'IA un casse-tête d'organisation (beaucoup de contraintes, beaucoup de lignes), obtenir une première proposition en quelques secondes, puis **la vérifier et la corriger soi-même**. Et découvrir qu'on peut demander à l'IA de fabriquer un petit outil sur mesure, sans savoir programmer.

Ce que l'élu sait faire à la fin :
- écrire une demande claire avec les données et les règles ;
- repérer un conflit ou une erreur dans la réponse de l'IA ;
- relancer l'IA pour corriger, sans repartir de zéro ;
- comprendre ce qu'est un « outil fabriqué par conversation » et ce que cela change pour la commune.

---

## 2. Scénario (brief lu aux élus, 5 lignes)

> Nous sommes à Valmont-sur-Aure, en décembre. Sophie Lenoir, adjointe à la culture, doit préparer le planning des salles communales pour le trimestre de janvier à mars.
> Quinze associations ont envoyé leurs souhaits. La commune n'a que quatre salles, de tailles et d'équipements très différents.
> Certaines salles ne sont pas accessibles aux fauteuils, d'autres sont fermées certains jours, et plusieurs associations veulent le même créneau.
> La maire, Hélène Marchand, veut un planning juste, lisible, présenté en conseil dans dix jours. Le DGS, Karim Benali, rappelle qu'on ne peut pas mettre deux associations dans la même salle au même moment.
> Votre mission : aider Sophie à obtenir un premier planning avec l'IA, le vérifier, puis voir comment fabriquer un petit outil pour le modifier facilement.

---

## 3. Données fournies

### 3.1 Les créneaux

Chaque jour est découpé en trois créneaux :

| Code | Horaires |
|---|---|
| Matin | 9 h – 12 h |
| Après-midi | 14 h – 17 h |
| Soir | 18 h – 21 h (jusqu'à 23 h en salle des fêtes) |

Période : de janvier à mars 2027. On travaille sur une **semaine type** qui se répète, plus quelques **événements ponctuels** en mars.

### 3.2 Les 4 salles

| Salle | Capacité | Équipements | Accessible fauteuil (PMR) | Jours disponibles |
|---|---|---|---|---|
| **S1. Salle des Fêtes « Les Aulnes »** | 150 personnes | Scène, sono, vidéoprojecteur, office avec point d'eau | Oui | Mercredi, vendredi, samedi, dimanche |
| **S2. Salle polyvalente (Maison des associations)** | 50 personnes | Tables et chaises, vidéoprojecteur, piano droit | Oui | Lundi au vendredi |
| **S3. Salle du Parquet** | 40 personnes | Parquet, miroirs, sono, vestiaires | Oui (rampe d'accès) | Lundi, mardi, jeudi, samedi |
| **S4. Salle des Tilleuls (étage de la mairie annexe)** | 25 personnes | Tables, écran de télévision, évier | **Non** (escalier, pas d'ascenseur) | Lundi au vendredi |

### 3.3 Les 15 associations

| N° | Association | Activité | Effectif par séance | Créneaux souhaités | Contraintes |
|---|---|---|---|---|---|
| 1 | Les Voix d'Aure | Chorale | 35 | Jeudi soir | Besoin d'un piano |
| 2 | Aure Country | Danse country | 30 | Mardi soir **et** samedi après-midi | Parquet et sono |
| 3 | La Troupe du Lundi | Théâtre amateur adultes | 18 | Lundi soir | Veut la scène pour le spectacle du 20 mars et 2 répétitions générales sur place (samedis 6 et 13 mars, soir) |
| 4 | Souffle & Équilibre | Yoga | 20 | Mardi matin **et** jeudi matin | Salle calme, sol plat |
| 5 | Les Têtes Blanches | Club des aînés (belote, goûter) | 40 | Mardi après-midi **et** vendredi après-midi | Plusieurs adhérents à mobilité réduite : accès fauteuil obligatoire |
| 6 | Valmont-Ensemble | Parents d'élèves | 12 | Mercredi soir ou jeudi soir | Aucune particulière |
| 7 | Obturateur | Club photo | 14 | Mercredi soir | Vidéoprojecteur obligatoire (projection de photos) |
| 8 | Plume d'Aure | Atelier d'écriture | 10 | Mercredi après-midi | Salle calme |
| 9 | Gym Douce Valmont | Gymnastique douce seniors | 25 | Lundi matin **et** jeudi matin | Accès fauteuil, sol plat ou parquet, tapis |
| 10 | Les Petits Rideaux | Théâtre enfants (8-12 ans) | 16 | Mercredi après-midi | Scène souhaitée |
| 11 | Les Couleurs d'Aure | Peinture | 15 | Vendredi après-midi | Point d'eau obligatoire ; **un adhérent en fauteuil** |
| 12 | Harmonie de Valmont | Fanfare | 45 | Samedi matin | Répétitions bruyantes ; concert de printemps le dimanche 21 mars après-midi |
| 13 | Dés & Compagnie | Jeux de société | 20 | Vendredi soir | Tables |
| 14 | Mémoire d'Aure | Histoire locale, généalogie | 12 | Lundi après-midi | Écran pour montrer des documents |
| 15 | Danse en Aure | Danse moderne enfants et ados | 28 | Mercredi après-midi **et** samedi après-midi | Parquet et miroirs ; les enfants doivent finir avant 20 h |

### 3.4 Règles de priorité (décidées par la maire)

1. **Règle absolue** : une salle ne peut accueillir qu'une seule association par créneau.
2. **Règle absolue** : la salle doit être ouverte ce jour-là, assez grande pour l'effectif, et avoir l'équipement obligatoire.
3. **Règle absolue** : si l'accès fauteuil est obligatoire, la salle doit être accessible.
4. **Priorité 1** : les activités pour les seniors (santé, lien social) et pour les enfants et ados passent avant les loisirs d'adultes. Sont concernées : Gym Douce, Les Têtes Blanches, Les Petits Rideaux, Danse en Aure.
5. **Priorité 2** : à égalité, l'association qui occupait déjà le créneau au trimestre précédent le garde (continuité).
6. **Plafond** : pas plus de 2 créneaux par semaine et par association.
7. **Souplesse** : quand un souhait est impossible, on propose le créneau le plus proche, jamais rien sans explication.

---

## 4. Étapes en live (60 minutes)

| Durée | Étape | Qui |
|---|---|---|
| 5 min | A. Brief et présentation des tableaux | Formateur |
| 5 min | B. Démo : premier planning avec l'IA | Formateur |
| 15 min | C. Les élus essaient à deux sur téléphone | Binômes |
| 5 min | D. Vérification à la main et mise en commun | Tous |
| 20 min | E. Démo de vibe coding : l'outil de planning | Formateur |
| 10 min | F. Retour d'expérience, quiz, conclusion | Tous |

> Total : 60 minutes. Si le temps manque, raccourcir C à 10 minutes et sauter le prompt V6.

### Étape A (5 min) : brief

1. Lire le scénario (section 2) à voix haute.
2. Projeter le tableau des salles. Poser une question au public : « Quelle est la salle la plus difficile à gérer, à votre avis ? » (réponse attendue : la Salle des Tilleuls, qui n'est pas accessible, ou la salle des fêtes, fermée en semaine).
3. Distribuer la fiche papier avec les tableaux (voir « Matériel »).

### Étape B (5 min) : démo du premier planning

1. Ouvrir l'IA sur l'écran du formateur.
2. Coller le **prompt 1** (section 5).
3. Pendant que l'IA répond, commenter : « Je ne lui ai pas dit comment faire. Je lui ai donné les faits et les règles. »
4. **Ce qui doit apparaître** : un tableau avec les 15 associations, la salle et le créneau attribués, souvent suivi d'une courte explication des choix.
5. **Ce qui peut mal tourner** (à montrer volontiers, c'est pédagogique) : l'IA place « Les Couleurs d'Aure » à la Salle des Tilleuls parce qu'il y a un évier, en oubliant l'adhérent en fauteuil ; ou elle met la chorale dans une salle sans piano.
6. Si tout est parfait, ne pas s'en réjouir trop vite : lancer le **prompt 2** (vérification) pour montrer qu'on contrôle toujours.

### Étape C (15 min) : les élus à deux, sur téléphone

Consigne affichée au tableau :
1. Un élu lit, l'autre tape (ou dicte). Changer de rôle à mi-parcours.
2. Copier le prompt 1 depuis la fiche (ou le formateur l'envoie par QR code / lien).
3. Lire la réponse. **Chercher une erreur** avec la liste de la section 7.
4. Envoyer le prompt 3 (« corrige ») avec l'erreur trouvée.
5. Bonus pour les plus rapides : prompt 4 (version « note à la maire »).

Le formateur circule, ne corrige pas à leur place, pose des questions : « Cette salle a-t-elle un piano ? », « Qui a dit que le vendredi était ouvert ? ».

### Étape D (5 min) : vérification à la main et mise en commun

1. Demander à 2 ou 3 binômes : « Quelle erreur avez-vous trouvée ? »
2. Projeter la **solution de référence** (section 6) et la comparer. Précision : il peut exister plusieurs bons plannings. Une réponse différente n'est pas fausse si elle respecte les règles.
3. Faire cocher la liste de contrôle à voix haute : 15 associations placées, aucune salle en double, aucun fauteuil dans l'escalier.

### Étape E (20 min) : démo de vibe coding

**Message d'introduction à dire** : « Jusqu'ici, l'IA nous a donné un tableau. Maintenant, je lui demande de fabriquer un petit outil. Je ne sais pas programmer, je ne regarde pas le code, je parle, et je regarde ce qui s'affiche. Ça s'appelle le vibe coding : on décrit ce qu'on veut, on teste, on corrige. »

**Préparation** : ouvrir une IA qui sait afficher le résultat d'une page web directement dans la conversation (voir section 5 pour le choix et le plan B). Avoir le texte des prompts V1 à V6 prêts à coller.

| Prompt | Ce que tape le formateur | Ce qui doit apparaître | Comment corriger si ça ne va pas |
|---|---|---|---|
| **V1** | Création de l'outil (voir section 5) | Une page avec un tableau : jours en colonnes, créneaux en lignes, 4 salles, et les associations placées dans les cases | Si la page est vide ou cassée : dire « La page est vide, peux-tu corriger et me redonner la page complète ? » |
| **V2** | « Ajoute une couleur différente pour chaque salle et affiche le nom de l'association en gras. » | Les cases se colorent par salle ; la lecture devient plus facile | Si les couleurs sont trop pâles : « Utilise des couleurs plus contrastées, lisibles par des personnes qui voient mal. » |
| **V3** | « Ajoute un bouton "Vérifier les conflits" qui affiche en rouge toute case où deux associations sont dans la même salle au même moment, ou toute salle trop petite pour l'effectif. » | Un bouton ; au clic, un message « Aucun conflit » ou les cases fautives en rouge | S'il ne détecte rien alors qu'on a déplacé une association exprès : « Teste en mettant une association de 45 personnes dans la Salle des Tilleuls : la case doit passer en rouge. » |
| **V4** | « Je veux pouvoir déplacer une association : quand je clique sur une case, propose-moi une liste pour choisir une autre salle ou un autre créneau. » | Menu de choix au clic ; l'association change de place | Si le clic ne fait rien : « Quand je clique sur une case, rien ne se passe. Corrige. » |
| **V5** | « Affiche en orange un avertissement quand une association qui a besoin d'un accès fauteuil est dans une salle non accessible. » | Un avertissement visible sur la case de la peinture si on la met aux Tilleuls | Préciser quelles associations sont concernées (n° 5, 9, 11) |
| **V6** (si temps) | « Ajoute un bouton "Imprimer" qui présente le planning sur une page A4 en paysage, avec un titre "Planning des salles, janvier à mars". » | Une version propre à imprimer pour le conseil | Si la mise en page déborde : « Réduis la taille du texte pour tout faire tenir sur une page. » |

**Moment fort à ménager** : après V4, demander à un élu volontaire de dire à voix haute un changement (« Mets la chorale le mercredi soir ») et le formateur le tape tel quel. L'outil change en direct. Dire : « Elle n'a jamais appris ce tableau : elle l'a construit en 30 secondes, et on l'a modifié en parlant. »

**Ce qu'il faut conclure** (à dire clairement) :
- c'est un **prototype** : il ne sauvegarde pas, il n'est pas relié à un vrai agenda, il n'est pas fait pour être publié tel quel ;
- c'est idéal pour **tester une idée** ou **montrer à un collègue** ce qu'on imagine ;
- pour un vrai outil communal durable, on fait appel aux services informatiques ou à un prestataire, avec la sécurité et la protection des données.

### Étape F (10 min) : retour et quiz

1. Question ouverte : « Quel autre casse-tête de la commune pourrait se traiter ainsi ? » (planning des agents d'accueil, tournées de distribution, réservation du minibus…).
2. Lancer le quiz en direct (section 9).

---

## 5. IA à utiliser et prompts exacts à copier

### 5.1 Quelle IA

- **Pour le planning (étapes B et C)** : n'importe quel assistant IA généraliste (Claude, ChatGPT, Mistral Le Chat…), sur téléphone ou ordinateur. Prendre celui que les élus ont déjà installé pour la formation.
- **Pour le vibe coding (étape E)** : sur l'ordinateur du formateur, un assistant capable d'afficher une page web fabriquée directement dans la conversation (par exemple la fonction « artefacts » de Claude ou le mode « canvas » de ChatGPT). Vérifier avant la séance que la fonction est disponible avec le compte utilisé.
- **Plan B** : si l'affichage direct ne marche pas, demander à l'IA un fichier unique « planning.html » à enregistrer sur le bureau, puis ouvrir ce fichier dans le navigateur. Garder une capture d'écran et un fichier `planning.html` déjà fabriqué la veille, au cas où.

> Règle de confidentialité à rappeler : les données de ce cas sont fictives. Avec de vraies associations, on évite de coller des noms de personnes, téléphones ou adresses dans un outil grand public.

### 5.2 Prompt 1 : premier planning (à copier tel quel)

```
Tu es l'assistant de l'adjointe à la culture d'une petite commune. Je dois répartir 15 associations dans 4 salles pour une semaine type (janvier à mars). Il y a 3 créneaux par jour : Matin (9h-12h), Après-midi (14h-17h), Soir (18h-21h).

SALLES
S1 Salle des Fêtes : 150 places, scène, sono, vidéoprojecteur, point d'eau, accessible fauteuil. Ouverte : mercredi, vendredi, samedi, dimanche.
S2 Salle polyvalente : 50 places, tables, vidéoprojecteur, piano, accessible fauteuil. Ouverte : lundi au vendredi.
S3 Salle du Parquet : 40 places, parquet, miroirs, sono, accessible fauteuil. Ouverte : lundi, mardi, jeudi, samedi.
S4 Salle des Tilleuls : 25 places, tables, écran télé, évier, NON accessible fauteuil. Ouverte : lundi au vendredi.

ASSOCIATIONS (effectif, souhaits, contraintes)
1 Les Voix d'Aure, chorale, 35 : jeudi soir, besoin d'un piano.
2 Aure Country, danse, 30 : mardi soir et samedi après-midi, parquet et sono.
3 La Troupe du Lundi, théâtre adultes, 18 : lundi soir. Veut la scène pour son spectacle du samedi 20 mars soir et deux répétitions générales les samedis 6 et 13 mars soir.
4 Souffle & Équilibre, yoga, 20 : mardi matin et jeudi matin, salle calme.
5 Les Têtes Blanches, club des aînés, 40 : mardi après-midi et vendredi après-midi, accès fauteuil obligatoire.
6 Valmont-Ensemble, parents d'élèves, 12 : mercredi soir ou jeudi soir.
7 Obturateur, club photo, 14 : mercredi soir, vidéoprojecteur obligatoire.
8 Plume d'Aure, écriture, 10 : mercredi après-midi, salle calme.
9 Gym Douce Valmont, seniors, 25 : lundi matin et jeudi matin, accès fauteuil obligatoire.
10 Les Petits Rideaux, théâtre enfants, 16 : mercredi après-midi, scène souhaitée.
11 Les Couleurs d'Aure, peinture, 15 : vendredi après-midi, point d'eau obligatoire, un adhérent en fauteuil donc accès fauteuil obligatoire.
12 Harmonie de Valmont, fanfare, 45 : samedi matin, répétitions bruyantes. Concert le dimanche 21 mars après-midi.
13 Dés & Compagnie, jeux de société, 20 : vendredi soir.
14 Mémoire d'Aure, histoire locale, 12 : lundi après-midi, écran nécessaire.
15 Danse en Aure, danse enfants et ados, 28 : mercredi après-midi et samedi après-midi, parquet et miroirs, doit finir avant 20h.

RÈGLES
- Une seule association par salle et par créneau.
- La salle doit être ouverte ce jour-là, assez grande, avec l'équipement obligatoire et l'accès fauteuil si obligatoire.
- Priorité aux activités seniors et enfants/ados (nos 5, 9, 10, 15), puis à celle qui occupait déjà le créneau.
- Maximum 2 créneaux par semaine et par association.
- Si un souhait est impossible, propose le créneau le plus proche et explique pourquoi.

TRAVAIL DEMANDÉ
Donne-moi un tableau avec les colonnes : association, jour, créneau, salle. Puis liste en 5 lignes maximum les souhaits que tu n'as pas pu satisfaire et pourquoi. Utilise un français simple.
```

### 5.3 Prompt 2 : vérification par l'IA elle-même

```
Relis le planning que tu viens de proposer et vérifie-le point par point. Pour chaque association, dis-moi : la salle est-elle ouverte ce jour-là ? Est-elle assez grande ? A-t-elle l'équipement obligatoire ? L'accès fauteuil est-il respecté si nécessaire ? Puis dis-moi s'il existe deux associations dans la même salle au même créneau. Réponds par une liste courte, et signale clairement toute erreur.
```

### 5.4 Prompt 3 : correction (à adapter selon l'erreur trouvée)

```
Il y a une erreur dans ton planning : [DÉCRIRE L'ERREUR EN UNE PHRASE, par exemple : Les Couleurs d'Aure est à la Salle des Tilleuls, qui n'est pas accessible aux fauteuils]. Corrige uniquement ce point, sans déplacer les autres associations si possible, puis redonne-moi le tableau complet à jour.
```

### 5.5 Prompt 4 (bonus) : note pour la maire

```
Rédige en 8 lignes maximum une note pour la maire, Hélène Marchand, qui présente ce planning au conseil municipal. Explique les 3 choix les plus délicats et pourquoi ils sont justes. Ton simple, factuel et neutre, sans jargon.
```

### 5.6 Prompt V1 : création de l'outil (démo de vibe coding)

```
Fabrique-moi un petit outil de planning en une seule page web, que je puisse voir tout de suite.

Il doit afficher un tableau : les jours de la semaine (lundi à dimanche) en colonnes, et trois créneaux (matin 9h-12h, après-midi 14h-17h, soir 18h-21h) en lignes. Dans chaque case, on voit quelle association occupe quelle salle (4 salles : Salle des Fêtes, Salle polyvalente, Salle du Parquet, Salle des Tilleuls).

Remplis le tableau avec ce planning de départ (association, salle, jour, créneau) :
Les Voix d'Aure, Salle polyvalente, jeudi, soir
Aure Country, Salle du Parquet, mardi, soir
Aure Country, Salle du Parquet, samedi, soir
La Troupe du Lundi, Salle polyvalente, lundi, soir
Souffle & Équilibre, Salle du Parquet, mardi, matin
Souffle & Équilibre, Salle polyvalente, vendredi, matin
Les Têtes Blanches, Salle polyvalente, mardi, après-midi
Les Têtes Blanches, Salle polyvalente, vendredi, après-midi
Valmont-Ensemble, Salle des Tilleuls, jeudi, soir
Obturateur, Salle polyvalente, mercredi, soir
Plume d'Aure, Salle des Tilleuls, mercredi, après-midi
Gym Douce Valmont, Salle du Parquet, lundi, matin
Gym Douce Valmont, Salle du Parquet, jeudi, matin
Les Petits Rideaux, Salle des Fêtes, mercredi, après-midi
Les Couleurs d'Aure, Salle des Fêtes, vendredi, après-midi
Harmonie de Valmont, Salle des Fêtes, samedi, matin
Dés & Compagnie, Salle des Tilleuls, vendredi, soir
Mémoire d'Aure, Salle des Tilleuls, lundi, après-midi
Danse en Aure, Salle du Parquet, samedi, après-midi
Danse en Aure, Salle du Parquet, jeudi, soir

Écris tout en français, avec de gros caractères lisibles, un titre "Planning des salles de Valmont-sur-Aure" et un style sobre. Pas besoin de compte ni de base de données : tout doit fonctionner dans la page.
```

Les prompts V2 à V6 sont ceux du tableau de l'étape E (à copier tels quels).

---

## 6. Résultat attendu et critères de réussite

### 6.1 Solution de référence (semaine type)

Il existe plusieurs plannings valables. Celui-ci respecte toutes les règles et sert de repère au formateur.

| Salle | Jour | Créneau | Association |
|---|---|---|---|
| S1 Salle des Fêtes | Mercredi | Après-midi | 10 Les Petits Rideaux |
| S1 Salle des Fêtes | Vendredi | Après-midi | 11 Les Couleurs d'Aure |
| S1 Salle des Fêtes | Samedi | Matin | 12 Harmonie de Valmont |
| S1 Salle des Fêtes | Samedi (6, 13, 20 mars) | Soir | 3 La Troupe du Lundi (répétitions générales et spectacle) |
| S1 Salle des Fêtes | Dimanche 21 mars | Après-midi | 12 Harmonie de Valmont (concert) |
| S2 Salle polyvalente | Lundi | Soir | 3 La Troupe du Lundi (répétitions, sans scène) |
| S2 Salle polyvalente | Mardi | Après-midi | 5 Les Têtes Blanches |
| S2 Salle polyvalente | Mercredi | Soir | 7 Obturateur |
| S2 Salle polyvalente | Jeudi | Soir | 1 Les Voix d'Aure |
| S2 Salle polyvalente | Vendredi | Matin | 4 Souffle & Équilibre (2e séance) |
| S2 Salle polyvalente | Vendredi | Après-midi | 5 Les Têtes Blanches |
| S3 Salle du Parquet | Lundi | Matin | 9 Gym Douce Valmont |
| S3 Salle du Parquet | Mardi | Matin | 4 Souffle & Équilibre |
| S3 Salle du Parquet | Mardi | Soir | 2 Aure Country |
| S3 Salle du Parquet | Jeudi | Matin | 9 Gym Douce Valmont |
| S3 Salle du Parquet | Jeudi | Soir | 15 Danse en Aure (18 h – 19 h 30) |
| S3 Salle du Parquet | Samedi | Après-midi | 15 Danse en Aure |
| S3 Salle du Parquet | Samedi | Soir | 2 Aure Country (remplace le samedi après-midi) |
| S4 Salle des Tilleuls | Lundi | Après-midi | 14 Mémoire d'Aure |
| S4 Salle des Tilleuls | Mercredi | Après-midi | 8 Plume d'Aure |
| S4 Salle des Tilleuls | Jeudi | Soir | 6 Valmont-Ensemble |
| S4 Salle des Tilleuls | Vendredi | Soir | 13 Dés & Compagnie |

> Le samedi soir en Salle des Fêtes est utilisé par la troupe seulement en mars. En dehors de ces dates, le créneau reste libre.

### 6.2 Les arbitrages à repérer (le cœur du cas)

| Situation | Bonne solution | Pourquoi |
|---|---|---|
| La Troupe du Lundi veut la scène le lundi soir, mais la salle des fêtes est fermée le lundi | Répétitions en Salle polyvalente le lundi ; salle des fêtes uniquement les samedis de mars | La salle n'est pas ouverte ; on garde la scène pour les dates qui comptent |
| Danse en Aure veut le mercredi après-midi dans une salle à parquet, mais la Salle du Parquet est fermée le mercredi | Samedi après-midi et jeudi soir (à 18 h) | Seule salle équipée ; on propose les créneaux les plus proches |
| Aure Country et Danse en Aure veulent le samedi après-midi dans la même salle | Danse en Aure (enfants) l'obtient ; Aure Country passe au samedi soir | Priorité 1 aux enfants et ados |
| Gym Douce et Souffle & Équilibre veulent toutes deux le jeudi matin dans la Salle du Parquet | Gym Douce garde le jeudi matin ; le yoga prend le mardi matin et le vendredi matin en Salle polyvalente | Priorité 1 aux seniors |
| Les Couleurs d'Aure : point d'eau mais aussi adhérent en fauteuil | Salle des Fêtes (évier et accessible) | La Salle des Tilleuls a un évier mais n'est pas accessible |
| La chorale a besoin d'un piano | Salle polyvalente, la seule à en avoir un | Équipement obligatoire |

### 6.3 Critères de réussite (liste de contrôle)

Pour le planning :
- [ ] Les 15 associations ont au moins un créneau.
- [ ] Aucune salle n'accueille deux associations au même créneau.
- [ ] Aucune association n'est dans une salle fermée ce jour-là.
- [ ] Aucune association n'est dans une salle trop petite.
- [ ] Les n° 5, 9 et 11 ne sont **jamais** à la Salle des Tilleuls.
- [ ] La chorale est dans la salle qui a un piano.
- [ ] Les souhaits impossibles sont signalés avec une explication, et non supprimés en silence.

Pour l'élu :
- [ ] Il a trouvé ou cherché au moins une erreur dans la réponse de l'IA.
- [ ] Il a formulé une correction en une phrase claire.
- [ ] Il peut expliquer en deux phrases ce qu'est le vibe coding et ses limites.

---

## 7. Pièges et points à vérifier

**Principe à répéter** : l'IA ne connaît pas la réalité du terrain. Elle ne sait que ce qu'on lui écrit. Elle ne sait pas que l'escalier de la Salle des Tilleuls est raide, que le voisin se plaint de la fanfare, qu'un adhérent vient de se casser la jambe. **L'adjointe reste responsable du planning.**

Erreurs fréquentes à chercher, à la main, avec un crayon :

1. **Le conflit invisible** : deux associations dans la même salle au même créneau. L'IA le fait surtout quand la liste est longue. Vérifier salle par salle.
2. **La salle fermée** : un placement le lundi en Salle des Fêtes, ou le mercredi en Salle du Parquet.
3. **L'accessibilité oubliée** : la peinture ou la gym douce aux Tilleuls. L'IA a vu « évier » et a oublié « fauteuil ».
4. **La capacité** : la fanfare (45) ou la chorale (35) dans une salle trop petite, ou les aînés (40) à la Salle des Tilleuls (25).
5. **L'équipement** : chorale sans piano, club photo sans vidéoprojecteur.
6. **Le plafond de 2 créneaux** : certaines IA donnent un 3e créneau « pour faire plaisir ».
7. **L'horaire des enfants** : un créneau « soir » qui va jusqu'à 21 h alors que les enfants doivent finir avant 20 h.
8. **Les dates précises** : les événements de mars (6, 13, 20, 21) sont souvent oubliés ou mélangés avec la semaine type.
9. **L'assurance du ton** : l'IA présente son planning avec aplomb, même s'il est faux. Un ton sûr n'est pas une preuve.
10. **Le tableau d'outil** (vibe coding) : un outil qui s'affiche joliment n'est pas forcément juste. Toujours le tester avec un cas exprès faux (« mets 45 personnes aux Tilleuls »).

Points de prudence sur le vibe coding :
- le code est généré sans relecture : on ne met rien en ligne ni sur le site de la commune sans l'avis du service informatique ;
- ne jamais mettre de données personnelles réelles (adresses, téléphones) dans un prototype ;
- si l'outil se « casse » après une modification, redemander : « Reviens à la version précédente qui fonctionnait ».

---

## 8. Variantes

### Variante plus simple (groupe très débutant, ou temps réduit à 40 minutes)

- Réduire à **8 associations** (n° 1, 2, 5, 7, 9, 10, 11, 12) et à **3 salles** (sans la Salle des Tilleuls).
- Donner le planning en blocs courts, une association par ligne.
- Supprimer l'étape de bonus (prompt 4) et le prompt V6.
- Le formateur tape tous les prompts de vibe coding ; les élus regardent et proposent une modification à voix haute.

### Variante plus avancée (groupe à l'aise, ou séance de 90 minutes)

- Ajouter des **contraintes cachées** : la chorale ne doit pas être le même soir que la fanfare (chanteurs communs) ; la salle des fêtes est réservée un week-end sur deux pour des mariages ; la Salle du Parquet ferme pendant les vacances scolaires de février.
- Demander à l'IA **deux plannings** (un qui favorise les enfants, un qui favorise l'équité entre associations) et de comparer leurs avantages et inconvénients, comme argumentaire pour le conseil.
- Dans l'outil : ajouter un compteur « créneaux utilisés par association » et un indicateur de taux d'occupation des salles ; ajouter la vue « calendrier mensuel » avec les événements ponctuels de mars.
- Demander à l'IA de rédiger le **courrier type** aux associations dont le souhait n'est pas satisfait (ton aimable, avec la solution proposée).
- Faire repérer par les élus ce que l'outil **ne fait pas** (mémoire d'une session à l'autre, droits d'accès, protection des données) pour introduire un échange sur la différence entre prototype et outil de production.

---

## 9. Quiz (4 questions)

**Question 1. L'IA vous propose un planning très bien présenté. Que faites-vous avant de le transmettre à la maire ?**
- A. Je l'envoie tel quel, l'IA ne se trompe pas sur les tableaux.
- **B. Je le vérifie à la main (conflits, salles ouvertes, accès fauteuil), puis je corrige.**
- C. Je demande à l'IA si elle est sûre d'elle et je m'arrête à sa réponse.
- D. Je supprime les associations qui posent problème.

*Explication : l'IA est rapide mais ne connaît pas le terrain, la vérification reste la responsabilité de l'élu.*

**Question 2. Pourquoi mettre « Les Couleurs d'Aure » à la Salle des Tilleuls est-il une erreur ?**
- A. La salle est trop grande pour 15 personnes.
- B. Il n'y a pas d'évier.
- **C. La salle n'est pas accessible aux fauteuils et un adhérent en a besoin.**
- D. La salle est fermée le vendredi.

*Explication : l'évier convenait, mais l'accès fauteuil est une règle absolue que l'IA oublie facilement.*

**Question 3. Vous constatez une erreur dans la réponse de l'IA. Quelle est la meilleure réaction ?**
- A. Tout effacer et recommencer depuis le début.
- B. Corriger seul à la main sans rien dire à l'IA.
- **C. Lui décrire l'erreur en une phrase et lui demander de corriger uniquement ce point.**
- D. Changer d'IA jusqu'à obtenir une réponse parfaite.

*Explication : une demande précise de correction dans la même conversation évite de perdre le travail déjà bon.*

**Question 4. Qu'est-ce que le « vibe coding » démontré en séance ?**
- A. Apprendre un langage de programmation en 20 minutes.
- **B. Décrire en français l'outil souhaité à l'IA, tester le résultat, puis le modifier par la conversation.**
- C. Acheter un logiciel de planning déjà tout fait.
- D. Faire écrire à l'IA un programme qu'on publie directement sur le site de la commune.

*Explication : on parle à l'IA pour fabriquer un prototype, mais pour un outil officiel, on passe par le service informatique et on contrôle la sécurité des données.*

> Bonnes réponses : 1-B, 2-C, 3-C, 4-B.

---

## 10. Matériel à préparer

**Avant la séance (formateur)**
- [ ] Un compte IA fonctionnel sur l'ordinateur du formateur, avec l'affichage de pages web testé la veille.
- [ ] Un fichier `planning.html` déjà fabriqué avec le prompt V1 (plan B) et des captures d'écran de chaque étape V1 à V6.
- [ ] Les prompts 1 à 4 et V1 à V6 dans un fichier texte, prêts à coller (ou sur un lien court / QR code pour les téléphones des élus).
- [ ] Le tableau des salles et la solution de référence en diapositives (section 6.1), à ne révéler qu'à l'étape D.
- [ ] Une connexion internet de secours (partage de connexion du téléphone).
- [ ] Le quiz saisi dans l'outil de quiz en direct (4 questions, section 9).

**Pour chaque binôme**
- [ ] Une fiche papier A4 recto-verso : scénario, tableau des salles, tableau des 15 associations, règles de priorité, liste de contrôle (section 6.3).
- [ ] Un crayon et un surligneur pour cocher les conflits.
- [ ] Un téléphone avec l'application IA déjà installée et connectée (à vérifier au début de la séance).
- [ ] Le QR code vers le prompt 1 (pour éviter de retaper).

**Dans la salle**
- [ ] Vidéoprojecteur ou grand écran, avec le son si possible.
- [ ] Paperboard ou tableau pour noter les erreurs trouvées par les binômes.
- [ ] Une horloge visible pour tenir les 60 minutes.
