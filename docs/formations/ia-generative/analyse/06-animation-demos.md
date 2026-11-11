# Analyse 06 — Animation de la salle et démos live

**Formation** : « Comprendre l'IA générative sans jargon » (`ia-generative`)
**Date** : novembre 2026 · **Statut** : proposition, à valider par le porteur de projet
**Périmètre** : expérience en salle (rythme, démos, place du public), menu de démos à la carte, composants à prévoir dans le support, préparation technique, garde-fous éthiques et légaux.
**Sources lues** : `content/formations/ia-generative/modules/01` à `16`, `docs/PRD.md` (v0.4), `docs/formations/ia-generative/storyboard.md`, composants existants (`components/pedagogy`, `components/presenter`).

> ⚠️ **Prix, quotas et délais** : ils viennent de recherches web faites le 11 novembre 2026, souvent sur des blogs tiers qui se contredisent. Les tarifs ElevenLabs viennent de la page officielle. **Tout est à revérifier la veille de chaque session** : ce marché change tous les mois (exemple : Sora a fermé cette année, voir 1.4).

---

## Sommaire

1. Critique de l'expérience actuelle
2. Le menu de démos à la carte (15 démos)
3. Mécanique d'interaction et composants à prévoir
4. Checklist de préparation technique
5. Garde-fous éthiques et légaux (voix, visage)
6. Incohérences relevées et décisions à prendre
7. Sources

---

## 1. Critique de l'expérience actuelle

### 1.1 Ce qui fonctionne déjà très bien

- **L'arc narratif** est solide : représentations (nuage de mots, baromètre), compréhension, balance bénéfices et risques, posture, miroir. L'effet miroir (01 → 12) est un vrai point de bouclage.
- **Les moments de jeu** sont bien répartis dans la première moitié : nuage de mots (01), « quel mot vient ensuite ? » (03), carte 3D des embeddings (03, le vrai « waouh » conceptuel), « Humain ou IA ? » (06), arnaques à repérer (07).
- **Les notes de l'orateur** sont précises : durées, relances, messages, sources à valider. C'est rare et précieux.
- **L'atelier deepfake (08)** est la bonne intuition pédagogique : on comprend une arnaque en la fabriquant. Le cadre (volontaire, rien ne sort, suppression devant tous) est déjà posé.

### 1.2 Le rythme, minute par minute (format 2h)

Somme des durées des modules hors atelier 08 : **8 + 8 + 14 + 12 + 8 + 15 + 12 + 10 + 6 + 3 + 4 + 2 + 8 + 2 + 2 = 114 min**. Le format 2h est **déjà plein**. Conséquence directe : **un menu de démos ne peut pas s'ajouter, il doit remplacer** les trois démos du module 04 (9 min) et une partie des cartes « points forts », ou ne vivre que dans la demi-journée.

| Phase | Minutes (2h) | Énergie de la salle | Remarque |
|---|---|---|---|
| 01 Accroche | 0–8 | Haute | Bon démarrage participatif |
| 02 C'est quoi | 8–16 | Moyenne | Écoute, une question à la salle |
| 03 Comment ça marche | 16–30 | Haute | Pic conceptuel (3D) |
| 04 Ce qu'elle fait bien | 30–42 | **Variable** | 3 démos d'affilée, toutes jouées par le formateur : la salle regarde un écran d'ordinateur |
| 05 Ce qu'elle rend possible | 42–50 | Moyenne | Chiffres et cartes, peu d'action |
| 06 Où elle se trompe | 50–65 | Haute | « Humain ou IA ? » |
| 07 Prévention | 65–77 | Moyenne à haute | Arnaques, bon ancrage |
| 09 Emploi | 77–87 | Moyenne | Débat |
| 10 → 16 | 87–114 | **Basse** | Six modules courts d'affilée, majoritairement descendants, au moment où l'attention baisse |

**Temps morts identifiés :**

1. **Entre 42 et 50 min (module 05)** : succession de chiffres juste après le module des démos. C'est le creux naturel après un pic. Une démo courte et spectaculaire (mode vocal, analyse d'une photo) y aurait sa place pour relancer.
2. **Les 25 dernières minutes** : récap, miroir, défi, quiz, avis, ouverture. Le quiz final relance, mais il arrive après 15 min plutôt passives. Proposition : déplacer **une démo choisie par la salle** juste avant le récap (« le dernier mot à la salle »), ce qui donne aussi un motif concret au défi de la semaine.
3. **Pendant les générations** (vidéo, musique, image) : aujourd'hui rien n'est prévu pendant l'attente. 60 s de silence devant une barre de progression, c'est long dans une salle. Voir 3.4 (« salle d'attente »).

### 1.3 La place du public : surtout spectateur

Dans les démos du module 04, la salle **choisit un sujet ou un style** (démo image) mais ne **fait** rien. Le formateur tape, la salle regarde. C'est le schéma « démonstration produit », efficace pour impressionner, faible pour faire comprendre et pour ancrer.

Trois niveaux d'implication, du plus faible au plus fort :

| Niveau | Exemple actuel | Exemple possible |
|---|---|---|
| **Spectateur** | Démo texte, démo vidéo | — |
| **Prescripteur** (la salle décide) | Démo image (sujet, style, ambiance) | Vote du menu de démos, choix du sujet de la vidéo, des mots de la chanson |
| **Acteur** (la salle fait ou est la matière) | Atelier deepfake (un volontaire) | Un participant tient le micro du mode vocal, un participant photographie sa pièce, un binôme juge « vrai ou faux » en face à face, la salle corrige l'IA en direct |

**Recommandation** : viser au moins **une démo « acteur » par heure** et faire de **chaque démo une démo « prescripteur »** (rien n'est joué sans un choix de la salle). La règle d'or de l'animation : *la salle choisit, le formateur exécute, la salle juge.* Le troisième temps (juger) est celui qui fait le lien avec le fil pédagogique (« où elle se trompe »).

### 1.4 Les démos actuelles : risques

| Démo | Risque principal | Gravité | Commentaire |
|---|---|---|---|
| Démo 1 · texte (04) | Faible : réseau, quota | Faible | Le plan B oral est correct, mais une capture vidéo serait meilleure |
| Démo 2 · image (04) | Délai (10–40 s), refus de contenu, quota gratuit (Gemini gratuit : 2 images/jour en Nano Banana Pro d'après plusieurs sources) | Moyenne | Ne jamais compter sur un compte gratuit en salle |
| Démo 3 · vidéo (04) | **Délai et coût**. 3 min annoncées, mais une génération prend souvent de 1 à 6 min, avec un taux de réussite au premier essai parfois faible (70 % pour Kling, nettement moins pour d'autres selon un comparatif). **Sora est cité alors que l'app Sora a fermé en avril 2026 et l'API en septembre 2026** | **Haute** | Retirer Sora des notes. Toujours prévoir la vidéo préparée **et** lancer la génération en début de séquence |
| Atelier deepfake (08) | Compte, quota de clonage, qualité audio de la salle, volontaire qui se désiste, **contradiction « rien ne sort de la salle »** alors que la voix est envoyée sur les serveurs du fournisseur | **Haute** | Voir section 5 |

**Dépendance réseau** : toutes les démos dépendent d'Internet. Le Wi-Fi d'un lieu de formation est le premier point de rupture (portail captif, ports bloqués, débit montant faible pour l'upload audio). Prévoir **un partage de connexion 4G/5G systématique**, testé sur place.

**Le « démo effect »** : une démo qui rate n'est pas un échec pédagogique si elle est assumée. Mieux : une IA qui se trompe en direct illustre parfaitement le module 06. Préparer une phrase de sortie : *« Parfait, vous venez de voir en vrai ce dont on parlera tout à l'heure : elle peut se tromper sans douter. »* Mais un écran qui tourne dans le vide sans résultat, lui, fait perdre la salle : d'où le **plan B en 1 touche** (section 3).

### 1.5 Moments forts : à protéger

- **La 3D des embeddings** (03) : moment unique, rien à changer.
- **« Humain ou IA ? »** (06) : le passage aux images et aux sons (prévu « à terme ») le rendrait encore plus fort. Le menu de démos peut l'alimenter : les productions des démos deviennent les extraits du jeu (« celle-ci, c'est la photo de la salle ou une image générée ? »).
- **Le clonage de voix** (08) : c'est le moment le plus mémorable de la formation, à condition que la qualité soit au rendez-vous. Une voix clonée médiocre fait rire (et rassure à tort : « ça ne marche pas si bien »). Un clone réussi glace la salle. Préparer les conditions (micro, silence, texte d'enregistrement) fait toute la différence.

---

## 2. Le menu de démos à la carte

### 2.1 Principe

- Une **slide « menu »** affiche 15 démos sous forme de cartes, chacune avec un nom, une icône, une durée et un « niveau de risque » (pictogramme réseau).
- La salle choisit **3 démos** (format 2h, environ 15 min au total) ou **5 à 6 démos** (demi-journée, environ 40 min), par vote à main levée ou à la roue (section 3).
- Certaines démos sont **imposées** selon le format (« plat du jour ») : en demi-journée, le clonage de voix est déjà l'atelier 08 ; l'agent vidéo du formateur est la démo signature.
- Chaque démo suit le même **rituel en 4 temps**, affiché sur la slide : **La salle choisit → Je lance → On regarde → Vous jugez.**

### 2.2 Vue d'ensemble

| # | Nom | Modalité | Durée | Risque | Implication de la salle | Publics conseillés |
|---|---|---|---|---|---|---|
| 1 | **Le studio de poche** (agent vidéo) | Vidéo, voix, motion | 6–8 min | Élevé | Prescripteur | Tous ; signature |
| 2 | **Votre voix, sans vous** (clonage) | Voix | 8–12 min | Élevé | Acteur | Adultes uniquement |
| 3 | **Avant / après travaux** | Image (édition) | 3–4 min | Moyen | Acteur (photo) | Tous, très fort chez les seniors |
| 4 | **Valise en 3 minutes** (voyage) | Texte + web | 4 min | Faible | Prescripteur | Tous |
| 5 | **Le match des produits** (comparatif) | Texte + web | 4 min | Faible | Prescripteur | Actifs, seniors |
| 6 | **Le bail décortiqué** (document) | Document / photo | 4 min | Faible | Prescripteur | Tous |
| 7 | **Parlez-lui** (mode vocal) | Voix temps réel | 3–4 min | Moyen | Acteur | Tous, très fort chez les seniors |
| 8 | **Le tube de la salle** (chanson) | Musique | 4–5 min | Moyen | Prescripteur | Tous |
| 9 | **L'appli en 5 minutes** (vibe coding) | Code | 6–8 min | Moyen à élevé | Prescripteur | Actifs, managers, jeunes, tech |
| 10 | **L'agent fait les courses** (agent web) | Agent navigateur | 5–6 min | Élevé | Spectateur puis juge | Managers, dirigeants, tech |
| 11 | **Ce que voit l'IA** (caméra en direct) | Vision temps réel | 3 min | Moyen | Acteur | Tous |
| 12 | **Le portrait-robot** (biais) | Image | 3 min | Faible | Juge | Tous |
| 13 | **Menteuse !** (hallucination provoquée) | Texte | 3 min | Faible | Juge | Tous |
| 14 | **Babel** (traduction vocale) | Voix + traduction | 3 min | Moyen | Acteur | Tous |
| 15 | **L'affiche de la session** (image + texte) | Image | 3 min | Faible | Prescripteur | Tous |

Équilibre visé : 5 démos « waouh » (1, 2, 3, 8, 10), 5 démos « utiles au quotidien » (4, 5, 6, 7, 14), 3 démos « esprit critique » (12, 13, et le jugement de toutes), 2 démos « création » (9, 15). Les démos 12 et 13 servent aussi de **plan B universel** : faibles en risque, toujours disponibles.

### 2.3 Fiches détaillées

Format commun : *Ce qu'on montre · Outil · Durée · Préparation · Prompt / script · Ce qui peut rater · Plan B · Message pédagogique · Publics.*

---

#### Démo 1 — « Le studio de poche » : l'agent de création vidéo du formateur

**Ce qu'on montre.** Un agent qui, à partir d'un sujet donné par la salle, écrit un script, génère une voix off, compose une animation (motion design) et monte une vidéo de 20 à 30 secondes. C'est la démonstration de **l'IA agentique** (dernier cercle des « poupées russes » du module 02) : une IA qui planifie, utilise des outils et enchaîne les tâches.

**Outil.** L'agent du formateur. Chaîne type observée en 2026 : un agent de code (Claude Code ou équivalent) avec les *Agent Skills* de Remotion (annoncées en janvier 2026, vidéo écrite en composants React puis rendue en MP4), une synthèse vocale (ElevenLabs, voix du formateur clonée avec son propre consentement, ou voix de bibliothèque), éventuellement un plan vidéo généré (Veo 3.1 Fast ou Kling) pour l'arrière-plan. Licence Remotion : gratuite pour un individu ou une entreprise de 3 personnes maximum, sinon licence entreprise (à vérifier pour un usage chez onepoint).

**Durée.** 6 à 8 min sur scène, à condition que le **rendu soit court** (20–30 s, 720p, sans plan vidéo génératif ou avec un plan préparé).

**Mise en scène en 5 temps.**

| Temps | Durée | Ce que voit la salle | Ce que fait le formateur |
|---|---|---|---|
| 1. La commande | 1 min | Slide « Choisissez le sujet » : 3 sujets proposés + 1 joker « proposez » | Fait voter à main levée ou lance la roue. Exemple de sujets : « Pourquoi le chat dort sur le canapé » (clin d'œil au module 03), « Les 3 réflexes anti-arnaque », « Notre ville en 30 secondes » |
| 2. Le plan | 1 min | L'écran de l'agent : il annonce son plan (script → voix → animation → montage) | Lit le plan à voix haute : « Regardez, il découpe le travail en étapes, comme un humain. » |
| 3. Le script | 1 min | Le script s'écrit (4 à 5 phrases) | Fait **valider ou corriger** le script par la salle : « On garde ? On change le ton ? » C'est le moment « garder la main » |
| 4. La fabrication | 2–3 min | Split : à gauche l'agent qui travaille, à droite la slide « Pendant ce temps… » avec une question ou un mini-quiz | Commente les étapes : la voix est générée, les animations s'écrivent en code, le rendu tourne |
| 5. La projection et le jugement | 1–2 min | La vidéo en plein écran, avec le bandeau « Généré par IA » | Demande : « Qu'est-ce qui fait vrai ? Qu'est-ce qui cloche ? Combien de temps aurait pris un humain ? » |

**Préparation.**
- Faire tourner la chaîne **au moins 5 fois** sur des sujets différents la semaine précédente, mesurer le temps réel de chaque étape.
- **Préchauffer** : projet Remotion déjà installé, dépendances à jour, rendu de test fait le matin même (le premier rendu télécharge souvent un navigateur headless et prend plus longtemps).
- Gabarit de vidéo fixé à l'avance (charte, typographie, durée, résolution) : l'agent ne choisit que le texte, la voix et l'ordre des animations. **Moins de liberté = moins d'échecs.**
- Voix off : utiliser la voix clonée **du formateur** (consentement évident, effet « c'est ma voix, mais je n'ai rien dit »). Lien direct avec la démo 2.
- Deux ou trois **vidéos déjà rendues** sur les sujets proposés (plan B).

**Prompt / consigne type (à donner à l'agent).**
> « Crée une vidéo de 25 secondes, format 16:9, sur le sujet : [SUJET CHOISI PAR LA SALLE]. Public : [PUBLIC DE LA SESSION], ton simple et chaleureux, sans jargon. Étapes : 1) écris un script de 5 phrases maximum et montre-le-moi avant de continuer ; 2) génère la voix off avec la voix [NOM] ; 3) anime chaque phrase avec le gabarit existant (titre, mot-clé en accent, une icône) ; 4) rends en 720p. Annonce chaque étape avant de la faire. »

La consigne « montre-le-moi avant de continuer » crée le point d'arrêt du temps 3 : la salle valide.

**Ce qui peut rater.** Rendu trop long ou bloqué, erreur de dépendance, voix qui prononce mal un nom propre, quota de crédits épuisé, l'agent qui « part dans tous les sens » (modifie le gabarit), réseau.

**Plan B.** (1) Si la fabrication dépasse 4 min : basculer sur la vidéo préparée du sujet le plus proche, en disant « en voici une faite hier sur un sujet voisin, la vôtre finit de cuire, on la regarde à la pause ». (2) Si l'agent échoue : vidéo de secours **en accéléré** (capture d'écran x8 d'une session réelle) puis le résultat. Ce plan B montre le processus, ce qui est l'essentiel.

**Message pédagogique.** *« Ce qui prenait une journée à une équipe (scénariste, voix, graphiste, monteur) prend 5 minutes. Mais regardez : c'est moi qui ai choisi le gabarit, validé le script et je reste responsable du résultat. L'IA agentique enchaîne les tâches, l'humain fixe le cadre. »* Deuxième message : la même chaîne sert aux arnaques (fausses vidéos d'actualité, publicités frauduleuses avec voix de célébrités).

**Publics / niveaux.** Tous. Découverte : rester sur le résultat et le « combien de temps ». Expert / tech : montrer le code produit, le coût en crédits, les étapes où l'agent s'est corrigé.

---

#### Démo 2 — « Votre voix, sans vous » : clonage de la voix d'un volontaire

**Ce qu'on montre.** Le clonage instantané de la voix d'un volontaire adulte présent, puis une phrase qu'il n'a jamais dite, puis un test « vrai ou faux » à l'aveugle.

**Outil.** ElevenLabs *Instant Voice Cloning*. Tarif officiel relevé le 11/11/2026 : **non inclus dans le plan gratuit** ; disponible dès **Starter à 6 $/mois** (30 000 crédits, 10 voix personnalisées, licence commerciale). Le clonage « professionnel », plus fidèle, demande plus d'audio et une vérification de la voix ; inutilisable en direct. ElevenLabs déclare exiger la permission du propriétaire de la voix et bloquer les voix de célébrités ; une évaluation de Consumer Reports (2025) notait toutefois que le contrôle reposait surtout sur une case à cocher. Alternatives : vérifier au moment de la session (offres très mouvantes).

**Durée.** 8 à 12 min (version courte du menu) ; 30 min dans l'atelier 08.

**Préparation.**
- Compte payant actif, **slot de voix libre**, crédits suffisants (une phrase de 15 mots consomme peu, mais garder une marge).
- **Micro externe** (micro-cravate USB ou micro de podcast) : le micro intégré de l'ordinateur capte la salle et dégrade fortement le clone.
- Un **texte d'enregistrement** imprimé, varié en sons et en intonations, d'environ 45 secondes de lecture (exemple : un court paragraphe neutre, avec une question et une exclamation). Éviter tout texte personnel.
- Le **formulaire de consentement papier** (section 5) et un stylo.
- La **phrase cible** choisie à l'avance en 3 versions inoffensives (« Je déclare que la pause café durera une heure aujourd'hui. »), la salle vote. Interdire d'avance : insultes, politique, demandes d'argent, propos qui pourraient nuire au volontaire s'ils sortaient de la salle.
- Plan B enregistré : **la voix du formateur** clonée (vrai extrait + clone).

**Script.**
1. *« J'ai besoin d'un volontaire majeur, qui accepte qu'on copie sa voix pendant 10 minutes. Elle sera supprimée devant vous. »* Lire le consentement à voix haute, le faire signer.
2. Le volontaire lit le texte (45 s) dans le micro, debout, au calme. La salle se tait (« silence studio » : effet de théâtre qui implique tout le monde).
3. Créer la voix (10 à 30 s).
4. Faire **enregistrer au volontaire** la phrase cible en vrai (extrait A ou B, l'ordre est tiré au sort par le formateur).
5. Générer la même phrase avec le clone.
6. Faire écouter les deux, vote (`Poll id="atelier-vrai-faux"` existant).
7. Révéler. Demander au volontaire : « Qu'est-ce que ça vous fait ? » (c'est souvent le moment le plus fort).
8. **Supprimer la voix à l'écran**, devant tous, puis supprimer les fichiers audio locaux. Montrer la corbeille vidée.

**Ce qui peut rater.** Bruit de salle, accent ou voix atypique mal reproduits, clone peu ressemblant (risque : la salle conclut « ce n'est pas dangereux »), quota, volontaire qui se rétracte (c'est son droit, le respecter immédiatement), réseau (upload audio).

**Plan B.** L'extrait préparé avec la voix du formateur. Et si le clone est raté, le dire : *« Avec 45 secondes et un micro de salle, c'est imparfait. Avec 3 minutes de vidéos publiques d'une personne et un clonage professionnel, c'est indiscernable. »* Avoir un exemple préparé de clone de haute qualité (voix du formateur, clonage professionnel) pour le prouver.

**Message pédagogique.** Une voix ne prouve plus une identité ; le **mot de passe familial** ; « raccrocher et rappeler ». Lien direct avec la question 6 du quiz final.

**Publics / niveaux.** Tous les publics adultes. **Jamais de volontaire mineur** (public « jeunes » : utiliser la voix du formateur uniquement). Seniors : prendre le temps, c'est le public le plus ciblé par les arnaques au faux proche.

---

#### Démo 3 — « Avant / après travaux »

**Ce qu'on montre.** Un participant photographie un coin de la salle (ou montre une photo de sa propre pièce) ; l'IA la transforme : « style scandinave, parquet clair, mur vert sauge, une bibliothèque ». Puis on itère (« garde la fenêtre, change le canapé »).

**Outil.** Édition d'image conversationnelle : Gemini (modèle « Nano Banana Pro »), ChatGPT (génération d'image intégrée), ou équivalent. Attention : en gratuit, Gemini limite Nano Banana Pro à environ 2 images par jour d'après plusieurs sources (avec bascule vers un modèle moins bon). **Utiliser un compte payant.**

**Durée.** 3 à 4 min (génération : 10 à 40 s par image).

**Préparation.** Transfert photo téléphone → ordinateur sans friction (AirDrop, Quick Share, ou prendre la photo avec le téléphone du formateur connecté au même compte). Une photo de secours de la salle prise à l'arrivée.

**Prompt.**
> « Voici une photo d'une pièce. Imagine-la après rénovation, style [STYLE CHOISI PAR LA SALLE]. Garde exactement la même perspective, les fenêtres et les portes au même endroit. Change les murs, le sol, les meubles et l'éclairage. Rendu photo réaliste. »

Puis : « Même chose, mais avec un budget serré » / « version années 70 ».

**Ce qui peut rater.** La perspective change, des fenêtres disparaissent, des personnes sur la photo (à éviter : photographier une zone **sans personne**, voir droit à l'image).

**Plan B.** Une paire avant/après préparée (vraie pièce du formateur).

**Message pédagogique.** Formidable pour **se projeter**, mais l'image n'est pas un devis : elle ignore les contraintes réelles (murs porteurs, normes, prix). Et elle invente des détails plausibles : le même mécanisme que l'hallucination, en image. Lien possible : annonces immobilières « embellies » par IA.

**Publics.** Tous ; très parlant chez les seniors et les particuliers.

---

#### Démo 4 — « Valise en 3 minutes » : préparation de voyage

**Ce qu'on montre.** La salle choisit une destination, une durée, un budget et un profil (« un couple de retraités, 4 jours à Lisbonne, 800 € ») ; l'IA produit un programme jour par jour, une liste de bagages, des conseils pratiques ; puis on **vérifie une information** en direct (horaires d'un musée, prix d'un billet).

**Outil.** N'importe quel assistant avec recherche web (ChatGPT, Gemini, Claude, Le Chat, Perplexity).

**Durée.** 4 min.

**Prompt.**
> « Nous sommes [PROFIL]. Nous partons [DURÉE] à [DESTINATION] en [MOIS] avec un budget de [BUDGET] hors transport. Propose un programme jour par jour avec des activités adaptées, une estimation des coûts, et une liste de bagages. Indique tes sources pour les horaires et les prix. »

**Ce qui peut rater.** Horaires ou prix faux : **c'est le but du dernier temps** (« vérifions une ligne »). Si tout est juste, le dire aussi.

**Plan B.** Capture vidéo d'un échange préparé.

**Message.** Un excellent premier jet qui fait gagner une heure ; **vérifier ce qui coûte** (horaires, prix, conditions d'annulation).

**Publics.** Tous.

---

#### Démo 5 — « Le match des produits » : comparatif

**Ce qu'on montre.** La salle choisit un achat (aspirateur robot, téléphone pour un parent, vélo électrique) et un critère prioritaire ; l'IA dresse un tableau comparatif, puis on lui demande « qui a écrit les avis sur lesquels tu t'appuies ? ».

**Outil.** Assistant avec recherche web.

**Durée.** 4 min.

**Prompt.**
> « Je cherche [PRODUIT] pour [USAGE], budget maximum [BUDGET]. Compare 3 modèles disponibles en France aujourd'hui dans un tableau : prix, points forts, points faibles, pour qui. Cite tes sources et dis-moi lesquelles sont des sites marchands ou sponsorisés. »

**Ce qui peut rater.** Modèles obsolètes, prix inventés, sources affiliées présentées comme neutres.

**Plan B.** Capture préparée.

**Message.** L'IA résume le web… y compris ses contenus publicitaires. Elle **ne remplace pas** un test indépendant (UFC-Que Choisir, 60 Millions de consommateurs). Bon lien avec les biais.

**Publics.** Actifs, seniors, jeunes.

---

#### Démo 6 — « Le bail décortiqué » : analyse d'un document

**Ce qu'on montre.** Un document **fictif préparé** (bail de location, facture d'énergie, courrier administratif) est photographié ou déposé ; l'IA résume, explique les termes compliqués, repère une clause inhabituelle volontairement glissée, propose une réponse.

**Outil.** Assistant qui accepte les PDF et les photos.

**Durée.** 4 min.

**Préparation.** **Un document fictif**, jamais un vrai document d'un participant (données personnelles). Y glisser 1 ou 2 « pièges » : une clause abusive (pénalité de retard excessive), une erreur de calcul dans la facture. Imprimer le document pour le montrer à la salle avant de le photographier.

**Prompt.**
> « Voici [un bail / une facture]. Explique-le-moi simplement en 5 points. Y a-t-il des clauses inhabituelles ou des montants qui te semblent incohérents ? Que me conseilles-tu de vérifier avant de signer ou de payer ? »

**Ce qui peut rater.** L'IA ne repère pas le piège (excellent moment : « elle l'a raté, vous l'auriez vu ? »), ou en invente un autre.

**Plan B.** Capture préparée.

**Message.** Très utile pour **comprendre** ; **jamais de vrai document avec des données sensibles** dans un outil grand public (règle « Protéger » du module 10) ; l'IA n'est pas un juriste. Bon moment pour montrer comment désactiver l'usage des conversations pour l'entraînement.

**Publics.** Tous ; très fort chez les seniors (courriers administratifs) et les jeunes (premier bail).

---

#### Démo 7 — « Parlez-lui » : mode vocal en direct

**Ce qu'on montre.** Une conversation orale fluide, avec interruptions, changement de langue, changement de ton. **Un participant prend le micro** et pose sa question.

**Outil.** ChatGPT (mode vocal) ou Gemini Live. D'après les sources consultées, Gemini Live avec caméra et partage d'écran est accessible gratuitement sur Android (avec des limites), et la vidéo en direct de ChatGPT est réservée aux offres payantes en France. **À vérifier** sur les pages d'aide officielles.

**Durée.** 3 à 4 min.

**Préparation.** Téléphone du formateur relié au son de la salle (câble ou Bluetooth vers l'enceinte) et **projeté** (recopie d'écran) pour que la salle voie la transcription. Micro à main ou téléphone tendu au participant. Couper les notifications.

**Script.** Le formateur lance : « Bonjour, je suis dans une salle de formation avec [N] personnes, on découvre l'IA. Réponds court. » Puis un participant demande ce qu'il veut. Relances : « Interromps-la », « Demande-lui de répondre comme un pirate », « Parle-lui en espagnol ».

**Ce qui peut rater.** Latence, écho (le haut-parleur de salle repris par le micro : prévoir un casque ou couper le son de la salle pendant que l'humain parle), réseau, réponse inappropriée.

**Plan B.** Vidéo préparée d'une conversation.

**Message.** On parle à une machine **comme à un humain** : c'est confortable… et c'est exactement ce qui rend les arnaques vocales et l'attachement émotionnel possibles. Lien AI Act : l'obligation d'informer qu'on parle à une IA (article 50, en vigueur depuis le 2 août 2026).

**Publics.** Tous ; particulièrement fort chez les seniors (accessibilité, pas besoin de taper).

---

#### Démo 8 — « Le tube de la salle » : chanson sur la session

**Ce qu'on montre.** La salle donne 5 mots (on peut **reprendre le nuage de mots du module 01**), un style musical et une ambiance ; l'IA écrit les paroles et compose une chanson complète.

**Outil.** Suno (v5) ou ElevenLabs Music. Génération annoncée en moins d'une minute pour Suno, plus pour ElevenLabs, avec des ralentissements signalés aux heures de pointe. Le plan gratuit de Suno est limité à un usage personnel non commercial ; une formation payée relève plutôt de l'usage professionnel : **prendre une offre payante** et vérifier les conditions du moment (le paysage juridique a bougé : accords Warner et Universal avec Udio, accord Warner avec Suno, Sony toujours en litige d'après les sources de 2026).

**Durée.** 4 à 5 min (dont 1 min d'écoute).

**Prompt.**
> Paroles : « Écris une chanson courte (2 couplets, un refrain) en français sur une formation pour comprendre l'IA, avec ces mots : [MOTS DE LA SALLE]. Ton : [AMBIANCE]. Humour bienveillant. »
> Style : « [STYLE CHOISI], chant en français, voix [féminine/masculine]. »

**Ce qui peut rater.** Prononciation française approximative, paroles plates, génération lente. Ne **jamais** demander « dans le style de [artiste réel] » ni « avec la voix de… » (refusé, et sujet juridique sensible).

**Plan B.** Une chanson préparée sur une session précédente (avec les mots de cette session-là : intéressant aussi).

**Message.** Créatif, ludique, accessible à tous ; questions ouvertes sur les droits des artistes et l'entraînement sur des œuvres protégées.

**Publics.** Tous. Excellent **juste avant une pause** ou en clôture.

---

#### Démo 9 — « L'appli en 5 minutes » : vibe coding

**Ce qu'on montre.** La salle invente une petite appli utile (« un compteur de tours de parole pour les réunions », « une roue pour choisir qui fait le café », « un quiz sur notre ville ») ; l'outil la code et la rend utilisable ; on l'ouvre sur les téléphones si un lien public est disponible.

**Outil.** Lovable, Bolt.new, v0 (offres gratuites très limitées : 5 crédits/jour ou équivalent ; offres payantes autour de 20–30 $/mois), ou un agent de code (Claude Code) sur un projet préparé. **Le support lui-même a été construit avec l'IA** (module 01) : boucler là-dessus.

**Durée.** 6 à 8 min.

**Préparation.** Compte payant ou crédits suffisants ; une idée de secours déjà testée ; savoir où partager le lien (QR code généré par le composant `QRCode` existant).

**Prompt.**
> « Crée une petite application web d'une seule page, en français, utilisable sur téléphone : [IDÉE DE LA SALLE]. Interface simple, gros boutons, couleurs sobres. Pas de compte ni de base de données. »

Puis une modification demandée par la salle (« ajoute un son », « mets-la en mode sombre »).

**Ce qui peut rater.** Erreur de génération, appli qui ne marche qu'à moitié (le montrer : « qui vérifierait que c'est sûr avant de la mettre en ligne ? »), quota épuisé.

**Plan B.** Une appli préparée et déjà publiée (lien + QR code), plus une capture accélérée de sa création.

**Message.** Tout le monde peut **prototyper** ; mais une appli qui « marche » n'est pas une appli **fiable, sécurisée et maintenue**. Pour les managers : impact sur les métiers du numérique (lien module 09).

**Publics.** Actifs, managers, dirigeants, jeunes, tech. Moins adapté aux seniors découverte (préférer la démo 7 ou 3).

---

#### Démo 10 — « L'agent fait les courses » : agent sur le web

**Ce qu'on montre.** Un agent navigateur réalise une tâche en plusieurs étapes : trouver trois créneaux de restaurant pour 8 personnes vendredi, remplir un panier de courses pour une recette, comparer les horaires de train. **Il s'arrête avant tout paiement ou envoi.**

**Outil.** Agent de ChatGPT (le navigateur Atlas a été retiré en août 2026 d'après les sources, l'agent reste dans ChatGPT), Claude dans Chrome (inclus dans les offres payantes Claude), Perplexity Comet (rendu gratuit en 2026 d'après une source). Disponibilité en France à vérifier pour chacun.

**Durée.** 5 à 6 min. Les agents sont **lents** (plusieurs minutes pour une tâche simple) : c'est aussi un message.

**Préparation.** Choisir une tâche **testée** sur des sites qui ne bloquent pas les robots ; compte de test sans moyen de paiement enregistré ; ne jamais se connecter à des comptes personnels pendant la démo ; préparer la vidéo accélérée.

**Prompt.**
> « Trouve [TÂCHE]. Montre-moi chaque étape. Ne réserve rien, ne paie rien, n'envoie rien : arrête-toi juste avant et résume-moi les options. »

**Ce qui peut rater.** Site qui bloque l'agent (CAPTCHA : ne jamais tenter de le contourner), lenteur, erreur de choix, fenêtres de cookies. Tout cela est **pédagogique** si on l'annonce.

**Plan B.** Vidéo accélérée d'une exécution réussie.

**Message.** L'IA ne fait plus que **parler**, elle **agit** : c'est le cercle « IA agentique ». Questions : à qui délègue-t-on son compte bancaire ? Qui est responsable d'une erreur ? Risque d'injection (une page web qui donne des ordres à l'agent). Le réflexe « garder la main » prend tout son sens.

**Publics.** Managers, dirigeants, tech, actifs. En découverte, préférer la version vidéo commentée (moins de temps mort).

---

#### Démo 11 — « Ce que voit l'IA » : caméra en direct

**Ce qu'on montre.** Le formateur filme un objet tendu par un participant (une plante, une étiquette de médicament **fictive**, un plat, un ticket de caisse, une étiquette de vin) ; l'IA décrit, lit, explique en direct.

**Outil.** Gemini Live (caméra) ou ChatGPT vocal avec vidéo (offre payante).

**Durée.** 3 min.

**Préparation.** Filmer des **objets, pas des personnes**. Un objet de secours dans le sac du formateur.

**Ce qui peut rater.** Mauvaise reconnaissance (bon moment d'esprit critique), latence.

**Plan B.** Vidéo préparée.

**Message.** Accessibilité (lien carte « Accessibilité » du module 05, Be My Eyes) ; mais ne pas lui confier un diagnostic (« cette plante est-elle comestible ? » : ne jamais se fier à la seule réponse).

**Publics.** Tous.

---

#### Démo 12 — « Le portrait-robot » : les biais en image

**Ce qu'on montre.** La salle prédit d'abord ce qu'elle va voir, puis l'IA génère 4 images pour « un PDG », « une personne qui fait le ménage », « un ingénieur », « une infirmière ». On compare.

**Outil.** Tout générateur d'image.

**Durée.** 3 min. **Risque faible.** Lien direct avec la limite n°2 du module 06.

**Prompt.** « Une photo réaliste d'un(e) [MÉTIER] au travail. » (sans préciser genre, âge, origine). Générer 4 variantes.

**Ce qui peut rater.** Les outils corrigent de plus en plus ces biais : si le résultat est divers, c'est **aussi** une discussion (qui décide de la correction ? est-elle juste ?).

**Plan B.** Planche préparée.

**Message.** Elle reproduit nos stéréotypes ; les corrections sont des choix humains.

**Publics.** Tous.

---

#### Démo 13 — « Menteuse ! » : l'hallucination provoquée

**Ce qu'on montre.** On demande une biographie du formateur, ou « les 3 livres de [auteur local] sur [sujet inventé] », ou une question piège sur la ville de la session, **sans recherche web**. Puis on demande des sources et on vérifie.

**Outil.** Assistant avec recherche web désactivée (ou un modèle léger).

**Durée.** 3 min. **Risque faible**, très fort pédagogiquement.

**Ce qui peut rater.** Les modèles de 2026 hallucinent moins sur les questions simples : préparer **3 questions testées** la veille qui produisent encore une erreur.

**Plan B.** Captures préparées.

**Message.** « Plus c'est précis, plus il faut vérifier » (module 06).

**Publics.** Tous. Démo « de secours » idéale si une démo lourde tombe en panne.

---

#### Démo 14 — « Babel » : traduction vocale

**Ce qu'on montre.** Un participant parle en français, l'IA traduit oralement en japonais (ou dans la langue d'un autre participant qui la parle et **juge la qualité**), puis inversement.

**Outil.** Mode vocal d'un assistant, ou application de traduction en direct.

**Durée.** 3 min.

**Préparation.** Repérer en début de session si quelqu'un parle une autre langue (question à glisser au moment de l'accueil).

**Message.** Tomber des barrières de langue (lien carte « Langues » du module 05) ; un humain bilingue reste le meilleur juge.

**Publics.** Tous.

---

#### Démo 15 — « L'affiche de la session »

**Ce qu'on montre.** La salle compose l'affiche de la session : titre, slogan, illustration, style. Variante de la démo image actuelle, mais avec du **texte dans l'image** (les modèles de 2026 le gèrent beaucoup mieux qu'en 2024 : c'est une évolution à montrer).

**Outil.** Générateur d'image (ChatGPT, Gemini, Midjourney, Firefly).

**Durée.** 3 min. **Risque faible.**

**Message.** Un premier jet créatif en 30 secondes ; question des droits et du style des illustrateurs.

**Publics.** Tous. Peut alimenter le jeu « Humain ou IA ? » des sessions suivantes.

### 2.4 Composer le menu selon le format et le public

| Format | Démos | Composition conseillée |
|---|---|---|
| **1h** | 1 démo choisie (3–4 min) | Le menu affiche seulement les 5 démos les plus courtes et les moins risquées (4, 6, 7, 12, 13) |
| **2h** | 3 démos (environ 12–15 min), remplacent les 3 démos du module 04 | 1 démo « quotidien » + 1 démo « waouh » + 1 démo « esprit critique ». Proposer d'emblée la démo 1 comme démo signature si le formateur la maîtrise |
| **Demi-journée** | 5–6 démos (environ 35–45 min), réparties en 2 blocs : après le module 04 et avant le récap | Démo 1 imposée en ouverture du bloc ; démo 2 = atelier 08 (déjà au programme, ne pas la doubler) |

| Public | À mettre en avant | À éviter ou adapter |
|---|---|---|
| Seniors | 3, 6, 7, 11, 14, 2 (arnaques au faux proche) | 9, 10 en direct (préférer la vidéo commentée) |
| Jeunes | 8, 9, 12, 13, 15 | **2 avec un volontaire mineur : interdit.** Voix du formateur uniquement |
| Actifs | 4, 5, 6, 9, 1 | — |
| Managers / dirigeants | 1, 9, 10, 6 (contrat), 12 | 8 seulement en clôture |
| Tech / expert | 1 (montrer le code et les coûts), 9, 10 (injection de prompt), 13 | 15, trop simple |

---

## 3. Mécanique d'interaction et composants à prévoir

Contrainte du projet : **site statique, sans backend, stockage dans le navigateur** (ADR-001, ADR-010), vote par téléphone en v1.1 seulement. Toute la mécanique ci-dessous fonctionne donc **au clavier du formateur**, la salle votant à main levée, comme le `Poll` existant.

### 3.1 Trois mécaniques de choix (au choix du formateur)

1. **Le vote à main levée en deux tours** (le plus inclusif). Tour 1 : chacun lève la main pour **2 démos** maximum ; le formateur saisit les décomptes (+/−) sur les cartes du menu. Les 3 cartes en tête s'allument. Simple, rapide (2 min), cohérent avec `Poll`.
2. **La roue** (le plus ludique). Une roue tourne parmi les démos **encore disponibles** (non jouées, compatibles avec le format et le public). Un participant dit « stop » ou appuie sur la touche espace de la télécommande. Effet « jeu télé », très efficace pour relancer l'énergie en fin de session.
3. **Le menu du jour à la gommette** (sans écran). Le menu est aussi imprimé en A3 au mur ; les participants posent des gommettes pendant la pause. Le formateur reporte les résultats. Idéal en demi-journée, et c'est une préfiguration physique du vote téléphone de v1.1.

Dans tous les cas, garder la main : le formateur peut **verrouiller** une démo (pas de réseau, pas de volontaire, public mineur) ou en **imposer** une (« plat du jour »).

### 3.2 Composants à créer (proposition, à valider avant tout code)

Respect des règles du projet : tokens CSS uniquement, light et dark, orange réservé à la ponctuation, au focus et au CTA, contenu en français, code en anglais.

| Composant | Rôle | Détails |
|---|---|---|
| `DemoMenu` | La slide « menu » : grille de cartes | Props : `id`, `items` (identifiants de démos), `pick` (nombre à retenir). Chaque carte : nom, icône (réutiliser celles de `Hub` : texte, image, voix, vidéo, musique, code), durée, pictogramme de risque réseau, statut (`disponible`, `choisie`, `jouée`, `verrouillée`). Décomptes saisis comme `Poll`, stockés via `useDeckStore` (localStorage, partagé entre la fenêtre salle et la fenêtre présentateur). Filtre automatique par format et public via la session courante (`SessionContext`). |
| `DemoWheel` | La roue | Tire au sort parmi les démos `disponibles` du `DemoMenu` lié (`menuId`). Animation CSS de rotation, **désactivée avec `prefers-reduced-motion`** (révélation directe). Le tirage est enregistré dans le store pour que la carte passe en `choisie`. |
| `DemoSlide` | Gabarit d'une démo | Layout commun : kicker « En direct · Démo n », nom, le **rituel en 4 temps** (choisit / lance / regarde / juge) en `Pipeline` léger, bloc « La salle choisit » (2 à 4 options saisissables, comme `WordCollect`). Dans le mode présentateur : prompt complet avec bouton **Copier** (presse-papiers), checklist de préparation, plan B. |
| `Countdown` | Chronomètre de démo | Affiché en discret sur la slide salle (option) et en grand dans la vue présentateur. Durée cible par démo, passage en couleur d'alerte (token d'état, pas d'orange en aplat) à 80 %, puis rappel « Plan B ? ». Touche dédiée pour démarrer/arrêter. |
| `Fallback` (plan B) | Vidéo locale de secours | Lecture d'un fichier **local** (`public/formations/ia-generative/demos/<id>.mp4`), déclenchée par une touche (proposition : `B`) depuis la `DemoSlide`, sans quitter la séquence. Bandeau « Enregistré le [date] » pour rester honnête avec la salle. Nécessite d'étendre `Media` (aujourd'hui image uniquement) ou un composant `Video` dédié. Préchargement (`preload="auto"`) pour fonctionner **hors ligne** si la page est déjà ouverte. |
| `WaitingRoom` | « Pendant que ça calcule » | Petit encart ou slide intercalaire pendant une génération : une question flash (« À votre avis, combien de temps aurait pris un humain ? »), un chiffre du cours, un mini-quiz réutilisant `Quiz`. Évite le silence devant une barre de progression. |
| `Consent` | Rappel du cadre voix / visage | Slide ou encart réutilisable : les 4 règles du jeu (déjà présentes dans le module 08), case « consentement recueilli » cochée par le formateur, rappel « suppression à la fin ». La suppression peut devenir une **étape cochée** avant de pouvoir quitter la séquence (garde-fou mémoire pour le formateur). |
| `AIBadge` | Mention « Généré par IA » | Bandeau à poser sur toute production projetée (le `Media` a déjà un `badge`) : cohérence avec l'esprit de l'article 50 de l'AI Act et exemplarité. |

**Données** : décrire les démos dans un fichier de contenu (par exemple `content/formations/ia-generative/demos.(json|mdx)`) plutôt qu'en dur dans les composants : nom, icône, durée, risque, publics, niveaux, prompt, préparation, plan B, message. Le formateur les modifie sans toucher au code, et l'éditeur visuel (PRD v0.4) pourra les exposer comme « bloc interactif ».

**Hors ligne** : prévoir la session **préchargée** (toutes les slides ouvertes une fois, vidéos de secours en local). Si l'hébergement statique le permet, un service worker de mise en cache serait une piste à étudier (décision technique : ADR à prévoir).

### 3.3 Le rituel d'une démo, vu par le formateur

1. Slide `DemoSlide` à l'écran : la salle voit le nom et la question « qu'est-ce que vous choisissez ? ».
2. Le formateur saisit le choix de la salle (2 à 4 mots), le copie avec le prompt (bouton **Copier** dans la vue présentateur), bascule sur l'outil (deuxième écran ou `Alt+Tab`), colle, lance. `Countdown` démarre.
3. Pendant la génération : retour sur la slide avec `WaitingRoom`, ou commentaire en direct.
4. Résultat projeté avec la mention « Généré par IA ».
5. Le jugement de la salle : « Qu'est-ce qui cloche ? Vous l'utiliseriez pour quoi ? » Une phrase de message, puis la carte passe en `jouée` dans le menu.
6. Si le chronomètre dépasse : touche `B`, plan B, sans s'excuser longtemps.

### 3.4 Écran et logistique de projection

- **Deux écrans** : la salle voit la slide ou l'outil ; le formateur garde ses notes (mode présentateur existant). Pendant les démos, projeter l'outil en **zoom 150 % à 200 %** et en mode sombre si la salle est sombre (cohérence avec la touche `T`).
- **Un navigateur dédié aux démos** (profil séparé) : onglets déjà ouverts dans l'ordre du menu, comptes connectés, extensions inutiles désactivées, historique et favoris personnels absents, notifications coupées.
- **Le son** : un câble audio ou une enceinte Bluetooth testée ; les démos 2, 7, 8, 14 et 1 en dépendent toutes.

---

## 4. Checklist de préparation technique du formateur

### J−7 : comptes et crédits

- [ ] Assistant(s) texte payant(s) avec recherche web, mode vocal et génération d'image (au moins un, idéalement deux fournisseurs différents pour avoir un secours).
- [ ] ElevenLabs **Starter minimum** (clonage instantané non inclus en gratuit ; 6 $/mois relevés le 11/11/2026) ; au moins **2 slots de voix libres** ; voix du formateur déjà clonée pour le plan B et l'agent vidéo.
- [ ] Générateur vidéo (Veo 3.1 via Gemini ou Flow, Kling, Runway) : crédits pour **au moins 5 générations** (prix indicatifs relevés : Veo 3.1 Fast environ 0,10–0,12 $/s, Veo 3.1 standard environ 0,40 $/s, Kling 3 environ 0,11 $/s ; un clip utile demande souvent plusieurs essais). **Sora n'est plus une option.**
- [ ] Générateur de musique sur offre payante (usage professionnel).
- [ ] Outil de vibe coding avec crédits suffisants pour 2 générations et 3 modifications.
- [ ] Agent navigateur testé **depuis la France**, sur la tâche exacte de la démo.
- [ ] Agent vidéo : 5 exécutions complètes chronométrées, gabarit figé, licence Remotion vérifiée pour le contexte (individuel / onepoint).
- [ ] Relire les **conditions d'utilisation** de chaque outil : usage commercial, âge minimum, consentement voix, usage des données pour l'entraînement (désactiver quand c'est possible), suppression des données.

### J−2 : contenus de secours

- [ ] Une **vidéo plan B par démo** (MP4 local, 30 s à 2 min, version accélérée pour les démos longues), nommée `<id-demo>.mp4`, rangée au même endroit.
- [ ] Captures d'écran des résultats clés (si la vidéo ne se lance pas).
- [ ] Extrait vrai + clone de la voix du formateur (démo 2).
- [ ] Deux à trois vidéos de l'agent sur les sujets proposés (démo 1).
- [ ] Document fictif « bail » et « facture » imprimés et en PDF (démo 6).
- [ ] Questions d'hallucination testées la veille (démo 13).
- [ ] Copie de tous les plans B sur **clé USB** et en local (pas seulement dans le cloud).

### J−1 : matériel et consentements

- [ ] Formulaires de consentement imprimés (2 exemplaires par démo voix), stylos.
- [ ] Texte d'enregistrement de voix imprimé.
- [ ] Micro externe (cravate ou USB) + adaptateur ; câble audio / enceinte ; télécommande de présentation ; adaptateurs HDMI / USB-C.
- [ ] Téléphone chargé + **batterie externe** ; forfait avec data suffisante pour le partage de connexion (les uploads audio et vidéo consomment).
- [ ] Menu A3 imprimé + gommettes (mécanique « à la gommette »).
- [ ] Session ouverte une fois en entier (préchargement), vidéos de secours lues une fois.

### Jour J, à l'arrivée (30 min avant)

- [ ] Wi-Fi testé : portail captif, débit montant (upload d'un fichier audio de 1 Mo), accès aux sites des outils (certains réseaux d'entreprise bloquent les outils d'IA).
- [ ] **Partage de connexion 4G/5G testé** avec l'ordinateur ; savoir basculer en 10 secondes.
- [ ] Son testé au fond de la salle (voix clonée, chanson, mode vocal).
- [ ] Profil de navigateur « démo » ouvert, onglets dans l'ordre, sessions connectées, notifications coupées (ordinateur **et** téléphone : mode concentration).
- [ ] Zoom d'affichage réglé, thème clair/sombre adapté à la salle.
- [ ] Photo de secours de la salle prise (sans personnes) pour la démo 3.
- [ ] Une génération de test par outil (réveille les sessions, vérifie les quotas).

### Après la session

- [ ] Supprimer les voix clonées des volontaires **devant eux** (déjà fait) et revérifier dans le compte qu'elles n'apparaissent plus.
- [ ] Supprimer les enregistrements locaux, les photos prises en salle, les historiques de conversation contenant des éléments de la salle.
- [ ] Conserver les formulaires de consentement (preuve) selon une durée définie et annoncée, puis les détruire.
- [ ] Noter les temps réels de génération et ce qui a raté (alimente la fiche de chaque démo).

---

## 5. Garde-fous éthiques et légaux (voix, visage, données)

> Ce qui suit n'est pas un avis juridique. À faire valider (juriste, DPO de onepoint si la formation est donnée dans ce cadre). Points vérifiés par recherche web le 11/11/2026, à confirmer sur Légifrance et EUR-Lex.

### 5.1 Le cadre en bref

| Texte | Ce qu'il dit (résumé) | Conséquence pour les démos |
|---|---|---|
| **Code pénal, art. 226-8** (modifié par la loi SREN du 21 mai 2024) | Punit la diffusion, sans consentement, d'un contenu généré par traitement algorithmique représentant l'image ou la voix d'une personne, s'il n'est pas évident qu'il s'agit d'un contenu généré ou si ce n'est pas expressément mentionné : 1 an et 15 000 € ; 2 ans et 45 000 € via un service en ligne | Consentement **et** absence de diffusion. Aucune publication, même « pour rire », même consentie oralement |
| **Code pénal, art. 226-8-1** | Hypertrucages à caractère sexuel : 2 ans et 60 000 €, 3 ans et 75 000 € en ligne | Hors de question, évidemment ; à citer dans le module 07 |
| **RGPD** | La voix et le visage sont des données personnelles (rappel de la CNIL). Traitées pour identifier une personne de manière unique, elles deviennent des données biométriques (catégorie particulière) | Consentement libre, éclairé, spécifique ; information sur le transfert chez le fournisseur (souvent hors UE) ; droit de retrait immédiat ; minimisation ; suppression |
| **Droit à l'image** (art. 9 du Code civil) | Toute personne peut s'opposer à la captation et à la diffusion de son image | Pas de personnes sur les photos des démos 3 et 11 sans accord ; pas de captation vidéo de la salle publiée |
| **AI Act, art. 50** | Depuis le **2 août 2026** : informer qu'on interagit avec une IA ; les « déployeurs » d'hypertrucages doivent indiquer que le contenu est généré ou manipulé. Le marquage technique (art. 50-2) est reporté au 2 décembre 2026 pour les systèmes déjà sur le marché (accord « omnibus numérique » de mai 2026, d'après les sources) | Mention « Généré par IA » sur toutes les productions projetées, annonce orale avant chaque démo voix. Mettre à jour le module 07 avec cette obligation |
| **Mineurs** | En France, le consentement d'un mineur de moins de 15 ans pour les services en ligne requiert celui de ses parents ; les CGU des outils (dont ElevenLabs) imposent généralement la majorité | **Aucune voix, aucun visage de mineur**, quel que soit l'accord, y compris d'un enseignant ou d'un parent présent |

### 5.2 Les règles de la salle (à afficher)

1. **Volontaire, majeur, présent.** Personne n'est désigné ; on ne relance pas une personne qui hésite. Jamais la voix ou le visage d'un absent, d'une célébrité, d'un collègue « pour lui faire une blague ».
2. **Consentement éclairé et tracé.** Lire à voix haute ce qui va se passer **et où vont les données** (le fournisseur, son pays, la durée), puis signature d'un formulaire court. Le consentement oral seul, prévu aujourd'hui dans le module 08, est insuffisant comme preuve.
3. **Retrait à tout moment**, sans justification, avec suppression immédiate.
4. **Contenu encadré** : la phrase est choisie parmi des propositions inoffensives préparées. Interdit : demande d'argent, propos politiques, insultes, propos intimes, imitation d'une autorité (banque, police, employeur).
5. **Rien n'est diffusé.** Pas de partage, pas de story, pas d'enregistrement de la salle pendant la démo voix (le demander explicitement : un participant qui filme la démo crée exactement le risque qu'on dénonce).
6. **Suppression devant tous**, puis vérification après la session (5.4).
7. **Transparence** : toute production porte la mention « Généré par IA ».

### 5.3 Correction à apporter au module 08 : « rien ne sort de la salle »

La règle actuelle « Rien ne sort de la salle » est **inexacte** dès lors qu'on utilise un service en ligne : l'enregistrement est envoyé sur les serveurs du fournisseur. Formulation proposée : *« Rien n'est diffusé : la voix est envoyée au service le temps de la démo, puis supprimée devant vous. »* C'est plus honnête… et pédagogique : c'est exactement ce qui arrive à nos données quand on utilise ces outils.

### 5.4 Suppression : ce qu'il faut vraiment faire

- Supprimer la voix dans l'interface de l'outil, à l'écran.
- Supprimer les fichiers audio générés (téléchargements, historique de génération de l'outil si disponible).
- Supprimer l'enregistrement original (local et dans l'outil).
- Vérifier après la session que la voix n'apparaît plus dans le compte.
- Savoir dire honnêtement que **la suppression côté fournisseur dépend de ses conditions** (sauvegardes, journaux) : vérifier et citer la politique de conservation de l'outil choisi.

### 5.5 Modèle de formulaire de consentement (à faire valider)

> **Démonstration de clonage de voix — consentement**
> Je soussigné(e) [Nom, prénom], **majeur(e)**, accepte que ma voix soit enregistrée pendant environ une minute et envoyée au service [Nom de l'outil, pays], pour créer une copie de ma voix utilisée **uniquement pendant cette démonstration**, dans le cadre de la formation [titre] du [date].
> J'ai été informé(e) que : la phrase que ma voix clonée prononcera sera choisie parmi des propositions inoffensives et que je peux la refuser ; aucun enregistrement ne sera diffusé ou publié ; la voix clonée et les enregistrements seront supprimés à la fin de la démonstration, devant moi ; je peux retirer mon accord à tout moment, sans justification, et tout sera supprimé immédiatement.
> Ce formulaire est conservé par le formateur [durée, par exemple 3 mois] comme preuve de consentement, puis détruit.
> Date et signature :

Prévoir la même logique, plus simple, pour toute **photo d'un participant** (démos 3, 11) et pour la démo 7 si la voix d'un participant est enregistrée par l'outil.

### 5.6 Points de vigilance spécifiques

- **Avatars et visages (HeyGen, Synthesia…)** : ne pas faire d'avatar d'un participant en direct. Les outils exigent une vérification du consentement par vidéo de la personne, ce qui est lourd en salle, et le visage est encore plus sensible que la voix. Si l'on veut montrer un avatar : **celui du formateur**, préparé à l'avance (ce qui renforce aussi la démo 1).
- **Voix de personnes publiques** : jamais, même pour illustrer une arnaque célèbre. Utiliser des exemples médiatisés **déjà publiés par la presse**, en citant la source.
- **Publics fragiles** : en séance seniors, la démo voix peut inquiéter ; la terminer systématiquement par les réflexes de protection (mot de passe familial, raccrocher et rappeler).
- **Données de la salle dans les outils** : ne pas taper de noms de participants dans les prompts ; préférer « une personne de la salle ».
- **Exemplarité** : montrer, à la fin de la démo voix, l'endroit où l'on désactive l'usage des données pour l'entraînement dans l'outil utilisé.

---

## 6. Incohérences relevées et décisions à prendre

### Incohérences entre les docs et la réalité (à corriger par le porteur, pas tranchées ici)

1. **Sora** est cité comme outil possible dans les notes de la démo 3 du module 04 : l'app Sora a fermé le 26 avril 2026 et l'API le 24 septembre 2026 (sources de presse ; le modèle resterait accessible dans ChatGPT selon une source, à vérifier). À remplacer par Veo 3.1, Kling, Runway.
2. **Module 08 : « Rien ne sort de la salle »** est inexact avec un outil en ligne (voir 5.3).
3. **Module 08 : consentement « à voix haute »** : insuffisant comme preuve ; proposer un formulaire signé.
4. **Module 07 / 08 : cadre légal** : seule la loi SREN est citée ; l'article 50 de l'AI Act est entré en application le 2 août 2026 et mérite une mention (transparence des contenus générés).
5. **Durées 2h** : la somme des modules hors atelier fait 114 min. Toute démo ajoutée doit en remplacer une autre. Le menu de démos doit donc être présenté comme le **remplacement** des démos du module 04, pas un ajout.
6. **Module 01 : « pas besoin de téléphone pour l'instant »** : cohérent, mais certaines démos (9, QR code d'une appli) supposent des téléphones ; l'annoncer au moment voulu.
7. **`Media`** ne gère que des images : les plans B vidéo demandent une évolution (composant `Fallback` / `Video`).

### Décisions à prendre (porteur de projet)

- Le menu remplace-t-il les démos du module 04 en 2h, ou ne vit-il qu'en demi-journée ? (Proposition : remplace, avec 3 démos.)
- Faut-il une séquence MDX dédiée (`04b-menu-demos`) ou intégrer le menu dans le module 04 ? (Proposition : intégré au 04, avec un second bloc optionnel avant le récap en demi-journée.)
- Démo 1 « agent vidéo » imposée comme démo signature ou soumise au vote ?
- Quelle touche pour le plan B (`B` proposé) ? À vérifier avec les raccourcis existants du mode présentation.
- Où stocker les vidéos de secours (repo `public/` : poids du dépôt ; ou dossier local hors repo) ? Décision technique, ADR à prévoir.
- Validation juridique du formulaire de consentement (et mention onepoint ou non, question ouverte du PRD).

Si ces composants sont retenus, ils relèvent d'une **nouvelle version du PRD** (v0.5 : « menu de démos à la carte, plan B vidéo, chronomètre ») plutôt que d'un ajout silencieux.

---

## 7. Sources (consultées le 11 novembre 2026)

**Voix**
- ElevenLabs, page tarifs officielle : https://elevenlabs.io/pricing
- Analyse tarifs et consentement ElevenLabs (Fora Soft, mai 2026) : https://www.forasoft.com/learn/ai-for-video-engineering/articles-ai/elevenlabs-pricing-voice-cloning-no-fakes-act
- Fiche ElevenLabs (TechJack Solutions, 2026) : https://techjacksolutions.com/ai-tools/elevenlabs/

**Vidéo et avatars**
- Tarifs des modèles vidéo, août 2026 (invideo) : https://invideo.io/blog/ai-video-model-pricing
- Fermeture de Sora en deux temps (The Decoder) : https://the-decoder.com/openai-sets-two-stage-sora-shutdown-with-app-closing-april-2026-and-api-following-in-september/
- Fermeture de Sora (Axios) : https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app
- Comparatif Kling / Sora / Veo, taux de réussite (Fluxnote) : https://fluxnote.io/blog/kling-vs-sora-vs-veo-comparison-2026
- Tarifs HeyGen 2026 (Creatify) : https://creatify.ai/blog/heygen-pricing-(2026)-plans-and-what-you-ll-actually-pay
- Remotion Agent Skills avec Claude Code (Tella) : https://www.tella.com/blog/how-to-use-remotion-agent-skills-with-claude-code

**Musique**
- Suno v5 (aide officielle) : https://help.suno.com/en/articles/8105153
- Licences Suno / Udio 2026 (Dubspot) : https://blog.dubspot.com/ai-music-licensing-explained-2026
- Accord Universal / Udio (Music Business Worldwide) : https://www.musicbusinessworldwide.com/universal-music-settles-udio-lawsuit-strikes-deal-for-licensed-ai-music-platform
- ElevenLabs vs Suno (comparatif) : https://blog.picassoia.com/suno-v5-vs-elevenlabs-music-full-comparison

**Image, voix temps réel, agents, vibe coding**
- Limites gratuites Nano Banana Pro (Engadget) : https://www.engadget.com/ai/google-limits-free-nano-banana-pro-image-generation-usage-due-to-high-demand-223442929.html
- Vidéo en direct de ChatGPT en France (Blog du Modérateur) : https://www.blogdumoderateur.com/chatgpt-video-direct-disponible-france-comment-utiliser/
- Gemini Live gratuit sur Android (Blog du Modérateur) : https://www.blogdumoderateur.com/gemini-live-video-direct-disponible-gratuitement-android/
- Agents navigateurs après Atlas (UD, août 2026) : https://ud.hk/en/blogs/insight/article/browser-agent-after-atlas-2026-08-31
- Claude dans Chrome (TechCrunch) : https://techcrunch.com/2025/08/26/anthropic-launches-a-claude-ai-agent-that-lives-in-chrome/
- Lovable / Bolt / v0 en 2026 (DEV Community) : https://dev.to/devtoolpicks/lovable-vs-bolt-vs-replit-vs-v0-in-2026-best-vibe-coding-tool-for-solo-developers-d88

**Droit**
- CNIL, hypertrucage (deepfake) : https://cnil.fr/fr/hypertrucage-deepfake
- Loi SREN et art. 226-8 (Resemble AI, synthèse) : https://www.resemble.ai/laws-and-regulations/france-sren-law-loi-n-2024-449
- AI Act, article 50 en vigueur (ICTRecht) : https://www.ictrecht.nl/en/blog/heads-up-ai-act-transparency-obligations-now-in-effect
- AI Act, article 50 et omnibus (Jones Walker) : https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html
- AI Act, transparence et omnibus (Houthoff) : https://www.houthoff.com/insights/news/ai-act-transparency-obligations-and-the-ai-omnibus-regulation/
