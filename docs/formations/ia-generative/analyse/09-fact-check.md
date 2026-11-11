# Fact-check — « Comprendre l'IA générative sans jargon »

> Date de vérification : **11 novembre 2026**. Périmètre : les 16 modules `content/formations/ia-generative/modules/*.mdx` (slides + notes).
> Méthode : recherche web et sources primaires quand elles sont accessibles. Aucun fichier MDX n'a été modifié : ce rapport **propose** des corrections.

**Légende** : ✅ exact · ⚠️ à nuancer / préciser · ❌ faux · 🕰️ obsolète en novembre 2026

---

## 0. Synthèse

| Priorité | Fichier | Problème | Verdict |
|---|---|---|---|
| 1 | `04-ce-qu-elle-fait-bien.mdx` (démo 3) | **Sora n'existe plus** : appli et web fermés le 26 avril 2026, API le 24 septembre 2026 | 🕰️❌ |
| 2 | `09-impact-emploi.mdx` (Stat 48 %) | Source mal libellée : c'est le **Baromètre du numérique édition 2026** (publié le 9 février 2026, terrain juin 2025), pas « 2025 » | ❌ (libellé) |
| 3 | `02-cest-quoi-l-ia.mdx` | **DALL·E** retiré (API le 12 mai 2026, remplacé par GPT Image / « ChatGPT Images ») | 🕰️ |
| 4 | `06-ou-elle-se-trompe.mdx` + `04` (démo 2) | Indices « mains, doigts, texte illisible » : les générateurs de 2026 les maîtrisent largement | 🕰️ |
| 5 | `05-ce-qu-elle-rend-possible.mdx` (MASAI) | Les résultats finaux « annoncés en 2026 » **sont publiés** (The Lancet, janvier-février 2026) | 🕰️ |
| 6 | `07-prevention.mdx` (AIE) | Chiffres 2024 dépassés : l'AIE donne **485 TWh en 2025 (+17 %)** | 🕰️ |
| 7 | `07-prevention.mdx` (AI Act) | L'obligation d'étiquetage des deepfakes (art. 50) **s'applique depuis le 2 août 2026** : à dire au présent | 🕰️ |
| 8 | `07-prevention.mdx` (voix clonée) | « Appels silencieux pour vous faire dire "Oui ?" » : aucun cas documenté de clonage par ce biais | ⚠️ |
| 9 | `07-prevention.mdx` (Arup) | « et 4 collègues » : nombre non documenté par les sources | ⚠️ |
| 10 | `03-comment-ca-marche.mdx` (Embeddings) | Incohérence interne : la note dit « on l'aplatit sur 2 » alors que la slide est en 3D | ⚠️ |

Points **confirmés** à retirer de la liste « à valider » de `docs/PROGRESS.md` : Mata v. Avianca ✅, montants loi SREN ✅, Arup ✅ (hors « 4 collègues »), AIE 2025 ✅ (mais à actualiser), Google 0,24 Wh ✅, Mistral 1,14 g ✅, WEF 170 M / 92 M ✅, ChatGPT 100 M en 2 mois ✅, MASAI 2025 ✅, Kranzberg ✅.

---

## 1. Inventaire détaillé, module par module

### 01 — Accroche

| Extrait | Verdict | Source | Correction proposée |
|---|---|---|---|
| « Matthéo Lecarpentier — Consultant en innovation & IA chez onepoint » | — | Non vérifiable en ligne par moi : à valider par le porteur (déjà noté ⚠️) | — |

Aucune autre affirmation factuelle.

### 02 — C'est quoi, l'IA ?

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| GPS : l'IA prévoit le trafic et l'heure d'arrivée (Google Maps × DeepMind, 2020) | ✅ | DeepMind, « Traffic prediction with advanced Graph Neural Networks », sept. 2020 — https://deepmind.google/discover/blog/traffic-prediction-with-advanced-graph-neural-networks/ | — |
| Gmail filtre avec TensorFlow (2019) | ✅ | Google Cloud / Gmail, fév. 2019 (100 M de spams supplémentaires bloqués par jour) | — |
| Face ID s'appuie sur des réseaux de neurones | ✅ | Apple, *Platform Security Guide* (section Face ID) — https://support.apple.com/guide/security/ | — |
| Google Traduction utilise des réseaux de neurones depuis 2016 | ✅ | Google, « A Neural Network for Machine Translation, at Production Scale », sept. 2016 (GNMT) | — |
| Exemples d'IA génératives : « ChatGPT, Le Chat, Gemini, Claude, Copilot ; Midjourney ou DALL·E pour les images » | 🕰️ | DALL·E 3 retiré de l'API le 12 mai 2026 ; dans ChatGPT, remplacé dès mars 2025 par la génération native, puis par **GPT Image 2 / « ChatGPT Images »** (avril 2026) — https://en.wikipedia.org/wiki/GPT_Image , https://en.wikipedia.org/wiki/DALL-E | « … ; Midjourney, ChatGPT Images (OpenAI) ou Gemini (Google, dit « Nano Banana ») pour les images. » |
| Timeline : « 1956 — Le terme "intelligence artificielle" naît lors d'une conférence à Dartmouth » | ⚠️ | Le terme apparaît dans la **proposition** de McCarthy, Minsky, Rochester et Shannon datée du **31 août 1955** ; l'atelier a lieu à l'été 1956. Formulation courante acceptable. — http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf | « 1956 — L'atelier de Dartmouth (États-Unis) lance l'"intelligence artificielle" comme discipline. » |
| « 1997 — Deep Blue, d'IBM, bat Garry Kasparov » | ✅ | IBM, 11 mai 1997 — https://www.ibm.com/history/deep-blue | — |
| « 2016 — AlphaGo bat l'un des meilleurs joueurs de go au monde » | ✅ | Lee Sedol, 4-1, mars 2016 — https://deepmind.google/research/breakthroughs/alphago/ | Possible d'ajouter le nom : « … bat Lee Sedol, l'un des meilleurs joueurs… » |
| « 2022 — ChatGPT est ouvert au grand public, fin novembre » | ✅ | OpenAI, 30 nov. 2022 — https://openai.com/index/chatgpt/ | — |
| Stat « 2 mois pour atteindre 100 millions d'utilisateurs » (UBS, Reuters, fév. 2023) | ✅ (+ précision) | Reuters, 1er fév. 2023 : « 100 millions d'utilisateurs **actifs mensuels** » en janvier, estimation UBS à partir de Similarweb — https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/ | Label : « … 100 millions d'utilisateurs mensuels. » → retirer `draft`. |
| Notes : « environ 9 mois à TikTok et plus de 2 ans à Instagram » | ✅ | Même article Reuters (données Sensor Tower) : TikTok ~9 mois, Instagram 2 ans et demi | « … et 2 ans et demi à Instagram. » |
| 🕰️ Contexte d'usage (absent, mais attendu par le public en 2026) | 🕰️ | OpenAI, fév. 2026 : **900 millions d'utilisateurs hebdomadaires** — https://searchengineland.com/chatgpt-900-million-weekly-active-users-470492 (le chiffre « 1 milliard » circulant depuis l'été 2026 n'est pas confirmé par une annonce primaire d'OpenAI) | Ajouter en note : « Début 2026, OpenAI revendique 900 millions d'utilisateurs **chaque semaine**. » |

### 03 — Comment ça marche

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| NextWord « canapé 41 % … » présentés comme illustratifs | ✅ | Explicitement illustratif | — |
| *roi − homme + femme ≈ reine*, Word2vec, Google, 2013 | ✅ | Mikolov et al., « Efficient Estimation of Word Representations in Vector Space », 2013 — https://arxiv.org/abs/1301.3781 ; « Linguistic Regularities… », NAACL 2013 | — |
| *Paris − France + Italie ≈ Rome* | ✅ | Mikolov et al., « Distributed Representations of Words and Phrases », 2013 (exemples pays-capitales) — https://arxiv.org/abs/1310.4546 | — |
| « des centaines, voire des milliers de dimensions ; **on l'aplatit ici sur 2** » | ⚠️ incohérence | La slide est un composant **Embeddings3D** (« en plein écran et en 3D ») | « … on l'aplatit ici sur 3 dimensions pour la rendre visible. » |
| « Des humains notent les réponses pour la rendre utile et polie » | ✅ | RLHF : Ouyang et al., InstructGPT, 2022 — https://arxiv.org/abs/2203.02155 | — |
| « Elle a une date de fin d'apprentissage : elle ne connaît pas l'actualité, sauf si on la connecte à internet » | ⚠️ 🕰️ | Vrai pour le modèle, mais en 2026 ChatGPT, Gemini, Le Chat, Claude, Copilot **cherchent sur le web par défaut** pour beaucoup de questions | « … sauf si elle va chercher sur internet — ce que font désormais la plupart des assistants, sans toujours le dire clairement. » |
| reCAPTCHA « inventé par Luis von Ahn, racheté par Google en 2009 », mots de livres et d'archives de journaux | ✅ | Google, annonce du rachat, 16 sept. 2009 (numérisation de Google Books et des archives du *New York Times*) — https://googleblog.blogspot.com/2009/09/teaching-computers-to-read-google.html ; von Ahn et al., *Science*, 2008 | — |
| « Les versions en images (numéros de rue, panneaux…) ont servi à la vision par ordinateur, par exemple pour les cartes » | ✅ (formulation prudente OK) | Google : reCAPTCHA « annote des images et construit des jeux de données d'apprentissage automatique » (page reCAPTCHA historique) ; numéros de rue Street View (2012-2014) | Préciser à l'oral que depuis reCAPTCHA v3 (2018) beaucoup de vérifications sont **invisibles** : les jeunes publics ont moins vu les grilles d'images. |
| Quiz « elle ne vérifie pas ce qu'elle écrit » | ⚠️ | Les modèles « à raisonnement » (o-series, Gemini Thinking, Claude…) relisent et corrigent parfois leur brouillon et vérifient via recherche web ; ils ne **garantissent** pas pour autant l'exactitude | « … mais rien ne garantit qu'elle vérifie ce qu'elle écrit. » |
| Expert : tokens, température, contexte « au-delà, il oublie » | ✅ | Notions standard ; contextes de 200 k à 1-2 M de tokens en 2026 | Ajouter : « aujourd'hui, l'équivalent de plusieurs livres ». |

### 04 — Ce qu'elle fait bien

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| Hub « Vidéo : générer un clip réaliste » ; « une phrase → un clip vidéo de quelques secondes » | ✅ (sous-estimé) | Google Veo 3 (mai 2025) génère **image + son synchronisé (dialogues, bruitages)** — https://deepmind.google/models/veo/ | « une phrase → un clip vidéo **avec le son et les voix** » |
| Hub « Musique : une chanson complète, paroles et musique » | ✅ | Suno, Udio (2024-2026) | — |
| Démo 2 : outils « ChatGPT ou Gemini, Le Chat, Midjourney, Adobe Firefly » | ✅ | Tous actifs en nov. 2026 | Ajouter le nom grand public « Nano Banana » (Gemini) que la salle peut connaître. |
| Démo 2 : « Faire remarquer les défauts : mains, textes illisibles, reflets incohérents » | 🕰️ | GPT Image 2 (avril 2026), Gemini « Nano Banana Pro » (nov. 2025) rendent du texte lisible et des mains correctes dans la grande majorité des cas | « Faire remarquer les défauts **s'il y en a** — de plus en plus rares : c'est justement pour ça qu'on ne peut plus se fier à l'œil. » |
| Démo 3 : « Outils possibles : **Sora (OpenAI)**, Veo (Google), Runway, Kling » | ❌🕰️ | OpenAI a annoncé l'arrêt de Sora le 24 mars 2026 ; appli/web fermés le **26 avril 2026**, API le **24 septembre 2026** — https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation ; https://techcrunch.com/2026/03/24/openais-sora-was-the-creepiest-app-on-your-phone-now-its-shutting-down/ | « Outils possibles : Veo (Google, via Gemini ou Flow), Kling, Runway, Midjourney (vidéo). » Bonus anecdote : « Même OpenAI a fermé Sora en 2026, six mois après le lancement de son appli : ces outils vont et viennent. » |
| « en 2022, cela semblait impossible » | ✅ | — | — |

### 05 — Ce qu'elle rend possible

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| Stat « +29 % de cancers détectés … 44 % de lecture en moins », MASAI, 105 934 femmes, *Lancet Digital Health*, 2025 | ✅ | Hernström et al., *Lancet Digital Health*, fév. 2025 : 338 vs 262 cancers (+29 %), charge −44 %, faux positifs inchangés — https://www.thelancet.com/journals/landig/article/PIIS2589-7500(24)00267-X/fulltext | Retirer `draft`. |
| « +24 % de cancers invasifs à un stade précoce » | ✅ | Même article : ratio 1,24 pour les cancers invasifs (gain surtout sur petits cancers sans atteinte ganglionnaire) | — |
| « Résultats intermédiaires (Lancet Oncology, 2023) : +20 % » | ✅ | Lång et al., *Lancet Oncology*, août 2023 | — |
| « Résultats finaux **annoncés en 2026** : moins de cancers d'intervalle » | 🕰️ | Publiés dans *The Lancet* (début 2026) : 1,55 vs 1,76 cancers d'intervalle pour 1 000 (−12 %, non-infériorité démontrée ; différence absolue non significative), −16 % d'invasifs, −27 % de sous-types agressifs (chiffre fabricant) — https://ascopost.com/news/february-2026/randomized-trial-shows-ai-supported-mammography-improves-sensitivity-and-lowers-interval-cancer-rate/ | « Résultats finaux (*The Lancet*, 2026) : l'IA fait **au moins aussi bien** que deux radiologues, avec environ 12 % de cancers d'intervalle en moins — un écart encore trop faible pour être certain. » |
| AlphaFold : « plus de 200 millions de protéines. Prix Nobel de chimie 2024 » | ✅ | AlphaFold DB (~214 M structures) — https://alphafold.ebi.ac.uk ; Nobel 2024 : moitié David Baker, moitié Hassabis & Jumper — https://www.nobelprize.org/prizes/chemistry/2024/summary/ | — |
| Halicine, MIT, *Cell*, 2020 | ✅ | Stokes et al., *Cell*, 20 fév. 2020 — https://doi.org/10.1016/j.cell.2020.01.021 | — |
| Be My Eyes intègre une IA de description depuis 2023 | ✅ | « Be My AI » (GPT-4), annoncé mars 2023, ouvert sept. 2023 — https://www.bemyeyes.com/blog | — |
| Météo : GraphCast, *Science*, 2023 — « 10 jours plus vite et souvent mieux » | ✅ (à actualiser) | Lam et al., *Science*, nov. 2023 (meilleur que HRES sur 90 % des cibles, en < 1 min) ; **depuis le 25 fév. 2025, le Centre européen (ECMWF) utilise en opérationnel son modèle d'IA AIFS** — https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwf-ai-forecasts-become-operational | Ajouter en note : « Depuis 2025, le Centre européen de prévision météo utilise officiellement un modèle d'IA. » |
| NLLB, Meta, 2022, 200 langues | ✅ | Meta AI, juil. 2022 ; *Nature*, juin 2024 — https://ai.meta.com/research/no-language-left-behind/ | — |
| Voix de synthèse pour malades de Charcot | ✅ | ex. ElevenLabs Impact Program / Bridging Voice (2024) ; Apple « Voix personnelle » (2023) | — |

### 06 — Où elle se trompe

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| *Mata contre Avianca* : 2023, New York, avocat, jurisprudences inventées par ChatGPT, sanctionné | ✅ (+ précisions) | Ordonnance du juge P. Kevin Castel (tribunal fédéral SDNY), 22 juin 2023 : **six** décisions inventées ; amende de **5 000 $** solidaire pour Steven Schwartz, Peter LoDuca et leur cabinet Levidow, Levidow & Oberman, plus obligation d'écrire aux juges faussement cités — https://www.lawnext.com/2023/06/court-imposes-sanctions-on-lawyers-who-filed-bogus-cases-after-relying-on-chatgpt-for-legal-research.html | « En 2023, devant un tribunal fédéral de New York, deux avocats ont cité **six jugements inventés par ChatGPT** (affaire *Mata contre Avianca*). Ils ont été condamnés à 5 000 dollars d'amende. » Retirer le ⚠️. Possible d'ajouter : depuis, des centaines de cas similaires recensés dans le monde, y compris en France. |
| « Elle peut se tromper… sans jamais douter » | ⚠️ | Les assistants 2026 expriment parfois une incertitude ou refusent ; mais l'assurance reste la norme sur les erreurs | Garder la formule (pédagogique), nuancer à l'oral : « …et quand elle doute, elle ne le dit pas toujours. » |
| Biais : image d'« un PDG » → homme d'âge mûr en costume | ✅ | Bloomberg, « Humans are biased. Generative AI is even worse », 2023 (Stable Diffusion) — https://www.bloomberg.com/graphics/2023-generative-ai-bias/ | — |
| Traduction « doctor » → « médecin », « nurse » → « infirmière » | ⚠️ | L'exemple est faible : « médecin » est épicène dans l'usage. L'exemple classique est le turc (pronom neutre « o ») : « o bir doktor » → « il est médecin », « o bir hemşire » → « elle est infirmière ». Google affiche les deux genres pour certaines langues depuis 2018 | « Traduire « The doctor and the nurse are tired » : on obtient souvent « le médecin et **l'infirmière** sont fatigués », alors que rien n'indique le genre. » |
| « Ce qu'elle ne fait pas (seule) : compter et calculer de façon toujours fiable » | ⚠️ | Les modèles à raisonnement et l'appel à un outil de calcul ont fortement réduit ces erreurs ; « toujours » reste juste | OK en l'état ; à l'oral : « elle s'est beaucoup améliorée, mais elle peut encore se tromper sur un simple comptage ». |
| « Connaître l'actualité (sans accès à internet) » | ✅ | Voir module 03 | — |
| Textes « IA » générés par Claude ; Verlaine « Chanson d'automne » 1866 ; Baudelaire « L'Albatros », *Les Fleurs du mal*, 1861 | ✅ | « Chanson d'automne » publiée dans *Poèmes saturniens* (1866) ; « L'Albatros » ajouté dans la **2ᵉ édition** des *Fleurs du mal* (1861) | — |
| Quiz photo : indices « mains et doigts, texte en arrière-plan, reflets, oreilles et bijoux » | 🕰️ | Générateurs 2026 (GPT Image 2, Nano Banana Pro, Midjourney v7) : ces défauts sont devenus rares | « Générée. Les anciens indices (mains, texte, reflets) marchent de moins en moins : le seul réflexe fiable, c'est la source. » |
| Pape en doudoune, mars 2023, Midjourney | ✅ | Créée par Pablo Xavier avec Midjourney v5, 24 mars 2023 — https://www.buzzfeednews.com/article/chrisstokelwalker/pope-puffy-jacket-ai-midjourney-image-creator-interview | — |
| Fausse explosion du Pentagone, 22 mai 2023, brève baisse de la Bourse | ✅ | Reuters / AP, 22 mai 2023 (S&P 500 −0,3 % pendant quelques minutes) | — |
| « dans quelques mois, ces indices seront encore moins fiables » | 🕰️ | C'est déjà le cas | « Ces indices sont déjà presque dépassés. » |

### 07 — Prévention

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| « 1,5 % de l'électricité mondiale consommée par les data centers en 2024 (415 TWh) » | ✅ puis 🕰️ | AIE, *Energy and AI*, avril 2025 — https://www.iea.org/reports/energy-and-ai/executive-summary . **Mise à jour AIE 2026** (*Key Questions on Energy and AI*) : **485 TWh en 2025, +17 %** en un an ; data centers dédiés à l'IA **+50 %** — https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions | Stat : value « +17 % » ; label « de consommation d'électricité des data centers en un an (2025), et +50 % pour ceux dédiés à l'IA. » ; source « Agence internationale de l'énergie, 2026 ». |
| « × 2 d'ici 2030 : environ 945 TWh, un peu plus que la consommation du Japon » | ✅ (à actualiser) | AIE 2025 ; projection 2026 : **~950 TWh en 2030**, ~3 % de la demande mondiale | « × 2 d'ici 2030 : environ 950 TWh, plus que toute la consommation électrique du Japon. » |
| « L'IA est le premier moteur de cette croissance, selon l'AIE » | ✅ | AIE 2025 | — |
| Google Gemini : 0,24 Wh, 0,26 mL, « moins de 9 secondes de télévision » (août 2025) | ✅ | Google Cloud blog + arXiv 2508.15734, 21 août 2025 — https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference ; chiffres non vérifiés par un tiers (Google le précise) | Ajouter en note : « chiffres publiés par Google lui-même, non audités ». |
| Mistral : 1,14 g CO₂ et 45 mL d'eau pour une réponse d'une page, fabrication incluse (juillet 2025) | ✅ (+ précision) | Mistral AI, 22 juil. 2025 : réponse de **~400 tokens** (« une page »), **1,14 g CO₂e** — https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai | « environ 1,14 g d'équivalent CO₂ … » |
| « Mistral Large 2, environ 20 000 tonnes de CO₂ sur 18 mois (même source) » | ✅ (+ précision) | Même source : **20,4 kt CO₂e** et 281 000 m³ d'eau, au bout de 18 mois d'usage (entraînement + utilisation) | « … environ 20 000 tonnes d'équivalent CO₂ et 281 000 m³ d'eau, entraînement et 18 mois d'utilisation compris. » |
| Partenaires « Carbone 4 et l'ADEME » | ✅ | Carbone 4 — https://www.carbone4.com/en/ia-generative-mission-mistral-ai | — |
| « Une image ou une vidéo coûte bien plus qu'un texte » | ✅ | Luccioni et al., « Power Hungry Processing », 2023 — https://arxiv.org/abs/2311.16863 | — |
| « Ce que vous tapez peut être conservé, et parfois servir à entraîner les modèles » | ✅ | Ex. : depuis sept.-oct. 2025, Anthropic entraîne sur les conversations grand public sauf refus ; OpenAI et Google : option d'exclusion dans les réglages | — |
| « Des milliers de personnes trient et annotent… souvent mal payées » | ✅ | TIME, 18 janv. 2023 : annotateurs kényans payés < 2 $/h pour OpenAI — https://time.com/6247678/openai-chatgpt-kenya-workers/ | « Des **centaines de milliers** de personnes… » serait plus juste mais « des milliers » n'est pas faux. |
| 33700, signalement gratuit des SMS indésirables | ✅ | https://www.33700.fr | — |
| Voix « clonée à partir de quelques secondes d'enregistrement » | ✅ | Microsoft VALL-E (3 s, 2023) ; FBI PSA I-120324 (déc. 2024) ; Axios, mars 2025 | — |
| « des appels où personne ne parle, pour vous faire dire "Allô ? Oui ?" » | ⚠️ | L'arnaque « dites oui » est **non prouvée** (Snopes : *unproven* ; aucun cas documenté de clonage par ce biais). Les appels silencieux servent surtout à **vérifier qu'un numéro est actif** (numérotation automatique). — https://scambusters.org/?p=13554 , https://www.welivesecurity.com/2017/04/26/scam-calls-can-hear-mother/ | « … ou des **appels silencieux**, qui servent surtout à vérifier que votre numéro est actif. Réflexe : face à un appel silencieux, raccrocher. » |
| Arup : visio deepfake, ~25 M$ (200 M HK$), 15 opérations, Hong Kong, janvier 2024, confirmé en mai 2024 | ✅ | SCMP, 17 mai 2024 — https://www.scmp.com/news/hong-kong/law-and-crime/article/3263151/uk-multinational-arup-confirmed-victim-hk200-million-deepfake-scam-used-digital-version-cfo-dupe ; CNN, 16 mai 2024 | — |
| `from="Directeur financier (et 4 collègues)"` | ⚠️ | Les sources disent « le directeur financier **et d'autres collègues** » (« plusieurs »), sans nombre précis | `from="Directeur financier (et plusieurs collègues)"` |
| « L'employé avait d'abord douté » ; « deepfakes fabriqués à partir de vidéos publiques » | ✅ | Police de Hong Kong (fév. 2024) : soupçon initial de *phishing* ; deepfakes créés à partir de vidéos et audios existants en ligne | — |
| Loi SREN du 21 mai 2024, art. 226-8 et 226-8-1 du Code pénal | ✅ | Loi n° 2024-449 du 21 mai 2024 (art. 15 et 21) — https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049563368 | — |
| « Jusqu'à 1 an de prison et 15 000 € d'amende, 2 ans et 45 000 € si c'est diffusé en ligne » | ✅ | Art. 226-8 C. pén. (peine de base inchangée 1 an / 15 000 € ; aggravation en ligne 2 ans / 45 000 €, art. 15 loi SREN) | Retirer le ⚠️ « à vérifier sur Légifrance ». |
| « Les deepfakes sexuels : punis plus lourdement, même s'ils sont présentés comme des trucages » | ✅ | Art. 226-8-1 : **2 ans et 60 000 €**, **3 ans et 75 000 €** en ligne ; pas de condition d'absence de mention | Possible de chiffrer : « Jusqu'à 3 ans de prison et 75 000 € d'amende, même s'ils sont présentés comme des trucages. » |
| « En Europe, l'AI Act **impose aussi** d'indiquer qu'un contenu a été généré par IA » | ✅ 🕰️ (à mettre à jour) | Règlement (UE) 2024/1689, art. 50 : applicable depuis le **2 août 2026** (étiquetage des deepfakes par ceux qui les diffusent ; marquage technique par les fournisseurs, avec un délai de grâce jusqu'au 2 déc. 2026 pour les systèmes déjà sur le marché, selon l'omnibus numérique — statut à confirmer au JOUE) — https://eur-lex.europa.eu/eli/reg/2024/1689/oj ; https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/ | « En Europe, depuis le 2 août 2026, l'AI Act oblige à signaler clairement un deepfake. » |

### 08 — Atelier deepfake

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| ElevenLabs « ou équivalent » ; « 30 secondes à 1 minute » d'enregistrement | ✅ | ElevenLabs Instant Voice Cloning : ~1 min recommandée — https://elevenlabs.io/docs | — |
| « Quelques secondes de voix en ligne suffisent » | ✅ | Voir module 07 | — |
| « Un mot de passe familial déjoue **la plupart** des arnaques à la voix » | ⚠️ | Recommandé par le FBI (PSA déc. 2024) ; « la plupart » n'est pas mesuré | « Un mot de passe familial est l'une des parades les plus simples et efficaces (recommandée par le FBI). » |

### 09 — Impact emploi

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| Stat « 48 % des Français ont déjà utilisé une IA générative en 2025. 20 % deux ans plus tôt » | ✅ chiffre / ❌ libellé | **Baromètre du numérique, édition 2026** (Crédoc pour Arcep, Arcom, CGE, ANCT), publié le **9 fév. 2026**, terrain juin 2025, 4 145 personnes de **12 ans et plus** ; 48 % d'utilisateurs (33 % en 2024, 20 % en 2023) — https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html ; https://www.credoc.fr/publications/barometre-du-numerique-2026-rapport | label : « des Français de 12 ans et plus utilisent l'IA générative (2025). Ils n'étaient que 20 % deux ans plus tôt. » ; source : « Crédoc, Baromètre du numérique 2026 (Arcep, Arcom, CGE, ANCT) ». Retirer `draft`. |
| Notes : « 39 % (Ifop, usage personnel, mars 2025) » | ✅ (+ précision) | Ifop, 18-19 mars 2025, 1 100 adultes : 39 % l'utilisent à titre personnel (25 % en 2024, 16 % en 2023) — https://www.cbnews.fr/etudes/ia-generative-est-adoptee-au-moins-quatre-francais-dix . À la même date, Ifop pour Talan donnait **45 %** | Bon exemple pédagogique ; ajouter : « et 45 % pour un autre sondage Ifop du même mois ! » |
| WEF : 92 M d'emplois supprimés, 170 M créés d'ici 2030 ; enquête > 1 000 entreprises ; toutes transformations confondues | ✅ | WEF, *Future of Jobs Report 2025*, 8 janv. 2025 (1 000+ employeurs, 14 M de salariés, 55 économies ; solde +78 M ; 22 % des emplois bouleversés) — https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/ | Retirer `draft`. Rapport bisannuel : reste l'édition de référence en nov. 2026. |
| « L'IA remplace rarement un métier entier, elle transforme des tâches » | ⚠️ 🕰️ | Toujours vrai pour les licenciements, mais les données 2025-2026 montrent un **effet réel sur l'embauche des jeunes** dans les métiers exposés (voir § 3) | Ajouter en note : « Premier effet mesuré : ce ne sont pas des licenciements, ce sont **moins d'embauches de débutants** dans les métiers les plus exposés. » |

### 10 à 15 — Bien l'utiliser, Récap, Miroir, Mise en action, Quiz, Avis

| Extrait | Verdict | Source | Correction proposée |
|---|---|---|---|
| 13 : « Outils gratuits : ChatGPT, Le Chat, Gemini, Claude, Copilot » | ✅ | Tous disposent d'une offre gratuite en nov. 2026 | — |
| 14, Q2 : « roi − homme + femme ≈ reine » | ✅ | Voir module 03 | — |
| 14, Q6 : « Une voix se clone avec quelques secondes d'enregistrement » | ✅ | Voir module 07 | — |
| 14, Q8 : « environ 170 millions créés pour 92 millions supprimés » | ✅ | WEF 2025 | — |
| 10 : « depuis le GPS, beaucoup ne savent plus lire une carte » | ✅ (analogie) | Dahmani & Bohbot, *Scientific Reports*, 2020 (usage du GPS associé à une moins bonne mémoire spatiale) | — |

### 16 — Ouverture : la citation de Kranzberg

| Extrait | Verdict | Source primaire | Correction proposée |
|---|---|---|---|
| « Une technologie n'est ni bonne, ni mauvaise, ni neutre. » — Melvin Kranzberg, historien des techniques, 1986 | ✅ (traduction à affiner) | **Première loi de Kranzberg** : « *Technology is neither good nor bad; nor is it neutral.* » — M. Kranzberg, « Technology and History: "Kranzberg's Laws" », *Technology and Culture*, vol. 27, n° 3, **juillet 1986**, p. 544-560 (discours présidentiel à la Society for the History of Technology, Dearborn, 19 oct. 1985) — https://www.jstor.org/stable/3105385 ; PDF : https://www.cs.ucdavis.edu/~koehl/Teaching/ECS188/PDF_files/Kranzberg.pdf | Plus fidèle (« technology » au sens général, et la rupture « ; nor is it neutral ») : « **La technologie n'est ni bonne ni mauvaise ; elle n'est pas neutre non plus.** » Attribution OK : « Melvin Kranzberg, historien des techniques, 1986 ». Sens à donner à l'oral : ses effets dépendent du contexte et de l'usage, et dépassent souvent son objectif initial — ce qui colle exactement à la question de la slide. |

---

## 2. Ce qui est daté en novembre 2026 (récapitulatif)

| Élément | Où | Statut nov. 2026 | Remplacement |
|---|---|---|---|
| **Sora (OpenAI)** | 04, démo 3 | Fermé (appli 26/04/2026, API 24/09/2026) | Veo (Google), Kling, Runway, Midjourney vidéo |
| **DALL·E** | 02 | Retiré (API 12/05/2026) | ChatGPT Images (GPT Image 2.x), Gemini « Nano Banana » |
| Indices visuels mains / texte | 04, 06 | Largement dépassés | Insister sur la vérification de la source |
| « Ne connaît pas l'actualité sauf si connectée » | 03, 06 | Les assistants cherchent sur le web par défaut | Nuance « elle peut chercher, mais pas toujours bien » |
| AIE 2024 (415 TWh) | 07 | Remplacé par 2025 : 485 TWh, +17 % | Voir module 07 |
| MASAI « résultats finaux annoncés en 2026 » | 05 | Publiés | Voir module 05 |
| AI Act « impose » | 07 | En application depuis le 2 août 2026 | Dire la date |
| Libellé « Baromètre du numérique 2025 » | 09 | Édition 2026 | Voir module 09 |
| Absence de chiffre d'usage mondial | 02 | 900 M d'utilisateurs hebdomadaires de ChatGPT (fév. 2026) | Ajout optionnel |
| Emploi : seul le WEF 2025 (projection) | 09 | Premières **mesures** d'impact disponibles (Stanford, HEC/Banque de France) | Voir § 3 |

---

## 3. Chiffres récents (2025-2026) qui donneraient plus d'impact

| # | Chiffre | Source primaire | Où l'utiliser | Texte prêt à coller |
|---|---|---|---|---|
| 1 | **Plus d'un utilisateur sur trois** utilise l'IA générative **tous les jours** ; 85 % des 18-24 ans l'utilisent, 15 % des plus de 70 ans | Crédoc, Baromètre du numérique 2026 (9 fév. 2026) — https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/equipements-et-usages-du-numerique-090226.html | 09 (après le 48 %) ou 02 | « Plus d'un utilisateur sur trois s'en sert **tous les jours**. Chez les 18-24 ans, 85 % l'utilisent. » |
| 2 | L'IA générative a atteint ~50 % des Français **en 3 ans**, contre **7 ans** pour le smartphone | Même source | 02 (« Pourquoi on en parle autant ») | « Il a fallu 7 ans au smartphone pour toucher la moitié des Français. À l'IA générative, 3 ans. » |
| 3 | **73 %** des utilisateurs s'en servent pour chercher de l'information ; 68 % des 12-17 ans pour les devoirs | Même source | 03 (« elle ne sait rien ») ou 10 | « 73 % des utilisateurs s'en servent comme d'un moteur de recherche… alors qu'elle prédit, elle ne vérifie pas. » |
| 4 | **900 millions** de personnes utilisent ChatGPT **chaque semaine** (fév. 2026) | OpenAI, via Search Engine Land — https://searchengineland.com/chatgpt-900-million-weekly-active-users-470492 | 02 (après « 2 mois ») | « Trois ans plus tard : 900 millions d'utilisateurs chaque semaine. » |
| 5 | Hameçonnage : **1ʳᵉ menace** en France, **+70 %** de demandes d'assistance en 2025 (108 000) ; 504 000 demandes au total (+20 %) | Cybermalveillance.gouv.fr, rapport d'activité 2025 (mars 2026) — https://www.cybermalveillance.gouv.fr/medias/2026/03/RA_2025_Cybermalveillance_gouv_fr.pdf | 07 (intro arnaques) | « En 2025, les demandes d'aide pour hameçonnage ont bondi de 70 % en France. » |
| 6 | États-Unis : **20,9 Md$** de pertes déclarées à la cybercriminalité en 2025 (+26 %) ; plus de 60 ans : **7,7 Md$** (+59 %) ; 1ʳᵉ année de suivi de l'IA : 22 364 plaintes, 893 M$ | FBI IC3, *2025 Internet Crime Report* (avril 2026) — https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf | 07 (voix clonée, public seniors) | « Aux États-Unis, les plus de 60 ans ont perdu 7,7 milliards de dollars en arnaques en ligne en 2025 : +59 % en un an. » |
| 7 | France : chez les 21-29 ans, embauches en CDI **−28 %** dans les métiers les plus exposés à l'IA générative (contre −7,5 % pour les moins exposés), 2019-mars 2026 | HEC Paris (LIFT) / Banque de France, oct. 2026, données DARES — https://www.hec.edu/en/dare/tech-ai/private-french-firms-hire-fewer-young-workers-ai-exposed-jobs ; https://heclift.github.io/website/files/papers/LIFT_PolicyPaper_2026-02.pdf | 09 (après le WEF) | « En France, les jeunes sont déjà touchés : −28 % d'embauches en CDI chez les 21-29 ans dans les métiers les plus exposés. Pas de licenciements massifs : moins d'embauches de débutants. » |
| 8 | États-Unis : emploi des 22-25 ans dans les métiers les plus exposés **~16-19 % en dessous** de la tendance (données ADP), alors que les plus âgés continuent de progresser | Brynjolfsson, Chandar, Chen, « Canaries in the Coal Mine? », Stanford Digital Economy Lab (août 2025, mis à jour nov. 2025 ; tableau de bord 2026) — https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine/ | 09 (public jeunes / actifs) | « Aux États-Unis, l'emploi des 22-25 ans dans les métiers les plus exposés (développeurs, service client) a décroché d'environ 16 % par rapport aux autres. » |

⚠️ Pour 7 et 8 : études récentes, à présenter comme « premiers signaux » (une étude norvégienne ne trouve pas d'effet net) ; ne pas extrapoler au chômage.

---

## 4. Incohérences et points à signaler au porteur de projet

1. **`docs/PROGRESS.md`** : la ligne « Valider les chiffres à valider… Mata v. Avianca… loi SREN » peut être largement cochée (voir § 0), sous réserve d'appliquer les corrections ci-dessus.
2. **Module 03** : note « aplatie sur 2 » vs composant `Embeddings3D`.
3. **Module 05** : la note de séquence indique « Toutes les sources sont dans les notes : à valider » — après ce rapport, seules les mises à jour MASAI (finaux) et météo (AIFS) restent optionnelles.
4. **Module 09** : le module emploi s'ouvre sur un chiffre d'**adoption** (48 %), pas d'emploi ; cohérent pédagogiquement mais le titre de slide « En France » mériterait « Qui l'utilise ? ».
5. Les composants `<Stat … draft />` vérifiés ✅ peuvent perdre l'attribut `draft` : 02 (2 mois), 05 (MASAI), 09 (48 %, 92 M, 170 M). Ceux du module 07 (AIE) : à remplacer par les chiffres 2026 avant de retirer `draft`.
