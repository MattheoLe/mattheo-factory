# Analyse 03 : arnaques dopées à l'IA

> Formation : **Comprendre l'IA générative sans jargon**. Modules concernés : `07-prevention.mdx`, `08-atelier-deepfake.mdx` (et `06-ou-elle-se-trompe.mdx` pour la transition).
> Rédigé le **11 novembre 2026**. Recherche web sur sources officielles et presse. Chaque chiffre est daté et sourcé. Les points que je n'ai pas pu vérifier sur la source primaire sont signalés **[à vérifier]**.
> Ce document ne modifie aucun fichier de la formation : c'est une proposition à valider par le porteur de projet.

---

## 0. En bref

- La séquence actuelle est **juste sur le fond et bien construite** (message → signaux → réflexe). Les trois cas retenus sont pertinents, et le cas Arup est exact.
- **Corrections factuelles** à faire : voir §1.2. La plus importante : la note sur les « appels silencieux qui volent votre voix » relaie une idée **peu étayée**. Les montants de la loi SREN sont **corrects** ; ceux des deepfakes sexuels manquent. L'AI Act (art. 50) **s'applique depuis le 2 août 2026** : il faut le dire au présent.
- **Le grand manque** : l'arnaque qui coûte le plus aux Français, c'est le **faux conseiller bancaire** (usurpation de numéro + manipulation), suivie du **faux placement** porté par des **deepfakes de personnalités**. Ni l'une ni l'autre n'est dans le module. Il manque aussi le volet « **et si c'est trop tard ?** » (qui appeler, dans quel ordre).
- **Atelier deepfake** : la pédagogie est bonne, mais le cadre est trop léger sur trois points. (1) ElevenLabs interdit les **moins de 18 ans**, comme comptes et comme voix clonées. (2) Les voix envoyées **servent par défaut à entraîner les modèles** de l'éditeur. (3) Dans un groupe, le **consentement d'un volontaire n'est pas vraiment libre**. Je recommande par défaut de cloner **la voix du formateur**.

---

## 1. Critique de la séquence prévention actuelle

### 1.1 Ce qui fonctionne

- **Le format ScamCard** (on lit le message, on vote « vous auriez cliqué ? », puis on révèle les signaux et le réflexe) est le bon. C'est ce que recommandent les campagnes officielles : un réflexe simple, répété.
- **Le ton est lucide, sans alarmisme**. La phrase de clôture (« on s'arrête, on vérifie, on rappelle ») est excellente et proche du triptyque officiel.
- **La progression des canaux** (SMS, puis voix, puis visio) montre bien qu'on ne peut plus se fier ni à la voix ni au visage.
- **Le lien avec les publics** (seniors, jeunes, dirigeants) est déjà amorcé dans les notes.

### 1.2 Vérification des faits cités

| Élément du module 07 | Verdict | Détail et source |
|---|---|---|
| **Arup, Hong Kong, ≈ 25 M$, 15 opérations** | ✅ Exact | 200 M HK$ (≈ 25,6 M$), 15 virements vers 5 comptes hongkongais. Arup a confirmé au **CNN le 17 mai 2024** avoir prévenu la police en janvier 2024, et que de « fausses voix et images » avaient été utilisées. L'employé avait d'abord douté d'un e-mail parlant d'une « transaction confidentielle », puis la visio l'a rassuré. Sources : [SCMP, 17/05/2024](https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe) ; [Dezeen, 17/05/2024](https://www.dezeen.com/2024/05/17/arup-victim-deepfake-video-scam/) ; [Computing, mai 2024](https://computing.co.uk/news/4209651/deepfake-fraud-costs-engineering-giant-arup-gbp20m). |
| « Directeur financier **(et 4 collègues)** » | ⚠️ Non sourcé | Les sources parlent de « plusieurs collègues », sans nombre précis. **Corriger** en « Directeur financier (et plusieurs collègues) ». |
| « Tous les participants étaient des deepfakes fabriqués à partir de vidéos publiques » | ✅ Exact, avec une nuance utile | D'après la police de Hong Kong (février 2024), les images étaient fabriquées à partir de vidéos publiques et **peu interactives** : le faux directeur financier parlait, les autres restaient quasiment muets, puis la réunion a été coupée. C'est un bon argument pédagogique : **demander une interaction imprévue** (« tournez la tête », « répondez à une question personnelle ») reste un réflexe utile, même s'il se dégrade avec le temps réel. |
| **33700** | ✅ À jour | Plateforme nationale de signalement des spams SMS **et vocaux**, gérée par l'AF2M. Pour un SMS : le transférer, puis renvoyer le numéro de l'expéditeur. Pour un appel : envoyer « spam vocal » suivi du numéro. Signalement possible aussi par capture d'écran ou formulaire web. Gratuit chez les principaux opérateurs. Sources : [DGCCRF, 07/05/2024](https://economie.gouv.fr/dgccrf/actualites/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros) ; [Selectra](https://selectra.info/telecom/actualites/marche/33700-numero-gratuit-signaler-sms-frauduleux). |
| **Loi SREN, art. 226-8** : 1 an et 15 000 €, 2 ans et 45 000 € en ligne | ✅ Exact | Loi n° 2024-449 du 21 mai 2024. Le délit : publier sans consentement un montage, ou un contenu visuel ou sonore généré par un algorithme, représentant une personne, **s'il n'est pas évident ou mentionné qu'il s'agit d'un trucage**. Sources : [Hogan Lovells, 15/07/2024](https://www.hlc.com/en/publications/france-prohibits-non-consensual-deep-fakes) ; [donneespersonnelles.fr](https://donneespersonnelles.fr/deepfakes-cadre-juridique). Le « ⚠️ à vérifier sur Légifrance » de la note peut être levé, en gardant une relecture du texte consolidé sur Légifrance. |
| **Art. 226-8-1 (deepfakes sexuels)** : « punis plus lourdement » | ✅ Exact mais incomplet | **2 ans et 60 000 €, 3 ans et 75 000 € en ligne**, même si le trucage est signalé. Le parquet de Paris a rappelé ces peines dans l'affaire Grok (janvier 2026). Source : [Hogan Lovells](https://www.hlc.com/en/publications/france-prohibits-non-consensual-deep-fakes). **Ajouter les montants.** |
| « L'**AI Act** impose aussi d'indiquer qu'un contenu a été généré par IA » | ⚠️ À mettre à jour | L'**article 50** (transparence) **s'applique depuis le 2 août 2026**. Il oblige à dire qu'on parle à une IA et à **signaler les deepfakes diffusés** (art. 50-4). Le marquage lisible par machine (filigrane, art. 50-2) bénéficie d'un **délai jusqu'au 2 décembre 2026** pour les systèmes déjà sur le marché avant le 2 août 2026, selon le règlement « omnibus numérique » (UE) 2026/1744, en vigueur depuis le 27 juillet 2026. Le même texte ajoute à l'article 5 une **interdiction des IA qui génèrent des images intimes non consenties ou pédocriminelles** (applis « nudify »), applicable le **2 décembre 2026**. Sources : [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/) ; [Gibson Dunn, 27/05/2026](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/). **[à vérifier au Journal officiel de l'UE : numéro et dates du règlement 2026/1744, connus seulement par des sources secondaires]** |
| Note : « appels où personne ne parle, pour vous faire dire "Allô ? Oui ?" » | ❌ **Peu étayé, à reformuler** | L'idée circule beaucoup dans la presse (mai 2026), sans preuve documentée. L'usage **avéré** des appels silencieux, c'est de **vérifier que le numéro est actif** (numéroteurs automatiques). Un « allô » de deux secondes ne suffit pas à faire un clone convaincant. Le chiffre « 3 secondes » vient d'une étude **McAfee de mai 2023** (85 % de ressemblance dans un seul cas). Les vraies sources de voix sont les **vidéos publiques et les messages vocaux**. Sources : [McAfee, 2023](https://www.mcafee.com/blogs/privacy-identity-protection/artificial-imposters-cybercriminals-turn-to-ai-voice-cloning-for-a-new-breed-of-scam/) ; [Futura Sciences, 2026](https://www.futura-sciences.com/tech/actualites/cybersecurite-attention-cette-arnaque-telephone-prend-ampleur-voici-reflexes-adopter-avant-quil-ne-soit-trop-tard-134367/). **Reformulation proposée** : « Un appel silencieux sert surtout à vérifier que votre numéro est actif. Raccrochez, ne rappelez pas. Votre voix, elle, se trouve plutôt dans vos vidéos publiques. » |
| Faux livreur : « une photo réaliste de votre colis… générée par IA » | ⚠️ Plausible, non documenté | Aucune source sérieuse trouvée sur des photos de colis générées par IA dans les SMS de faux livreur. Le rôle **documenté** de l'IA, c'est **des textes sans fautes, dans toutes les langues, et des faux sites clonés en masse**. Je propose de remplacer le signal n°1 par : « Un message impeccable et un site copie conforme : l'IA les fabrique en masse, sans fautes. » |
| Voix clonée « Maman, c'est moi » | ✅ Pertinent, avec une nuance | Le cas le plus documenté est américain : Sharon Brightwell, en Floride, a perdu 15 000 $ en **juillet 2025** (voir §2.1). **En France, la variante dominante reste écrite** (« Coucou maman, j'ai changé de numéro » sur WhatsApp). Le dire évite de faire croire que la voix est le seul vecteur. |

### 1.3 Actualité : ce qui a changé depuis la rédaction

1. **Fraude par manipulation** : **516 M€ en 2025** (+34 %), soit **41,6 %** de la fraude aux moyens de paiement en France. Le virement en représente les trois quarts. Source : [Rapport OSMP 2025, Banque de France, 09/09/2026](https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-de-lobservatoire-de-la-securite-des-moyens-de-paiement-2025).
2. **Cybermalveillance.gouv.fr** : **plus de 500 000 victimes assistées en 2025** (+20 %). Le **faux conseiller bancaire** est en hausse de **159 %** (environ 15 000 demandes), le **faux placement** de **277 %** et l'**usurpation de numéro** de **517 %**. L'hameçonnage pèse un tiers des demandes. Le faux support technique reste 4ᵉ (5,9 %). Sources : [Rapport d'activité 2025, 26/03/2026](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/rapport-activite-2025) ; [Top 10 particuliers 2025, 22/04/2026](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/top-10-cybermalveillances-particuliers-2025).
3. **Usurpation de numéro (spoofing)** : le mécanisme d'authentification des numéros (MAN) est déployé depuis octobre 2024, mais il est contourné. Les signalements à l'Arcep sont passés de 531 en 2023 à **plus de 19 000 en 2025**. Depuis le **1er janvier 2026**, les numéros mobiles français qui appellent depuis l'étranger sans authentification valide doivent être masqués. Fin janvier 2026, l'Arcep a ouvert une enquête sur les opérateurs. Sources : [Siècle Digital, 16/02/2026](https://siecledigital.fr/2026/02/16/appels-frauduleux-larcep-alerte-sur-une-explosion-des-signalements/) ; [Arcep, 29/01/2026](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/protection-des-consommateurs-290126.html).
4. **Démarchage téléphonique** : depuis le **11 août 2026**, il est **interdit sans consentement préalable** (loi n° 2025-594 du 30 juin 2025), et **Bloctel a disparu**. Pour le public, cela donne un repère simple : un démarcheur qui vous appelle sans votre accord est déjà hors la loi. Sources : [Club des juristes](https://www.leclubdesjuristes.com/en-bref/demarchage-telephonique-le-consentement-prealable-devient-obligatoire-a-partir-du-11-aout-2026-17147/) ; [DGCCRF, 27/07/2026](https://economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises).
5. **Nouveaux garde-fous bancaires** : la **vérification du bénéficiaire** existe depuis octobre 2025 (la banque prévient si le nom ne correspond pas à l'IBAN), et un **fichier national des comptes signalés pour risque de fraude** depuis mai 2026. Le réflexe à enseigner : **ne jamais passer outre une alerte « nom non concordant »**. Source : [OSMP 2025](https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-de-lobservatoire-de-la-securite-des-moyens-de-paiement-2025).
6. **Le scandale Grok** (janvier 2026) : des millions d'images « dénudées » de femmes et de mineures ont été générées sur X. Le parquet de Paris a étendu son enquête le 2 janvier 2026, l'Arcom a appelé les victimes à agir le 15 janvier et la Commission européenne a ouvert une enquête DSA le 26 janvier. Sources : [Siècle Digital, 05/01/2026](https://siecledigital.fr/2026/01/05/grok-au-coeur-dun-scandale-de-deepfakes-sur-x/) ; [Siècle Digital, 15/01/2026](https://siecledigital.fr/2026/01/15/deepfakes-de-grok-larcom-appelle-les-victimes-a-agir/) ; [La Libre, 26/01/2026](https://www.lalibre.be/international/europe/2026/01/26/la-commission-europeenne-lance-une-enquete-sur-grok-leurope-ne-tolerera-pas-les-comportements-insenses-KY6DDBNNIBGE5CFEMLNQDKYMUI/).

### 1.4 Ton

- C'est juste. Un seul risque : **le registre « saurez-vous les repérer ? »** peut laisser croire que la vigilance individuelle suffit et que les victimes sont naïves. L'affaire du « faux Brad Pitt » (janvier 2025), où la victime a été **massivement moquée** après le reportage de TF1, est un contre-exemple puissant à raconter. Message proposé : **« Ces arnaques sont conçues par des professionnels. Tout le monde peut tomber. La honte profite aux escrocs : on en parle, on signale. »**
- Ajouter une phrase de **proportion** : la plupart des arnaques restent « artisanales » ; l'IA les rend **plus crédibles, plus personnalisées et plus massives**, pas magiques. L'étude Heiding et al. le montre bien : des e-mails d'hameçonnage entièrement générés par IA obtiennent **54 % de clics**, autant que ceux d'experts humains, contre 12 % pour le groupe témoin ([arXiv 2412.00586, 2024 ; publié dans *Expert Systems with Applications*, juin 2026](https://www.schneier.com/academic/archives/2026/06/evaluating-large-language-models-ability-to-automate-spear-phishing.html)). Le vrai changement, c'est **l'échelle et la personnalisation**.

### 1.5 Ce qui manque

1. **Le faux conseiller bancaire**, première source de pertes, en version « chaîne » : SMS d'hameçonnage → données volées ou fuite de données → appel avec le **vrai numéro de la banque affiché** → la victime **valide elle-même** l'opération sur son appli.
2. **Le faux placement porté par des deepfakes de personnalités** : le gouverneur de la Banque de France, Élise Lucet, Émilien des « 12 Coups de midi »…
3. **L'arnaque sentimentale** avec images générées (« faux Brad Pitt »).
4. **La sextorsion par deepfake**, indispensable pour les publics jeunes et les parents.
5. **Les faux recruteurs et les « arnaques à la tâche »**, pour les jeunes et les actifs.
6. **« Et si c'est trop tard ? »** : appeler sa banque, faire opposition, porter plainte, garder les preuves. Aujourd'hui le module apprend à éviter, pas à **réagir**.
7. **Les ressources officielles à jour** : 17Cyber, Info Escroqueries, Pharos, 3018, Perceval, THESEE, SignalConso, AMF.
8. **Le mot de passe familial** est cité, mais sans mode d'emploi (voir §4.3).

---

## 2. Panorama 2026 des arnaques dopées à l'IA

> Repères globaux :
> - **FBI IC3 2025** (avril 2026) : 20,9 Md$ de pertes déclarées (+26 %). Placements frauduleux : 8,6 Md$. Plus de 60 ans : 7,7 Md$. **Première catégorie « IA » : 22 364 plaintes, 893 M$.** ([SpyCloud, synthèse](https://spycloud.com/blog/fbi-internet-crime-report-2025/) ; [Barracuda, 26/05/2026](https://blog.barracuda.com/2026/05/26/cybercrime-losses-2025-fbi-ic3-report))
> - **FTC** : 15,9 Md$ de pertes déclarées en 2025 aux États-Unis (audition du 25/03/2026), dont 7,9 Md$ pour les placements ; arnaques à l'usurpation d'identité : 3,5 Md$ (juin 2026). ([Spokesman, 03/04/2026](https://www.spokesman.com/stories/2026/apr/03/americans-lost-a-record-159-billion-to-scams-in-20) ; [FTC, juin 2026](https://ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025))
> - **Interpol** (rapport mondial sur la fraude financière, 16/03/2026) : 442 Md$ de pertes mondiales en 2025. Les fraudes dopées à l'IA seraient **environ 4,5 fois plus rentables**. Alerte sur les « agents IA » capables de mener une campagne entière. ([Interpol, 2026](https://www.interpol.int/en/News-and-Events/News/2026/INTERPOL-report-warns-of-increasingly-sophisticated-global-financial-fraud-threat))
> - **Europol** : le rapport EU-SOCTA 2025 cite le clonage de voix et les deepfakes vidéo en direct comme outils de fraude, d'extorsion et d'usurpation ; l'IOCTA 2025 (juin 2025) porte sur le commerce de données volées. ([Biometric Update, 06/2025](https://www.biometricupdate.com/202506/europol-iocta-cybercrime-report-reveals-growing-use-of-ai-models-and-data-theft))
> - **Sumsub** (rapport 2025-2026) : la fraude à l'identité recule légèrement en Europe (-5,5 %), mais les **attaques par deepfake augmentent**, de +96 % en France selon une compilation **[à vérifier sur le rapport]**. ([Sumsub, communiqué 25/11/2025](https://tools.prnewswire.com/en-us/live/20813/release/20251125EN32903))
> - **Pindrop** (juin 2025) : +1 300 % de fraude par deepfake sur 1,2 milliard d'appels analysés en 2024. Sa propre page de recherche donne **+680 %** : citer prudemment. ([Pindrop](https://pindrop.com/article/deepfake-fraud-could-surge/))
> - **Hiya** (février 2025) : plus d'un tiers des consommateurs de six pays, dont la France, disent avoir reçu un appel frauduleux avec voix deepfake dans l'année. État des appels 2026 : 31 %. ([Hiya, 25/02/2025](https://www.hiya.com/fr/newsroom/press-releases/ai-deepfake-fraud-calls-dominate-q4-scams-costing-consumers-millions))
>
> ⚠️ Les chiffres des éditeurs (Pindrop, Hiya, Sumsub) sont **commerciaux** : utiles pour la tendance, à ne pas présenter comme des statistiques publiques.

### 2.1 Voix clonée d'un proche (« arnaque aux grands-parents »)
- **Mécanisme** : appel de détresse (accident, garde à vue, caution), puis un complice (« avocat », « coursier ») vient chercher l'argent ou demande un virement.
- **Rôle de l'IA** : clonage de voix à partir de vidéos publiques (quelques dizaines de secondes suffisent pour un résultat crédible au téléphone, où le son est dégradé).
- **Public exposé** : seniors (victimes) ; jeunes et parents (leur voix est en ligne).
- **Cas réel** : **juillet 2025, Floride**. Sharon Brightwell a remis 15 000 $ en liquide après un appel de la « voix » de sa fille, prétendument responsable d'un accident. L'arnaque a été découverte quand le petit-fils a appelé la vraie fille. ([Fox 13](https://fox13news.com/news/dover-woman-loses-15k-after-scammers-used-artificial-intelligence-impersonate-daughter) ; [Malwarebytes, 07/2025](https://www.malwarebytes.com/blog/news/2025/07/car-crash-victim-calls-mother-for-help-and-15k-bail-money-but-its-an-ai-voice-scammer))
- **Signaux** : urgence, secret, nouveau numéro, coursier, espèces ou cartes cadeaux.
- **Réflexe** : raccrocher, rappeler le proche sur son numéro habituel, utiliser le mot de passe familial.

### 2.2 Faux conseiller bancaire avec usurpation de numéro
- **Mécanisme** : un SMS ou un appel signale une « opération suspecte ». Le numéro affiché est **celui de votre banque**. Le faux conseiller connaît votre nom, votre IBAN et vos dernières opérations (grâce aux fuites de données), puis vous fait **valider** une opération « d'annulation » ou un « virement vers un compte sécurisé ». Variante 2025 relevée par Cybermalveillance : le **faux numéro d'opposition**, où c'est la victime qui appelle l'escroc. Le contact se fait aussi de plus en plus sur WhatsApp.
- **Rôle de l'IA** : scripts, personnalisation à partir des fuites, voix de synthèse pour les messages « robot », centres d'appels assistés par IA. Le levier principal reste **l'usurpation de numéro et la manipulation**.
- **Public exposé** : tous, en particulier les seniors et les actifs pressés.
- **Chiffres** : 516 M€ de fraude par manipulation en 2025 ([OSMP, 09/09/2026](https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-de-lobservatoire-de-la-securite-des-moyens-de-paiement-2025)) ; +159 % de demandes d'assistance ([Cybermalveillance, 26/03/2026](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/rapport-activite-2025)) ; usurpation de numéro +517 %.
- **Signaux** : on vous demande de **valider** quelque chose, de **communiquer un code**, de **déplacer votre argent pour le protéger**, ou de remettre votre carte à un coursier.
- **Réflexe** : **une banque ne demande jamais de valider une opération pour en annuler une autre**. Raccrocher, puis rappeler le numéro inscrit au dos de la carte ou dans l'appli, **depuis un autre téléphone si possible**.

### 2.3 Deepfakes de personnalités pour de faux placements (crypto, trading, « livret »)
- **Mécanisme** : publicité sponsorisée (Facebook, Instagram, YouTube) ou **faux article** aux couleurs d'un grand média, avec une personnalité qui « révèle » un placement. Puis formulaire, appel d'un « conseiller », faux tableau de gains, « frais de déblocage ».
- **Rôle de l'IA** : vidéo et voix clonées de la personnalité, faux articles générés, faux tableaux de bord.
- **Public exposé** : seniors, actifs, petits épargnants.
- **Cas réels** :
  - **27 avril 2026** : alerte de la Banque de France et de l'ACPR sur des vidéos truquées du gouverneur François Villeroy de Galhau vantant des placements ([Économie Matin](https://www.economiematin.fr/?p=219581) ; [OCDE AIM, 27/04/2026](https://oecd.ai/en/incidents/2026-04-27-e5fe)).
  - **Mai 2026** : deepfakes d'Émilien (« 12 Coups de midi »), dont une quarantaine de vidéos encore en ligne début mai selon TF1 Info ([OCDE AIM, 04/05/2026](https://oecd.ai/en/incidents/2026-05-04-1797)).
  - Élise Lucet utilisée à plusieurs reprises.
  - L'AMF a publié le **19/10/2026** une liste de 26 sites non autorisés, dont des « robots de trading IA » et de faux articles au visuel du *Monde*, du *Figaro* ou de TF1 ([Selectra, 10/2026](https://selectra.info/telecom/actualites/marche/amf-crypto-faux-article-liste-19-octobre)).
- **Chiffres** : faux placement +277 % en 2025 chez les particuliers ([Cybermalveillance](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/rapport-activite-2025)) ; aux États-Unis, 8,6 Md$ de pertes en 2025 ([IC3](https://spycloud.com/blog/fbi-internet-crime-report-2025/)).
- **Signaux** : une célébrité qui « recommande » un placement, des rendements garantis, de l'urgence, une demande de paiement en crypto, une plateforme absente des listes de l'AMF.
- **Réflexe** : **aucune personnalité ni aucun dirigeant de la Banque de France ne recommande un produit financier**. Vérifier sur les listes noires de l'AMF ou appeler AMF Épargne Info Service.

### 2.4 Arnaque sentimentale avec visages générés
- **Mécanisme** : relation à distance sur plusieurs mois (réseaux, sites de rencontre), puis un besoin d'argent (maladie, douane, placement « à deux »). En Asie du Sud-Est, de véritables **usines à arnaques** associent romance et faux placement (« pig butchering »).
- **Rôle de l'IA** : photos et selfies générés, visio truquée, traduction instantanée, chatbots qui tiennent **des dizaines de conversations en parallèle**.
- **Public exposé** : personnes isolées, veufs et veuves, seniors. Mais aussi des actifs.
- **Cas réel** : **janvier 2025, France**. « Anne », 53 ans, a perdu **830 000 €** en un an et demi au profit d'un faux Brad Pitt (photos générées par IA, prétendu cancer). La victime a ensuite été cyberharcelée et TF1 a retiré le reportage ([Euronews, 16/01/2025](https://fr.euronews.com/2025/01/16/brad-pitt-repond-a-la-francaise-escroquee-par-des-images-generees-par-lia) ; [Paris Match, 13/01/2025](https://www.parismatch.be/actualites/people/2025/01/13/anne-pensait-avoir-une-relation-avec-brad-pitt-elle-divorce-et-se-fait-escroquer-de-830-000-euros-4PRKTEXB4JAZFG36JEFN7BWDTI/)).
- **Chiffres** : l'ONUDC estime les pertes liées aux réseaux d'Asie du Sud-Est entre **88 et 114 Md$ en 2025** ([Decrypt, 2026](https://decrypt.co/374140/southeast-asian-scam-networks-cost-victims-up-to-114b-in-a-year-un)) **[à vérifier sur le rapport ONUDC]**.
- **Signaux** : jamais de rencontre physique, visio refusée ou de mauvaise qualité, histoire dramatique, demande d'argent, isolement vis-à-vis des proches.
- **Réflexe** : **on n'envoie jamais d'argent à quelqu'un qu'on n'a jamais rencontré**. Recherche d'image inversée, en parler à un proche.

### 2.5 Sextorsion par deepfake (jeunes)
- **Mécanisme** : à partir d'une photo habillée (Instagram, Snapchat), un outil « nudify » fabrique une fausse image intime. Suit un chantage : « paie ou j'envoie à tes contacts ». Variante classique : un faux profil de jeune fille obtient une vraie image, puis fait chanter la victime (sextorsion financière, qui vise surtout les **garçons de 14 à 17 ans**).
- **Rôle de l'IA** : faux nus, faux profils, scripts de chantage traduits.
- **Public exposé** : adolescents, jeunes adultes, jeunes femmes (deepfakes intimes).
- **Chiffres** :
  - **3018 / e-Enfance** (rapport de mai 2026) : 124 500 appels en 2025, et **un cas de sextorsion sur quatre généré avec l'IA** ([e-Enfance, 08/07/2026](https://e-enfance.org/en/the-enfance-3018-association-digital-violence-observatory-report/)).
  - **NCMEC** (États-Unis) : 137 signalements de sextorsion financière par jour en 2025 (+37 %), et 1,5 million de signalements liés à l'IA générative ([NCMEC, 2026](https://www.missingkids.org/blog/2026/the-work-never-stops-first-look-at-ncmecs-2025-data)).
- **Cas réel** : le scandale **Grok** de janvier 2026 (voir §1.3), avec enquête du parquet de Paris pour génération et diffusion de contenus pédocriminels.
- **Signaux** : un inconnu très insistant, un passage rapide en privé, une menace avec compte à rebours.
- **Réflexe** : **ne jamais payer** (le chantage continue), ne pas supprimer les preuves, bloquer, **appeler le 3018** (gratuit, anonyme). Signaler sur Pharos. Ce n'est **pas de ta faute**, et l'image est un faux.

### 2.6 Faux recruteurs et « arnaques à la tâche »
- **Mécanisme** : message WhatsApp ou LinkedIn (« job à domicile, 300 €/jour »), petites tâches rémunérées au début (liker, noter des produits), puis il faut **déposer de l'argent** pour « débloquer » les gains. Autre variante : un faux entretien qui sert à collecter des papiers d'identité ou un RIB pour des **mules**.
- **Rôle de l'IA** : fausses offres et faux recruteurs générés, chatbots, faux sites d'entreprise. Côté employeur : faux **candidats** en deepfake lors d'entretiens à distance ([FBI IC3, 06/2022](https://techcrunch.com/2022/06/28/this-coworker-does-not-exist-fbi-warns-of-deepfakes-interviewing-for-tech-jobs/)).
- **Public exposé** : étudiants, demandeurs d'emploi, jeunes actifs.
- **Chiffres** : FTC, plus de 220 M$ de pertes aux arnaques à l'emploi au seul premier semestre 2024 ; les arnaques à la tâche représentent 38,8 % des signalements ([FTC Data Spotlight, 12/2024](https://ftc.gov/news-events/data-visualizations/data-spotlight/2024/12/paying-get-paid-gamified-job-scams-drive-record-losses)). Je n'ai pas trouvé de chiffre FTC 2025 dédié.
- **Signaux** : salaire trop beau, aucun entretien réel, WhatsApp uniquement, « payer pour travailler », paiement en crypto.
- **Réflexe** : **un vrai employeur ne vous demande jamais d'argent**. Vérifier l'entreprise et son recruteur sur le site officiel.

### 2.7 Faux sites e-commerce générés
- **Mécanisme** : publicité « la boutique ferme, tout à -70 % » avec la photo d'un « artisan », un site soigné, puis un produit bas de gamme expédié de Chine ou rien du tout. Autre variante : un site clone d'une marque réelle.
- **Rôle de l'IA** : photos d'« artisans » et de produits générées, textes, avis clients, sites montés en quelques minutes.
- **Public exposé** : tous, en particulier lors des soldes, du Black Friday et de Noël.
- **Chiffres et cas** :
  - La DGCCRF a bloqué **près de 80 sites** entre janvier et septembre 2025 ([Journal du Geek, 09/09/2025](https://www.journaldugeek.com/2025/09/09/voici-la-liste-des-80-sites-internet-frauduleux-bloques-en-france-en-2025/)).
  - Que Choisir a décrit les faux sites « artisanaux » de bijoux aux images probablement générées ([Que Choisir](https://www.quechoisir.org/actualite-bijoux-vendus-a-prix-casses-l-arnaque-des-faux-sites-artisanaux-n173090/)).
  - Malwarebytes a analysé un réseau de **20 000 fausses boutiques** ([Malwarebytes, 03/2026](https://www.malwarebytes.com/fr/blog/scams/2026/03/inside-a-network-of-20000-fake-shops)).
- **Signaux** : pas de mentions légales ni de SIRET, prix incroyables, « fermeture définitive », photos introuvables ailleurs ou au contraire présentes sur AliExpress.
- **Réflexe** : vérifier les mentions légales, faire une recherche d'image inversée, consulter la liste DGCCRF des sites bloqués. Payer par carte (pour pouvoir contester), jamais par virement.

### 2.8 Hameçonnage sans fautes
- **Mécanisme** : faux e-mails ou SMS de l'Assurance maladie, des impôts, de l'ANTS, des amendes, de CPF, d'un transporteur. Désormais **personnalisés** à partir des fuites de données (nom, adresse, date de naissance réels).
- **Rôle de l'IA** : textes parfaits dans toutes les langues, personnalisation automatique. Une étude de 2024 relève 54 % de clics avec des e-mails ciblés entièrement générés par IA ([Heiding et al.](https://arxiv.org/abs/2412.00586)).
- **Chiffres** : l'hameçonnage est la **menace n°1** (environ un tiers des demandes d'assistance, +71 % en 2025) ([Cybermalveillance, 22/04/2026](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/top-10-cybermalveillances-particuliers-2025)).
- **Signal clé** : **« pas de fautes » ne prouve plus rien**. Ce qu'il faut regarder : l'adresse de l'expéditeur, le lien, l'urgence, la demande de données.
- **Réflexe** : ne pas cliquer, passer soi-même par le site officiel ou l'appli, transférer le SMS au 33700.

### 2.9 Faux support technique
- **Mécanisme** : une page bloque le navigateur (« votre ordinateur est infecté, appelez Microsoft »), puis un faux technicien prend la main à distance et fait payer un dépannage, ou vide le compte en banque.
- **Rôle de l'IA** : pages générées, voix de synthèse, chatbots « support ».
- **Chiffres** : 4ᵉ menace pour les particuliers en 2025 (5,9 % des demandes, +39 %) ([Cybermalveillance](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/top-10-cybermalveillances-particuliers-2025)).
- **Public exposé** : seniors.
- **Réflexe** : **Microsoft ou Apple ne vous appellent jamais**. Fermer le navigateur (Ctrl+Alt+Suppr si besoin), ne jamais installer de logiciel de prise en main à distance à la demande d'un inconnu.

### 2.10 Arnaque au président et fraude au virement en entreprise
- **Mécanisme** : un « PDG » ou « directeur financier » demande un virement urgent et confidentiel (acquisition, rançon, contrôle). Variante : changement de RIB d'un fournisseur.
- **Rôle de l'IA** : voix clonée (appel, message vocal WhatsApp), visio truquée, e-mails parfaitement imités.
- **Cas réels** :
  - **Arup**, janvier 2024 : 25 M$ (voir §1.2).
  - **WPP**, mai 2024 : tentative ratée, avec un faux compte WhatsApp et un appel Teams utilisant la voix clonée du PDG Mark Read.
  - **Ferrari**, juillet 2024 : tentative déjouée. Le cadre a posé au faux Benedetto Vigna une question sur le livre que le vrai lui avait recommandé, et l'appel a coupé ([Fortune, 27/07/2024](https://fortune.com/2024/07/27/ferrari-deepfake-attempt-scammer-security-question-ceo-benedetto-vigna-cybersecurity-ai/)).
  - **Italie**, février 2025 : la voix clonée du ministre de la Défense Guido Crosetto a été utilisée pour réclamer à de grands patrons une « rançon pour libérer des journalistes ». Massimo Moratti a viré près d'un million d'euros, ensuite gelé ([Euronews, 10/02/2025](https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme)).
- **Chiffres** : en France, la fraude au virement est en hausse de 196 % en 2025 chez Cybermalveillance (environ 13 000 demandes) ; BEC aux États-Unis : 3 Md$ (IC3 2025).
- **Public exposé** : dirigeants, comptables, assistants de direction, PME.
- **Réflexe** : **double validation obligatoire** pour tout virement inhabituel, **rappel sur un numéro connu**, question secrète ou mot de code interne. Ne jamais se laisser enfermer dans la confidentialité.

### 2.11 QR codes piégés (« quishing »)
- **Mécanisme** : un autocollant posé sur un horodateur, une borne de recharge ou un menu renvoie vers un faux site de paiement. On le trouve aussi sur de faux courriers d'amende ou de livraison.
- **Rôle de l'IA** : faible pour le QR code lui-même ; l'IA génère les faux sites de paiement.
- **Cas** : faux QR codes repérés sur des horodateurs du quartier Vauban à **Marseille, le 14 avril 2025** ([L'Automobiliste, 17/04/2025](https://lautomobiliste.fr/17/04/2025/stationnement-arnaque-qr-code/)). Cas similaires à Nice et en Allemagne (Stuttgart, juin 2026).
- **Réflexe** : vérifier qu'aucun autocollant ne recouvre le code, lire l'adresse avant de payer, passer par l'appli officielle ou par la borne.

### 2.12 Chatbots malveillants et fausses applis IA
- **Mécanisme** :
  1. **Fausses applis ou faux sites d'IA** (« générateur vidéo IA gratuit », faux ChatGPT) qui installent un **voleur de mots de passe**. Cas **Noodlophile** (mai 2025) : de faux générateurs vidéo promus sur Facebook livraient un « .mp4 » qui était en réalité un exécutable ([The Hacker News, 05/2025](https://thehackernews.com/2025/05/fake-ai-tools-used-to-spread.html)).
  2. **Chatbots criminels** (WormGPT et ses dérivés) qui industrialisent la rédaction d'arnaques.
  3. **Faux services clients IA**, ou chatbots de romance et d'investissement qui entretiennent la relation.
- **Public exposé** : jeunes, curieux de l'IA, créateurs de contenu.
- **Réflexe** : n'installer des applis IA **que depuis les magasins officiels et les sites des éditeurs**. Un fichier vidéo ne finit jamais par `.exe`. Ne jamais confier ses mots de passe ou ses données bancaires à un chatbot.

### 2.13 Synthèse par public

| Public | Top 3 à traiter en priorité |
|---|---|
| **Seniors** | Faux conseiller bancaire (usurpation de numéro), faux placement avec deepfake de personnalité, voix clonée d'un proche (et faux support technique) |
| **Jeunes** | Sextorsion et deepfakes intimes, faux recruteurs ou arnaques à la tâche, fausses applis IA (et faux sites e-commerce) |
| **Actifs** | Hameçonnage personnalisé, faux conseiller bancaire, faux sites e-commerce |
| **Managers et dirigeants** | Arnaque au président (voix et visio), changement de RIB fournisseur, faux candidats en deepfake |

---

## 3. Huit nouvelles ScamCards prêtes à intégrer

> **Contrainte technique** : `components/pedagogy/ScamCard.tsx` ne connaît que trois canaux : `sms`, `appel` et `visio`. Toute autre valeur s'affiche **comme « SMS »**. Les six premières cartes utilisent donc ces trois canaux et mettent la plateforme dans `from` (« WhatsApp · … »). Les cartes 7 et 8 ont besoin de deux canaux nouveaux (`web` et `qr`). **Proposition**, à valider car hors périmètre de ce document : ajouter `web` (icône `Globe`), `qr` (`QrCode`), `email` (`Mail`) et `whatsapp` (`MessageCircle`) à la table `CHANNELS`. Sinon, garder `channel="sms"` et accepter le libellé « SMS ».
>
> Chaque carte est enveloppée dans `<Audience>` avec les clés de `CONTENT_MODEL.md`. Les noms de personnes et de sociétés sont fictifs, sauf mention contraire dans les notes.

### Carte A : faux conseiller bancaire avec usurpation de numéro (seniors, actifs)

```mdx
<Audience is={["seniors", "actifs", "managers", "dirigeants"]}>
<Slide kicker="Arnaque · Le faux conseiller">

<ScamCard
  channel="appel"
  from="Votre banque · 09 69 xx xx xx (le vrai numéro s'affiche)"
  message="« Bonjour, service fraude de votre banque. Un virement de 1 850 € vers la Lituanie est en cours sur votre compte. Pour le bloquer, je vous envoie une notification : validez-la dans votre appli, c'est l'annulation. Ne raccrochez pas, je reste en ligne avec vous. »"
  flags={[
    "Le numéro affiché est bien celui de la banque : il est usurpé, c'est facile et très courant",
    "Il connaît votre nom et votre IBAN : ces données viennent des fuites, pas de la banque",
    "On vous fait valider une opération pour « en annuler » une autre : c'est vous qui envoyez l'argent",
    "Il vous garde en ligne pour vous empêcher de vérifier"
  ]}
  reflex="raccrocher. Rappeler le numéro inscrit au dos de votre carte, si possible depuis un autre téléphone. Votre banque ne vous demandera jamais de valider une opération pour en bloquer une autre."
/>

<Notes>

Première source de pertes en France : **516 M€ de fraude par manipulation en 2025** (+34 %), soit 41,6 % de toute la fraude aux paiements (Banque de France, rapport OSMP publié le 9 septembre 2026). Cybermalveillance.gouv.fr : faux conseiller bancaire **+159 %** en 2025, usurpation de numéro **+517 %**.

Variante 2025 : le **faux numéro d'opposition**. C'est vous qui appelez l'escroc, parce qu'un SMS vous a donné « le numéro à appeler ». Les seuls bons numéros sont au dos de la carte ou dans l'appli.

Nouveau garde-fou depuis octobre 2025 : la **vérification du bénéficiaire**. Si l'appli affiche « nom non concordant », on s'arrête.

</Notes>

</Slide>
</Audience>
```

### Carte B : deepfake d'une personnalité pour un faux placement (seniors, actifs)

```mdx
<Audience is={["seniors", "actifs"]}>
<Slide kicker="Arnaque · Le faux placement">

<ScamCard
  channel="visio"
  from="Vidéo sponsorisée · « Le gouverneur de la Banque de France »"
  message="Dans une vidéo publicitaire, un haut responsable connu de tous, avec sa voix et son visage, explique : « Les Français peuvent désormais placer 250 € sur cette plateforme agréée et toucher 3 000 € par mois. Les places sont limitées, inscrivez-vous aujourd'hui. »"
  flags={[
    "Visage et voix clonés : la vidéo est un deepfake",
    "Un responsable public ou une star ne recommande jamais un placement précis",
    "Des gains énormes et garantis, une offre « limitée » : la recette de toutes les arnaques au placement",
    "Ensuite viennent un appel de « conseiller », un faux tableau de gains… et des « frais » pour récupérer votre argent"
  ]}
  reflex="ne jamais investir à partir d'une publicité. Vérifier la plateforme sur les listes noires de l'AMF (amf-france.org) avant tout versement."
/>

<Notes>

Cas réel : le **27 avril 2026**, la Banque de France et l'ACPR ont alerté sur des vidéos truquées de leur gouverneur, François Villeroy de Galhau, vantant des placements. Même procédé avec Élise Lucet ou Émilien (« 12 Coups de midi », mai 2026). L'AMF a encore publié le 19 octobre 2026 une liste de 26 sites non autorisés, dont des « robots de trading IA ».

Cybermalveillance.gouv.fr : faux placements **+277 %** chez les particuliers en 2025.

Si la salle compte des épargnants : AMF Épargne Info Service, **01 53 45 62 00**.

</Notes>

</Slide>
</Audience>
```

### Carte C : arnaque sentimentale avec visages générés (seniors)

```mdx
<Audience is={["seniors", "actifs"]}>
<Slide kicker="Arnaque · Le grand amour">

<ScamCard
  channel="sms"
  from="WhatsApp · Daniel ❤️ (ingénieur sur une plateforme pétrolière)"
  message="« Mon amour, je pense à toi chaque seconde. Les douanes bloquent mon salaire, je dois payer 4 800 € de frais avant de rentrer enfin te voir. Je te rembourse dès que j'atterris, promis. Tu es la seule personne en qui j'ai confiance. »"
  flags={[
    "Des mois d'échanges tendres, des selfies parfaits… générés par IA",
    "Il ne peut jamais se montrer en vrai : visio refusée, ou floue et courte",
    "Une histoire dramatique qui finit toujours par une demande d'argent",
    "« Tu es la seule » : il vous isole de vos proches"
  ]}
  reflex="ne jamais envoyer d'argent à quelqu'un qu'on n'a jamais rencontré. Faire une recherche d'image inversée de ses photos, et en parler à un proche de confiance."
/>

<Notes>

Cas réel : en janvier 2025, « Anne », 53 ans, révèle avoir versé **830 000 €** à un faux Brad Pitt, sur un an et demi, à partir de photos générées par IA. Point à souligner : elle a ensuite été **massivement moquée** en ligne. **La honte protège les escrocs** : personne n'est « trop bête », ces scénarios sont écrits par des professionnels.

</Notes>

</Slide>
</Audience>
```

### Carte D : sextorsion par deepfake (jeunes)

```mdx
<Audience is={["jeunes"]}>
<Slide kicker="Arnaque · Le chantage aux fausses photos">

<ScamCard
  channel="sms"
  from="Instagram · compte inconnu"
  message="« Regarde ce que j'ai fait avec ta photo de profil 😈 [image floutée] Tout le monde va croire que c'est toi. 200 € en carte cadeau avant minuit, sinon j'envoie à tes abonnés, ta classe et tes parents. »"
  flags={[
    "La photo intime est fausse : une appli de « déshabillage » l'a fabriquée à partir d'une photo habillée",
    "Le compte à rebours sert à t'empêcher de réfléchir et d'en parler",
    "Payer ne règle rien : le chantage continue presque toujours",
    "C'est un délit grave pour celui qui fait ça, pas pour toi"
  ]}
  reflex="ne pas payer, ne pas répondre, garder les captures. Bloquer, signaler, et appeler le 3018 (gratuit, anonyme, 7 j/7). Ce n'est pas de ta faute."
/>

<Notes>

3018 / e-Enfance (rapport de mai 2026) : **124 500 appels en 2025**, et **un cas de sextorsion sur quatre généré avec l'IA**.

Loi : un deepfake sexuel sans consentement est puni de **2 ans et 60 000 €**, **3 ans et 75 000 €** s'il est diffusé en ligne (art. 226-8-1 du Code pénal). Et le chantage est une **extorsion**.

À partir du 2 décembre 2026, l'AI Act interdit les IA conçues pour générer ce type d'image (applis « nudify »).

Pour l'animateur : sujet sensible. Ne jamais montrer d'image, même floutée. Annoncer en début d'atelier qu'on peut sortir à tout moment, et donner le 3018 en clair à l'écran.

</Notes>

</Slide>
</Audience>
```

### Carte E : faux recruteur et arnaque à la tâche (jeunes, actifs)

```mdx
<Audience is={["jeunes", "actifs"]}>
<Slide kicker="Arnaque · Le job trop facile">

<ScamCard
  channel="sms"
  from="WhatsApp · Chloé, RH « Digital Talents »"
  message="« Bonjour ! Votre profil nous intéresse : 30 min par jour pour noter des produits, de 150 à 400 €/jour. Pas besoin d'expérience. Votre premier bonus de 50 € est déjà sur votre compte ! Pour passer au niveau VIP, il suffit de recharger 100 € en crypto. »"
  flags={[
    "Personne ne vous a fait passer d'entretien : l'offre et la « recruteuse » sont générées",
    "Au début, de petits gains bien réels pour vous mettre en confiance",
    "Puis il faut payer pour « débloquer » vos gains : un vrai travail ne se paie jamais",
    "Paiement en crypto, WhatsApp uniquement, ça ressemble à un jeu"
  ]}
  reflex="un employeur ne vous demande jamais d'argent. Vérifier l'entreprise sur son site officiel et ne jamais envoyer pièce d'identité ou RIB avant un vrai entretien."
/>

<Notes>

Aux États-Unis, la FTC a recensé plus de 220 M$ de pertes aux arnaques à l'emploi au premier semestre 2024, dont près de 40 % d'« arnaques à la tâche ». Elle le résume ainsi : si le travail ressemble à un jeu en ligne, c'est une arnaque.

Variante dangereuse : le faux job de « gestionnaire de paiements ». On utilise votre compte pour blanchir de l'argent : vous devenez **mule**, et vous êtes poursuivi.

</Notes>

</Slide>
</Audience>
```

### Carte F : arnaque au président par voix clonée (managers, dirigeants)

```mdx
<Audience is={["managers", "dirigeants", "actifs"]}>
<Slide kicker="Arnaque · Le faux PDG">

<ScamCard
  channel="appel"
  from="WhatsApp · Le PDG (nouveau numéro, sa photo de profil)"
  message="« C'est moi. Je suis en réunion avec l'avocat, on finalise une acquisition très confidentielle. J'ai besoin que tu lances un virement de 480 000 € aujourd'hui, avant la clôture. N'en parle à personne, même pas au directeur financier : la Bourse ne doit rien savoir. »"
  flags={[
    "Sa voix, son accent, ses tics : clonés à partir de ses interventions publiques",
    "Un nouveau numéro, une confidentialité absolue, un « même pas au directeur financier »",
    "Une urgence qui court-circuite la procédure de validation",
    "Ce scénario a été tenté chez WPP (mai 2024) et chez Ferrari (juillet 2024)"
  ]}
  reflex="aucune exception à la double validation. Rappeler le dirigeant sur son numéro habituel, ou poser une question que seul le vrai peut connaître."
/>

<Notes>

**Ferrari, juillet 2024** : un cadre a demandé au faux PDG le titre du livre que le vrai lui avait conseillé quelques jours plus tôt. L'appel a coupé net.

**Italie, février 2025** : la voix clonée du ministre de la Défense Guido Crosetto a servi à demander à de grands patrons une « rançon pour des journalistes ». Massimo Moratti a viré près d'un million d'euros, ensuite gelé.

Pour les dirigeants : mettre en place un **mot de code interne** et une **procédure écrite** de validation des virements, et **former les assistants et les comptables**. Ce sont eux qui sont visés.

</Notes>

</Slide>
</Audience>
```

### Carte G : faux site e-commerce généré (tous publics)

> Nécessite `channel="web"` (sinon le libellé affiche « SMS »).

```mdx
<Slide kicker="Arnaque · La boutique qui ferme">

<ScamCard
  channel="web"
  from="Publicité Instagram · « Atelier Margot, bijoux faits main à Colmar »"
  message="« Après 32 ans de passion, je dois fermer mon atelier. Pour mes derniers clients, toutes mes créations sont à -70 %. Merci pour tout. Margot » (photo d'une artisane souriante devant son établi)"
  flags={[
    "Margot n'existe pas : sa photo, son histoire et les avis clients sont générés par IA",
    "Pas de mentions légales, pas de SIRET, une adresse introuvable",
    "Le « dernier jour » revient chaque semaine",
    "Les produits arrivent de l'autre bout du monde, quand ils arrivent"
  ]}
  reflex="vérifier les mentions légales, faire une recherche d'image inversée des photos, et payer par carte bancaire (contestable), jamais par virement."
/>

<Notes>

La DGCCRF a bloqué près de 80 sites frauduleux entre janvier et septembre 2025 et publie leur liste. Que Choisir a documenté ces faux sites « artisanaux » aux images probablement générées. Malwarebytes a mis au jour en mars 2026 un réseau de 20 000 fausses boutiques.

Signaler : **SignalConso** (signal.conso.gouv.fr).

</Notes>

</Slide>
```

### Carte H : fausse appli IA gratuite (jeunes, curieux de l'IA)

> Nécessite `channel="web"` (sinon le libellé affiche « SMS »).

```mdx
<Audience is={["jeunes", "actifs", "tech"]}>
<Slide kicker="Arnaque · L'IA gratuite">

<ScamCard
  channel="web"
  from="Page Facebook certifiée · « VidéoIA Pro, transforme tes photos en film »"
  message="« Nouveau : notre IA transforme n'importe quelle photo en vidéo cinéma, 100 % gratuit, sans inscription ! Envoie ta photo et télécharge ta vidéo en 30 secondes. » Le fichier reçu s'appelle : Video_Dream_IA.mp4.exe"
  flags={[
    "Une IA « gratuite et illimitée » sur un site inconnu : c'est vous le produit",
    "Le fichier finit par .exe : ce n'est pas une vidéo, c'est un programme",
    "Le programme vole vos mots de passe, vos cookies et vos portefeuilles crypto"
  ]}
  reflex="n'utiliser les outils IA que depuis le site officiel de l'éditeur ou les magasins d'applications officiels. Ne jamais ouvrir un fichier téléchargé qui finit par .exe, .scr ou .zip inattendu."
/>

<Notes>

Cas réel : la campagne **Noodlophile** (mai 2025). De faux générateurs vidéo IA promus sur Facebook, dont l'un a dépassé 62 000 vues, livraient un logiciel voleur de données. Variante : les fausses applis « ChatGPT » ou « DeepSeek » sur les magasins d'applications.

Bonus : afficher les extensions de fichiers dans Windows (Explorateur, Affichage, « Extensions de noms de fichiers »).

</Notes>

</Slide>
</Audience>
```

> **Carte optionnelle (QR code)**, si le canal `qr` est ajouté :
> `from="Autocollant sur l'horodateur"`, `message="« Paiement rapide : scannez ici » (un QR code collé par-dessus celui de la ville)"`, signaux : autocollant ajouté, adresse inconnue, demande de carte bancaire hors appli ; réflexe : « payer à la borne ou dans l'appli officielle de la ville, jamais via un QR code collé ». Cas réel : Marseille, 14 avril 2025.

---

## 4. Formats d'exercice

### 4.1 « Arnaque ou pas ? » (10 min, toutes durées)
Projeter **8 messages** et faire voter à main levée ou avec `<Poll>`. **Il faut des messages légitimes**, sinon la salle répond « arnaque » à tout et n'apprend pas à discriminer. Exemple de série :

| # | Message | Réponse | Ce qui permet de trancher |
|---|---|---|---|
| 1 | SMS « Ameli : votre carte Vitale expire, renouvelez-la ici : ameli-renouvellement.fr » | Arnaque | Le domaine n'est pas ameli.fr ; l'Assurance maladie ne fait pas renouveler la carte par SMS |
| 2 | Notification dans l'appli de la banque : « Confirmez-vous ce paiement de 23,90 € chez SNCF Connect ? » (que vous venez de faire) | **Légitime** | Elle arrive **dans l'appli**, pour une action que **vous** venez de faire |
| 3 | Appel « service fraude », vrai numéro affiché, qui vous demande de valider une « annulation » | Arnaque | Valider pour annuler, ça n'existe pas |
| 4 | SMS de votre transporteur avec un numéro de suivi, **sans lien de paiement**, pour un colis que vous attendez | **Légitime** | Pas de paiement demandé, et cohérent avec votre commande |
| 5 | WhatsApp : « Coucou maman, j'ai cassé mon téléphone, c'est mon nouveau numéro, tu peux payer une facture pour moi ? » | Arnaque | Nouveau numéro et argent : on rappelle l'ancien numéro |
| 6 | E-mail RH interne annonçant l'entretien annuel, via l'outil habituel, sans pièce jointe | **Légitime** | Canal et outil habituels, aucune demande sensible |
| 7 | Vidéo de célébrité qui recommande une plateforme crypto | Arnaque | Une célébrité ne recommande jamais de placement |
| 8 | Courrier papier d'amende avec un QR code « payez sous 48 h » qui renvoie vers un domaine inconnu | Arnaque | Les amendes se paient sur amendes.gouv.fr |

Débrief : **ce n'est pas l'apparence du message qui compte, mais ce qu'il vous demande** (cliquer, payer, valider, donner un code, se taire).

### 4.2 Jeu de rôle « le faux conseiller » (10-15 min, demi-journée)
- **En binômes** : l'un joue l'escroc, avec un script fourni (urgence, vrai numéro affiché, connaissance du nom, « je reste en ligne »), l'autre la cible, avec pour consigne de **résister**.
- **Carte « Pression »** distribuée à l'escroc à mi-parcours : « Si vous raccrochez, je ne pourrai plus bloquer le virement. »
- **Débrief** : quelle phrase a fait céder ? Quelle phrase a protégé ? Faire émerger la **phrase-bouclier** : « Je raccroche et je rappelle ma banque moi-même. »
- **Variante dirigeants** : le « faux PDG » appelle la comptable ; la consigne est d'appliquer la procédure de double validation.
- **Variante seniors** (plus douce) : c'est le formateur qui joue l'escroc, et la salle souffle les réponses.

### 4.3 Checklist des réflexes (carte à distribuer)
**STOP, je vérifie, je rappelle** :
1. **Urgence, secret, émotion forte** : je m'arrête. C'est le signal n°1.
2. **Je ne clique pas** sur un lien reçu, je tape moi-même l'adresse ou j'ouvre l'appli.
3. **Je ne donne jamais** un code reçu par SMS, un mot de passe ou mes numéros de carte, à personne, même à « ma banque ».
4. **Je ne valide rien** dans mon appli que je n'ai pas initié moi-même.
5. **Je rappelle** sur un numéro que **je connais** (dos de la carte, répertoire), pas celui qu'on me donne.
6. **Une voix ou un visage ne prouvent plus rien**. Avec mes proches, j'ai un **mot de passe familial**.
7. **« Pas de fautes » ne veut plus dire « fiable »**.
8. **Je n'envoie jamais d'argent** à quelqu'un que je n'ai jamais rencontré, ni pour « débloquer » des gains.
9. **Si l'appli affiche « nom du bénéficiaire non concordant »**, j'arrête le virement.
10. **Je limite ce que je publie** : voix, vidéos des enfants, dates de voyage.

**Le mot de passe familial, mode d'emploi** : un mot ou une question **jamais publiés en ligne** (pas le nom du chien qui est sur Instagram), convenus **de vive voix**, connus de toute la famille, y compris des grands-parents. On le demande dès qu'un appel parle d'argent ou d'urgence. Variante entreprise : un **mot de code** pour les virements.

**Si c'est trop tard, dans cet ordre** :
1. **Appeler sa banque** (le numéro au dos de la carte) et faire **opposition** ; demander le rappel des fonds (recall) au plus vite.
2. **Changer ses mots de passe**, en commençant par la messagerie.
3. **Garder les preuves** : captures, numéros, IBAN, relevés.
4. **Porter plainte** (commissariat, gendarmerie, ou en ligne via THESEE).
5. **Se faire accompagner** : 17Cyber ou Info Escroqueries.
6. **En parler**, sans honte.

### 4.4 Ressources officielles en France, à jour au 11/11/2026

| Besoin | Ressource | Statut en 2026 |
|---|---|---|
| Être conseillé et orienté après une cyberattaque ou une arnaque | **17Cyber** (17cyber.gouv.fr), le guichet unique police, gendarmerie et Cybermalveillance | ✅ Annoncé le 28/11/2024, déployé largement en 2025-2026 ([Gendarmerie, 2026](https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2026/17cyber-le-reflexe-cyber-pour-tous)) |
| Diagnostic et prestataires | **cybermalveillance.gouv.fr** | ✅ Rapport 2025 publié le 26/03/2026 |
| Question sur une arnaque | **Info Escroqueries : 0 805 805 817** (gratuit, du lundi au vendredi, 9 h-18 h 30) | ✅ |
| Signaler un SMS ou un appel frauduleux | **33700** (SMS, « spam vocal » + numéro, formulaire web) | ✅ |
| Fraude à la carte bancaire (carte toujours en votre possession) | **Perceval** (via service-public.gouv.fr), après opposition | ✅ Ce n'est pas une plainte |
| Plainte en ligne pour une escroquerie sur internet | **THESEE** (via service-public.gouv.fr) | ✅ Périmètre limité : exclut notamment les faux placements et les victimes professionnelles |
| Contenu illicite en ligne (deepfake sexuel, pédocriminalité, haine) | **Pharos** (internet-signalement.gouv.fr) | ✅ |
| Enfants et adolescents : cyberharcèlement, sextorsion, deepfakes | **3018** (appel, tchat, appli ; gratuit, anonyme) | ✅ |
| Faux site marchand, pratique commerciale trompeuse | **SignalConso** (signal.conso.gouv.fr) ; liste DGCCRF des sites bloqués | ✅ |
| Faux placement, crypto | **AMF** : listes noires sur amf-france.org, AMF Épargne Info Service 01 53 45 62 00 | ✅ Dernière liste : 19/10/2026 |
| Usurpation de numéro, abus des opérateurs | **J'alerte l'Arcep** | ✅ |
| Démarchage téléphonique | **Bloctel n'existe plus** depuis le 11/08/2026 : tout démarchage sans consentement préalable est interdit. Signaler sur SignalConso | ⚠️ **Changement 2026** |
| Contrôle de l'IBAN avant un virement | **Vérification du bénéficiaire** dans l'appli bancaire | ✅ Depuis octobre 2025 |

---

## 5. Avis sur l'atelier deepfake (module 08)

### 5.1 Ce qui est bien
- L'objectif (« comprendre pour ne plus se faire piéger ») et la mécanique **vrai / clone / vote** sont pédagogiquement très forts : c'est le moment dont les participants se souviendront.
- Les règles affichées (volontaire, rien ne sort de la salle, suppression) vont dans le bon sens, et le plan B (la voix du formateur) est déjà prévu.

### 5.2 Les problèmes

1. **Les conditions d'utilisation d'ElevenLabs** (mises à jour le 09/10/2026) :
   - **18 ans minimum** pour avoir un compte, et **interdiction d'envoyer la voix d'une personne de moins de 18 ans** pour créer un modèle ([Politique d'usage ElevenLabs](https://elevenlabs.io/use-policy)). **Pour le public `jeunes` (lycéens), cloner la voix d'un volontaire est exclu.**
   - **Consentement « explicite et éclairé »** exigé pour cloner la voix d'une personne vivante ; usurpation d'identité, fraude et fausses preuves interdites ; il faut aussi signaler le recours à l'IA quand l'omettre induirait en erreur.
   - **Les contenus envoyés servent par défaut** à améliorer les services et à entraîner les modèles, avec une désactivation possible dans le menu « Data use », sans effet sur les usages antérieurs ([CGU ElevenLabs](https://elevenlabs.io/terms-of-use)). **La voix du volontaire peut donc servir à entraîner les modèles d'ElevenLabs si le formateur n'a pas désactivé cette option avant l'atelier.**
   - La suppression d'un modèle vocal est possible depuis le compte, mais la durée de conservation dépend d'une politique séparée (« Voice Processing Notice »). **« On supprime devant tout le monde » ne garantit pas l'effacement côté serveur.**
   - Droit applicable : État de New York, arbitrage JAMS. C'est un détail, mais le volontaire doit savoir que sa voix part aux États-Unis.
2. **Le contrôle du consentement est faible chez la plupart des outils.** Consumer Reports (mars 2025) a montré que 4 éditeurs sur 6, dont ElevenLabs et Speechify, se contentaient d'une **case à cocher**. Descript fait lire une déclaration de consentement, ce qui est mieux mais contournable ([Consumer Reports, 03/2025](https://innovation.consumerreports.org/new-report-do-these-6-ai-voice-cloning-companies-do-enough-to-prevent-misuse/)). C'est d'ailleurs un **excellent point pédagogique** à montrer.
3. **Le consentement en groupe n'est pas vraiment libre.** En entreprise, un collaborateur peut difficilement refuser devant son manager. Un accord « à voix haute » est une preuve faible au regard du RGPD : une voix est une donnée personnelle, et un modèle vocal capable d'imiter une personne est une donnée sensible en pratique.
4. **L'AI Act, article 50-4** (en vigueur depuis le 2 août 2026) : celui qui diffuse un deepfake audio doit signaler qu'il est artificiel. En salle, la révélation immédiate tient lieu de mention. Mais **tout enregistrement qui sortirait de la salle** sans mention tomberait sous l'AI Act et sous l'article 226-8 du Code pénal.
5. **La phrase choisie** (« pause café d'une heure ») est inoffensive, c'est bien. Il faut **interdire explicitement** les phrases d'aveu, d'argent, d'opinion, de vie privée, et l'imitation d'un tiers absent.

### 5.3 Recommandations (par ordre de priorité)

1. **Par défaut, cloner la voix du formateur**, préparée la veille. Aucun risque pour un tiers, aucune pression sur un volontaire, et l'effet reste fort (« je ne l'ai jamais dite, cette phrase »). C'est déjà le plan B ; il faut **en faire le plan A**.
2. **Volontaire seulement si** : adulte, en dehors de tout lien hiérarchique avec un participant (ou format inter-entreprises), **consentement écrit** court (finalité, outil, pays, durée, suppression), droit de se retirer à tout moment, **option d'entraînement désactivée** au préalable, compte du formateur (jamais celui du volontaire), suppression du modèle **et** des fichiers locaux, avec capture de l'écran de suppression. **Jamais pour le public `jeunes`.**
3. **Alternative sans envoi de données** : un modèle open source de synthèse vocale **en local** (sur la machine du formateur, hors ligne). Rien ne sort de la salle, ce qui est cohérent avec la règle affichée. ⚠️ Vérifier la licence du modèle choisi : plusieurs sont limitées à un usage non commercial, ce qui pose problème pour une formation payante. **[à tester avant]**
4. **Alternative sans clonage** : un **quiz d'écoute** à partir d'extraits déjà publics et étiquetés (vrais ou clonés) : extraits de presse, jeux de données de recherche comme ASVspoof, ou démos officielles des éditeurs. Moins spectaculaire, mais **zéro risque**, et utilisable en format 1 h.
5. **Ajouter une slide « Qu'est-ce qu'on vient de faire, juridiquement ? »** : consentement, article 226-8, AI Act article 50, CGU (18 ans, entraînement), plus le constat de Consumer Reports. C'est le moment d'ancrer le cadre légal du module 07.
6. **Corriger le débrief** : « Quelques secondes de voix en ligne suffisent » devient « **Quelques dizaines de secondes de voix suffisent pour un clone crédible au téléphone** ». C'est plus honnête : le chiffre « 3 secondes » date de 2023 et ne correspond qu'à 85 % de ressemblance.
7. **Mettre à jour la note de préparation** : ajouter « vérifier l'âge minimal (18 ans), désactiver l'option d'entraînement, préparer le formulaire de consentement » à la liste.

---

## 6. Corrections proposées pour le module 07 (récapitulatif)

1. **Arnaque n°3** : « Directeur financier (et 4 collègues) » devient « Directeur financier (et plusieurs collègues) ».
2. **Note de l'arnaque n°2** : remplacer le passage sur les appels silencieux qui captent la voix par : « Un appel silencieux sert surtout à vérifier que votre numéro est actif. Raccrochez, ne rappelez pas. Votre voix, les escrocs la trouvent plutôt dans vos vidéos publiques. »
3. **Arnaque n°1, signal 1** : la photo de colis générée par IA n'est pas documentée. La remplacer par « Un message impeccable et un site copie conforme, fabriqués en masse par IA ».
4. **Slide « Ce que dit la loi »** : ajouter les montants de l'article 226-8-1 (**2 ans et 60 000 €, 3 ans et 75 000 € en ligne**). Mettre l'AI Act au présent : « Depuis le 2 août 2026, l'AI Act impose de signaler les deepfakes » ; ajouter l'interdiction des applis « nudify » au 2 décembre 2026. Lever le « ⚠️ à vérifier » sur les montants de l'article 226-8 (ils sont corrects). Rappeler que **l'escroquerie** elle-même est punie de 5 ans et 375 000 € (art. 313-1) **[à vérifier sur Légifrance]**.
5. **Ajouter** au minimum la carte A (faux conseiller bancaire), une slide « Si c'est trop tard » et une slide « Où signaler » (17Cyber, 33700, 3018, Pharos).
6. **Ton** : ajouter le message « ce n'est pas de la naïveté, c'est du travail de professionnels ; la honte profite aux escrocs ».
7. **Durées** : avec 2 à 3 cartes de plus selon le public, compter environ 18 min en demi-journée (déjà prévu) et garder 3 cartes en format 1 h, choisies avec `<Audience>`.

## 7. Points ouverts à trancher par le porteur de projet

- Étendre les canaux de `ScamCard` (`web`, `qr`, `email`, `whatsapp`) ? C'est une petite modification du composant, qui relève d'un plan validé.
- Créer un module séparé « Arnaques à l'IA » (format demi-journée ou journée), plutôt que d'alourdir le module 07 ?
- Atelier 08 : passer le plan A à la voix du formateur ? Exclure le clonage de volontaires pour le public `jeunes` ? Je recommande oui aux deux.
- Cohérence avec `09-fact-check.md` : vérifier que les corrections ci-dessus ne contredisent pas l'analyse de fact-check existante.

---

## Sources principales (par ordre d'apparition, avec date)

- Cybermalveillance.gouv.fr, *Rapport d'activité 2025*, 26/03/2026 : https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/rapport-activite-2025
- Cybermalveillance.gouv.fr, *Top 10 des cybermalveillances des particuliers en 2025*, 22/04/2026 : https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/top-10-cybermalveillances-particuliers-2025
- Banque de France, *Rapport de l'OSMP 2025*, 09/09/2026 : https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-de-lobservatoire-de-la-securite-des-moyens-de-paiement-2025
- Hogan Lovells, *France prohibits non-consensual deep fakes*, 15/07/2024 : https://www.hlc.com/en/publications/france-prohibits-non-consensual-deep-fakes
- donneespersonnelles.fr, *Deepfakes, cadre juridique* : https://donneespersonnelles.fr/deepfakes-cadre-juridique
- Gibson Dunn, *EU AI Act Omnibus Agreement*, 27/05/2026 : https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/
- Usercentrics, *Digital Omnibus now in force* (2026) : https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/
- SCMP, *Arup confirmed victim of HK$200 million deepfake scam*, 17/05/2024 : https://scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe
- Dezeen, 17/05/2024 : https://www.dezeen.com/2024/05/17/arup-victim-deepfake-video-scam/
- DGCCRF, *Le 33 700 facilite le signalement*, 07/05/2024 : https://economie.gouv.fr/dgccrf/actualites/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros
- McAfee, *Artificial Imposters*, mai 2023 : https://www.mcafee.com/blogs/privacy-identity-protection/artificial-imposters-cybercriminals-turn-to-ai-voice-cloning-for-a-new-breed-of-scam/
- Siècle Digital, *Appels frauduleux : l'Arcep alerte*, 16/02/2026 : https://siecledigital.fr/2026/02/16/appels-frauduleux-larcep-alerte-sur-une-explosion-des-signalements/
- Arcep, communiqué du 29/01/2026 : https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/protection-des-consommateurs-290126.html
- Club des juristes, *Démarchage téléphonique : consentement préalable au 11 août 2026* : https://www.leclubdesjuristes.com/en-bref/demarchage-telephonique-le-consentement-prealable-devient-obligatoire-a-partir-du-11-aout-2026-17147/
- DGCCRF, *Règles du démarchage téléphonique*, 27/07/2026 : https://economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises
- Siècle Digital (Grok), 05/01/2026 et 15/01/2026 : https://siecledigital.fr/2026/01/05/grok-au-coeur-dun-scandale-de-deepfakes-sur-x/ et https://siecledigital.fr/2026/01/15/deepfakes-de-grok-larcom-appelle-les-victimes-a-agir/
- La Libre, *La Commission européenne lance une enquête sur Grok*, 26/01/2026 : https://www.lalibre.be/international/europe/2026/01/26/la-commission-europeenne-lance-une-enquete-sur-grok-leurope-ne-tolerera-pas-les-comportements-insenses-KY6DDBNNIBGE5CFEMLNQDKYMUI/
- Heiding, Schneier et al., *Evaluating LLMs' Ability to Automate Spear Phishing*, arXiv 12/2024, publié en 06/2026 : https://arxiv.org/abs/2412.00586
- FBI IC3 2025 (synthèses) : https://spycloud.com/blog/fbi-internet-crime-report-2025/ ; https://blog.barracuda.com/2026/05/26/cybercrime-losses-2025-fbi-ic3-report
- FTC, *Imposter scams 2025*, juin 2026 : https://ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025
- Spokesman-Review (FTC, 15,9 Md$), 03/04/2026 : https://www.spokesman.com/stories/2026/apr/03/americans-lost-a-record-159-billion-to-scams-in-20
- FTC Data Spotlight, *Gamified job scams*, 12/2024 : https://ftc.gov/news-events/data-visualizations/data-spotlight/2024/12/paying-get-paid-gamified-job-scams-drive-record-losses
- Interpol, *Global Financial Fraud Threat Assessment*, 16/03/2026 : https://www.interpol.int/en/News-and-Events/News/2026/INTERPOL-report-warns-of-increasingly-sophisticated-global-financial-fraud-threat
- Europol IOCTA 2025 (synthèse), 06/2025 : https://www.biometricupdate.com/202506/europol-iocta-cybercrime-report-reveals-growing-use-of-ai-models-and-data-theft
- Sumsub, communiqué, 25/11/2025 : https://tools.prnewswire.com/en-us/live/20813/release/20251125EN32903
- Pindrop : https://pindrop.com/article/deepfake-fraud-could-surge/
- Hiya, 25/02/2025 : https://www.hiya.com/fr/newsroom/press-releases/ai-deepfake-fraud-calls-dominate-q4-scams-costing-consumers-millions
- Fox 13 (Sharon Brightwell), 07/2025 : https://fox13news.com/news/dover-woman-loses-15k-after-scammers-used-artificial-intelligence-impersonate-daughter
- Économie Matin (Banque de France, deepfake du gouverneur), 04/2026 : https://www.economiematin.fr/?p=219581
- OCDE AI Incidents Monitor, 27/04/2026 et 04/05/2026 : https://oecd.ai/en/incidents/2026-04-27-e5fe ; https://oecd.ai/en/incidents/2026-05-04-1797
- Selectra (liste AMF du 19/10/2026) : https://selectra.info/telecom/actualites/marche/amf-crypto-faux-article-liste-19-octobre
- Euronews (faux Brad Pitt), 16/01/2025 : https://fr.euronews.com/2025/01/16/brad-pitt-repond-a-la-francaise-escroquee-par-des-images-generees-par-lia
- Decrypt (ONUDC, pertes 2025), 2026 : https://decrypt.co/374140/southeast-asian-scam-networks-cost-victims-up-to-114b-in-a-year-un
- e-Enfance / 3018, *Observatoire*, 08/07/2026 : https://e-enfance.org/en/the-enfance-3018-association-digital-violence-observatory-report/
- NCMEC, *First look at 2025 data*, 2026 : https://www.missingkids.org/blog/2026/the-work-never-stops-first-look-at-ncmecs-2025-data
- Journal du Geek (DGCCRF, 80 sites), 09/09/2025 : https://www.journaldugeek.com/2025/09/09/voici-la-liste-des-80-sites-internet-frauduleux-bloques-en-france-en-2025/
- Que Choisir, faux sites artisanaux : https://www.quechoisir.org/actualite-bijoux-vendus-a-prix-casses-l-arnaque-des-faux-sites-artisanaux-n173090/
- Malwarebytes, *20 000 fausses boutiques*, 03/2026 : https://www.malwarebytes.com/fr/blog/scams/2026/03/inside-a-network-of-20000-fake-shops
- Fortune (Ferrari), 27/07/2024 : https://fortune.com/2024/07/27/ferrari-deepfake-attempt-scammer-security-question-ceo-benedetto-vigna-cybersecurity-ai/
- Euronews (Crosetto), 10/02/2025 : https://www.euronews.com/2025/02/10/scammers-clone-italian-defence-ministers-voice-with-ai-in-ransom-scheme
- L'Automobiliste (QR codes à Marseille), 17/04/2025 : https://lautomobiliste.fr/17/04/2025/stationnement-arnaque-qr-code/
- The Hacker News (Noodlophile), 05/2025 : https://thehackernews.com/2025/05/fake-ai-tools-used-to-spread.html
- Gendarmerie nationale, *17Cyber*, 2024 et 2026 : https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2024/cybercriminalite-le-ministre-delegue-nicolas-daragon-annonce-le-lancement-de-la-plateforme-17cyber ; https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2026/17cyber-le-reflexe-cyber-pour-tous
- ElevenLabs, *Prohibited Use Policy* et *Terms of Use*, 09/10/2026 : https://elevenlabs.io/use-policy ; https://elevenlabs.io/terms-of-use
- Consumer Reports, *AI voice cloning assessment*, 03/2025 : https://innovation.consumerreports.org/new-report-do-these-6-ai-voice-cloning-companies-do-enough-to-prevent-misuse/

> **Limites de cette recherche** : Légifrance n'était pas accessible directement ; les montants des articles 226-8 et 226-8-1 sont recoupés par deux sources juridiques concordantes. Le numéro du règlement omnibus (2026/1744) et ses dates, les chiffres Sumsub par pays et les montants ONUDC viennent de sources secondaires. La page d'accueil de l'ANSSI et celles de la CNIL n'apportaient pas de chiffre spécifique aux arnaques grand public : l'ANSSI traite surtout de la menace contre les organisations.
