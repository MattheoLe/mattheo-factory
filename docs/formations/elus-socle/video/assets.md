# Assets — teaser « Bienvenue dans la formation »

> **v2 (02/12/2026)** : le teaser est en POV et mélange motion design, captures de la plateforme et visuels IA réalistes. Les listes détaillées sont dans `storyboard.md` (plans IA-01 à IA-08, captures C-01 à C-06) et `prompts-ia.md` (prompts de génération). Les voix sont d'abord des voix Windows gratuites (brouillon), puis ElevenLabs. Les tableaux ci-dessous restent valables pour le motion, les icônes et l'audio ; la section « Images générées » est remplacée par `prompts-ia.md`.

Légende d'état : **À produire** (je le fabrique en code/SVG) · **À fournir** (par le formateur) · **À choisir** (décision ou sélection à faire) · **À générer** (image IA) · **Fait** (déjà dans le dépôt).
Règle : pas de bitmap pour les éléments de DA (CSS/SVG, voir `DA.md` §3). Aucune couleur en dur : tokens de `styles/tokens.css`.

## 1. Identité et DA
| Asset | Source | État |
|---|---|---|
| Logotype « Building things. » (SVG, « things » en dégradé, point orange) | Composant `Logotype` du site, à exporter en SVG | À produire (export depuis le dépôt) |
| Tokens couleurs, Poppins 800/600, Inter 400/500/600 | `styles/tokens.css`, polices du site (Google Fonts, licence OFL) | Fait (à embarquer dans Remotion) |
| Planches de référence `da-light.png`, `da-dark.png` | Dossier `docs/assets/` **vide** dans ce dépôt | À fournir |
| Halo, grille, courbes, arcs pointillés, point signal, étoile tech, capsules, cartes | Composants brand du site (`Halo`, `Grid`, `Lines`, `DottedArc`, `SignalDot`, `TechStar`, `Tag`) à porter en composants Remotion | À produire |
| Signature « J'explore. J'imagine. Je construis. » | `DA.md` | Fait |

## 2. Icônes et pictogrammes (SVG, trait fin, style cohérent)
| Asset | Scène | Source | État |
|---|---|---|---|
| Silhouette d'élu stylisée, points d'interrogation, bulles-capsules | 1 | Dessin SVG maison | À produire |
| Écran projeté, micro, bulle de parole, téléphone, barres de vote, main barrée | 2 | SVG maison | À produire |
| Soleil et lune, icônes chatbot / étincelle / engrenage, pastilles A B C D | 3 | SVG maison | À produire |
| Icônes texte, image, voix, musique, vidéo | 4 | SVG maison | À produire |
| Table de conseil, micro, minibus, cases à cocher, documents | 5 | SVG maison | À produire |
| Pupitre, cartes métiers, ondes dédoublées, étoiles | 6 | SVG maison | À produire |
| Calendrier, escalier N1/N2/N3, picto présentiel et visio | 7 | SVG maison | À produire |
| Jeu d'icônes libre de droits en secours (si le dessin maison ne suffit pas) | Bibliothèque d'icônes à licence libre | À choisir |

## 3. Écrans de plateforme et captures
La vidéo **ne montre pas de vraie capture d'outil d'IA** ni de données réelles : tout est redessiné en maquette, avec du texte manifestement fictif.
| Asset | Scène | Source | État |
|---|---|---|---|
| Maquette d'écran projeté (résumé, décisions, tâches) | 5 | Recréée en composants, texte fictif « Valmont-sur-Aure » (kits dans `cas/`) | À produire |
| Maquette de quiz sur téléphone | 3 | Recréée ; option : écran réel de l'outil de quiz du formateur | À choisir (maquette ou capture réelle) |
| Capture du hub de formation / de la plateforme | — | Hub V3 en cours, **pas indispensable** à cette vidéo | Hors périmètre v1 |
| Texte fictif des documents (résumé, cahier des charges, comparatif) | 5 | À rédiger à partir des kits de cas, relu pour éviter toute vraie donnée | À produire |

## 4. Animations de schémas
| Animation | Scène | État |
|---|---|---|
| Brouhaha de bulles puis rangement en grille | 1 | À produire |
| Schéma des trois rôles (formateur, volontaire, salle) avec apparition pas à pas | 2 | À produire |
| Chatbot → IA générative → Agent ; prédiction du mot suivant avec barres | 3 | À produire (inspiré des schémas `NextWord` et `Pipeline` du site) |
| Carrousel des 5 modalités et mise en évidence d'un raté | 4 | À produire |
| Onde → trois cartes ; questions → documents | 5 | À produire |
| Mosaïque de cartes, onde dédoublée | 6 | À produire |
| Escalier de niveaux, égalité présentiel = visio | 7 | À produire |
| Logotype qui s'écrit | 8 | À produire |

## 5. Images générées
| Asset | Scène | Détail | État |
|---|---|---|---|
| Image « ratée » (main à six doigts ou texte illisible) | 4 | Soit générée par un outil d'image, soit **dessinée à la main en SVG** (préférable : pas de dépendance, pas de droits à vérifier). Aucun visage réel ni personne reconnaissable. | À décider puis À produire ou À générer |
| Autres images IA | — | Non prévu : la DA demande du CSS/SVG | — |

## 6. Audio
| Asset | Source | État |
|---|---|---|
| Voix off brouillon (8 scènes) | Voix Windows Hortense, `npm run voices` | Fait (provisoire, non versionné) |
| Voix off finale (8 scènes) | ElevenLabs, texte de `voix-off.md` | À produire, clé à fournir |
| Choix de la voix (féminine ou masculine, posée, chaleureuse) ; **pas de clonage de la voix du formateur sauf accord explicite** | ElevenLabs | À choisir |
| Musique de fond : instrumentale, calme puis plus entraînante, environ 3 min, sans voix, **licence à vérifier avant tout usage commercial** | Bibliothèque libre de droits (par exemple le catalogue audio de YouTube ou une bibliothèque payante à licence claire) ; ne rien retenir sans lire la licence | À choisir |
| Effets sonores (pop, clic, ding, bloc, tic de crayon, ping, murmure de salle) | Bibliothèque libre de droits ou génération | À choisir |
| Mixage (voix prioritaire, musique à -18 dB sous la voix environ) | Remotion ou outil audio | À produire |

## 7. Textes et sous-titres
| Asset | Source | État |
|---|---|---|
| Textes à l'écran (voir `scenario.md`) | Scénario | À valider |
| Fichier de sous-titres synchronisé (SRT ou JSON) | Généré à partir des durées de la voix off | À produire |
| `[contact à compléter]` (mail, téléphone, site) | Formateur | À fournir |
| Nom de l'organisme de formation (mention en scène 8, si autorisée) | Formateur | À fournir |
| Mentions légales ou crédits musique (si la licence l'exige) | Licence de la musique retenue | À vérifier |
