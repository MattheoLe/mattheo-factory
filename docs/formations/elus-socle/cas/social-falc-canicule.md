# Cas pratique — Social : un courrier clair pour tous et un plan canicule

**Niveau 2 (délégation social et seniors) · Durée : 50 minutes · Univers : Valmont-sur-Aure (fictif)**

## Cible et compétence apprise

- **Cible** : élus locaux seniors, débutants en IA, en particulier ceux qui ont une délégation sociale, seniors ou solidarités. Travail en binôme, sur téléphone.
- **Compétence apprise** : savoir demander à une IA grand public de réécrire un texte administratif en français facile à lire et à comprendre (FALC), puis de le décliner en gros caractères et en SMS. Savoir aussi préparer une trame de plan canicule à faire valider par le CCAS.
- **Réflexe de sécurité** : décrire un cas de façon générique, sans nom, sans adresse, sans donnée de santé. Savoir repérer les arnaques visant les seniors.

## Scénario (brief lu aux élus)

1. Nous sommes à Valmont-sur-Aure, 3 400 habitants. La maire, Hélène Marchand, vous a confié la délégation solidarités et seniors.
2. Le CCAS a préparé un courrier pour inviter les habitants âgés à s'inscrire sur la liste de veille canicule. Il est correct, mais personne ne le comprend.
3. Votre mission : le rendre lisible par tous, en version FALC, en gros caractères et en SMS.
4. Ensuite, vous préparez la trame d'un plan canicule que le CCAS devra valider.
5. Règle d'or : on ne tape jamais le nom d'une personne ni sa santé dans l'IA. Et on apprendra à reconnaître les arnaques.

## Données fournies

### 1. Le courrier jargonneux (environ 200 mots, à projeter et à envoyer aux binômes)

> **Objet : Modalités de recensement préalable en vue de l'activation éventuelle du dispositif d'accompagnement des personnes vulnérables en période de forte chaleur**
>
> Madame, Monsieur,
>
> Conformément aux dispositions en vigueur (référence à vérifier), la Commune de Valmont-sur-Aure, par l'intermédiaire de son Centre communal d'action sociale (CCAS), procède à la constitution d'un registre nominatif des personnes dites « vulnérables » susceptibles de bénéficier, en cas de déclenchement du niveau d'alerte par les autorités préfectorales, d'un dispositif de veille et de contact proactif.
>
> À cette fin, il vous appartient, si vous remplissez les conditions d'éligibilité (âge, isolement, situation de handicap), de retourner le formulaire ci-joint, dûment complété et signé, accompagné des pièces justificatives requises, au plus tard à l'échéance indiquée en en-tête. Cette inscription revêt un caractère facultatif ; elle est subordonnée à votre consentement préalable et révocable à tout moment.
>
> Les informations collectées feront l'objet d'un traitement conforme à la réglementation relative à la protection des données personnelles. À défaut de réponse dans les délais impartis, votre inscription ne pourra être garantie.
>
> Pour toute difficulté, nous vous invitons à vous rapprocher de nos services durant les horaires d'ouverture.
>
> Veuillez agréer, Madame, Monsieur, l'expression de nos salutations distinguées.
>
> Hélène Marchand, Maire de Valmont-sur-Aure

Informations à glisser dans les prompts (fictives) : date limite de retour **[DATE À CHOISIR, ex. 15 juin]**, mairie ouverte **[HORAIRES À COMPLÉTER]**, téléphone du CCAS **[NUMÉRO FICTIF, ex. 00 00 00 00 00]**.

### 2. Trame de plan canicule à compléter (à projeter)

| Rubrique | À compléter avec l'IA, puis à valider avec le CCAS |
|---|---|
| Objectif du plan | ... |
| Quand l'active-t-on ? | Déclenchement par la préfecture ou la mairie : **seuils et procédure à vérifier** |
| Qui pilote ? | Maire, DGS, adjointe aux solidarités, CCAS : rôles à préciser |
| Qui prévenir ? (de façon générique) | Habitants inscrits volontairement sur la liste de veille, associations, aides à domicile : **à vérifier avec le CCAS** |
| Comment prévenir ? | Appel, SMS, courrier, porte-à-porte, affichage |
| Lieux frais ouverts au public | Salle communale, médiathèque, église... : **à confirmer** |
| Gestes de prévention à rappeler | Boire, rester au frais, prendre des nouvelles des voisins : **messages à valider par un professionnel de santé** |
| Qui fait quoi chaque jour ? | Tableau de permanence |
| Fin du plan et retour d'expérience | ... |

## Étapes en live (minute par minute)

| Minutes | Qui | Ce qui se passe |
|---|---|---|
| 0 à 3 | Formateur | Lecture du brief. Projection du courrier. Question à la salle : « Qui le comprend du premier coup ? » |
| 3 à 6 | Formateur | **Ligne rouge** : montrer un mauvais exemple (« Mme X, 84 ans, diabétique, vit seule au 12 rue...») et le transformer en cas générique (« une personne âgée isolée, avec un besoin de suivi »). Rappel : pas de nom, pas d'adresse, pas de santé. |
| 6 à 14 | Formateur en démo | Prompt 1 (version FALC) sur son écran. Lecture à voix haute, repérage des mots simplifiés. |
| 14 à 24 | Binômes | Les élus collent le courrier dans l'IA sur leur téléphone et lancent le prompt 1, puis le prompt 2 (gros caractères). |
| 24 à 28 | Binômes | Prompt 3 : version SMS. Comptage des caractères. |
| 28 à 32 | Formateur | Comparaison de 2 ou 3 versions. Question : « Un voisin de 85 ans comprendrait-il ? » |
| 32 à 40 | Binômes | Prompt 4 : trame du plan canicule. On complète les rubriques en cas générique. Les rubriques à vérifier restent marquées. |
| 40 à 46 | Formateur | **Moment arnaques** : prompt 5. Lecture de l'exemple de faux agent de la mairie et de la voix clonée. Création d'une fiche d'alerte. |
| 46 à 50 | Tous | Quiz de 4 questions, bilan. Chaque binôme dit une chose qu'il fera lundi matin. |

## IA à utiliser et prompts exacts à copier

**IA** : un assistant grand public gratuit (Claude, ChatGPT ou équivalent) sur téléphone, dans sa version gratuite. Vérifier avant la séance que les élus savent ouvrir l'application.

> Rappel avant tout prompt : **on colle uniquement le courrier fictif**. Jamais de nom d'habitant, d'adresse ni d'information de santé.

### Prompt 1 : version FALC

```
Tu es un rédacteur public. Je suis adjointe aux solidarités dans une commune de 3 400 habitants. Voici un courrier administratif trop compliqué, destiné à des habitants âgés. Réécris-le en français facile à lire et à comprendre (FALC) :
- phrases courtes, une idée par phrase
- mots simples, pas de jargon (explique « CCAS » en quelques mots)
- le plus important en premier : ce qu'il faut faire, avant quand, comment
- des listes à puces, un titre clair
- un ton chaleureux et respectueux, sans infantiliser
Date limite : [DATE]. Téléphone : [NUMÉRO]. Horaires de la mairie : [HORAIRES].
Si une information manque, écris « à compléter » au lieu de l'inventer.
Courrier : [COLLER LE COURRIER ICI]
```

### Prompt 2 : version gros caractères

```
Prends la version FALC ci-dessus. Prépare une version pour personnes malvoyantes :
- texte très aéré, 1 phrase par ligne, 5 à 8 lignes maximum par bloc
- les 3 informations clés (que faire, avant quand, qui appeler) tout en haut, en majuscules
- pas de tableau, pas de texte en couleur
- indique-moi la taille de police conseillée (en points) et une police lisible, que je devrai vérifier
```

### Prompt 3 : version SMS

```
Résume la version FALC en 2 SMS de 160 caractères maximum chacun, ton chaleureux, avec la date limite et le numéro à appeler. Signe « Mairie de Valmont-sur-Aure ». Ajoute une phrase : « La mairie ne vous demandera jamais d'argent ni de code par téléphone. »
```

### Prompt 4 : trame du plan canicule

```
Tu aides une adjointe aux solidarités d'une commune de 3 400 habitants. Complète cette trame de plan canicule, en restant GÉNÉRIQUE (aucun nom de personne, aucune donnée de santé). Pour chaque rubrique, propose 3 à 5 idées simples. Marque « À VÉRIFIER AVEC LE CCAS » tout seuil, délai, règle ou obligation légale. N'invente aucun chiffre, aucun texte de loi, aucun numéro. À la fin, donne-moi 5 questions à poser au CCAS. Trame : [COLLER LA TRAME ICI]
```

### Prompt 5 : arnaques visant les seniors

```
Écris une fiche d'une page pour les habitants âgés de Valmont-sur-Aure, en FALC, sur 3 arnaques courantes : 1) un faux agent de la mairie ou du CCAS qui se présente à la porte ou appelle, 2) un faux proche (voix clonée par IA) qui demande de l'argent en urgence, 3) un faux message officiel qui réclame un code. Pour chacune : comment la reconnaître, les 3 gestes à faire (raccrocher, ne rien donner, rappeler le vrai numéro), à qui en parler. N'invente aucun numéro officiel : écris « numéro à vérifier ».
```

### Cas générique, à montrer en démo (ligne rouge)

- **À NE PAS écrire** : « Mme Dupont, 84 ans, diabétique, seule au 12 rue... ».
- **À écrire** : « Une personne âgée isolée, avec besoin de suivi régulier. Comment organiser un appel de veille ? »

## Résultat attendu et critères de réussite

**Résultat attendu** : chaque binôme repart avec une version FALC, une version gros caractères, un SMS, une trame de plan canicule annotée et une fiche anti-arnaques.

**Critères de réussite** :
- Phrases de 15 mots ou moins en moyenne dans la version FALC.
- L'action à faire, la date limite et le contact sont dans les 3 premières lignes.
- Plus de jargon sans explication (« CCAS » expliqué).
- SMS de 160 caractères ou moins, avec la date et le numéro.
- Aucune donnée personnelle ni de santé n'a été saisie dans l'IA.
- Les rubriques sensibles du plan sont marquées « à vérifier ».
- Les élus savent citer 2 signes d'une arnaque.

## Pièges et points à vérifier

- **Données de santé et situations individuelles** : jamais dans un outil grand public. Décrire en cas générique.
- **L'IA invente** : numéros de téléphone, horaires, dates, textes de loi, seuils d'alerte. Tout est **à vérifier**.
- **FALC officiel** : une réécriture par IA n'est pas un document labellisé. Faire relire par des habitants ou une association concernée.
- **Simplifier n'est pas appauvrir** : vérifier que le caractère facultatif de l'inscription et le droit de se retirer restent clairs (formulation **à valider avec le CCAS et le service juridique**).
- **Gros caractères** : la taille exacte et la police sont à tester sur papier imprimé.
- **Plan canicule** : seuils de déclenchement, liste de veille et traitement des données dépendent de règles **à vérifier** auprès de la préfecture et du CCAS.
- **Arnaques** : ne jamais donner de faux numéro « officiel ». Rappeler que la mairie ne demande jamais d'argent ni de code par téléphone (formulation **à confirmer** par la mairie).
- **Le texte envoyé doit être relu par un humain** avant diffusion.

## Quiz (4 questions à choix multiples)

**1. Pour décrire une situation sensible dans l'IA, que faites-vous ?**
- A. J'écris le nom et l'adresse pour que la réponse soit précise
- **B. Je décris un cas générique, sans nom ni donnée de santé**
- C. J'écris seulement le prénom
- D. J'écris la santé mais sans le nom

*Explication : un outil grand public n'est pas fait pour les données personnelles ; un cas générique donne une aide utile sans risque.*

**2. Qu'est-ce qu'un texte en FALC ?**
- A. Un texte plus court, avec des mots techniques
- B. Un texte écrit en majuscules
- **C. Un texte avec des phrases courtes, des mots simples et l'essentiel en premier**
- D. Un texte traduit en anglais

*Explication : le FALC vise la clarté pour que chacun comprenne du premier coup.*

**3. L'IA vous propose un numéro d'urgence et un seuil d'alerte canicule. Que faites-vous ?**
- A. Je les imprime directement
- B. Je fais confiance, l'IA est récente
- **C. Je les vérifie auprès du CCAS ou de la préfecture avant de les utiliser**
- D. Je demande à l'IA si elle est sûre

*Explication : l'IA peut inventer des chiffres avec aplomb, seule une source officielle fait foi.*

**4. Un appel d'un « petit-fils » avec la voix de votre petit-fils réclame de l'argent en urgence. Premier réflexe ?**
- A. Je vire l'argent vite, c'est urgent
- B. Je donne mon code bancaire pour qu'il se débrouille
- **C. Je raccroche et je rappelle le proche au numéro que je connais déjà**
- D. Je réponds à tout pour vérifier que c'est lui

*Explication : une voix peut être copiée par IA, seul un rappel au vrai numéro permet de vérifier.*

## Variantes

- **Plus court (30 min)** : seulement prompts 1 et 3, sans le plan canicule ; arnaques en démo formateur uniquement.
- **Plus avancé** : ajouter une version en langue simple pour affichage en mairie, puis une version audio à lire en radio locale (relecture humaine).
- **Autre sujet** : appliquer la méthode FALC à un courrier sur le repas des aînés, le portage de repas ou le transport solidaire (informations fictives).
- **Sans téléphone** : le formateur pilote l'IA sur son écran, les binômes dictent les consignes.
- **Autre risque** : remplacer la canicule par un épisode de grand froid ou une coupure d'électricité.

## Matériel à préparer

- Le courrier jargonneux en version imprimée (1 par binôme) et en slide.
- La trame du plan canicule en version imprimée et en slide.
- Les prompts 1 à 5 sur une page à copier (lien court ou QR code), pour éviter de les taper à la main.
- Les informations fictives : date limite, horaires, téléphone du CCAS.
- Un exemple de cas à NE PAS écrire, et sa version générique, en slide.
- Un exemple de SMS d'arnaque fictif (faux agent de la mairie) pour la démo.
- Les 4 questions du quiz, prêtes à projeter ou à lancer en quiz live.
- Si possible : un exemplaire imprimé en gros caractères pour montrer le rendu.
- Un plan B si le réseau tombe : réponses de l'IA pré-enregistrées en captures d'écran.
