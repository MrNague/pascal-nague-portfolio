# MrNague — mini guide de marque

Concept : **le rapport d'ingénieur**. Des résultats mesurables, reproductibles et honnêtes sur leurs limites. Chaque support doit ressembler à une page de rapport : papier, grille, chiffres en évidence, légendes de figures, étiquettes techniques. Pas d'effets.

---

## 1. Palette

Une seule couleur d'accent par thème. Tout le reste est encre et papier.

### Clair « papier » (par défaut)

| Rôle | Hex | Usage |
|---|---|---|
| Fond | `#F3EFE6` | Fond de page, de slide, de bannière |
| Surface | `#FBF8F1` | Cartes, cadres de figure, formulaires |
| Encre | `#14130F` | Texte, filets forts, monogramme |
| Texte secondaire | `#5B574E` | Légendes, notes (6,3:1 sur le fond) |
| Filets | `#D8D2C4` | Séparateurs 1 px, grilles |
| Accent grand | `#D9480F` | Filets, points, soulignements, surfaces sans texte |
| Accent texte | `#B83C0E` | Petit texte orange **et** fond des boutons (4,96:1 sur le fond, 5,36:1 avec texte papier) |

Règle : `#D9480F` ne porte jamais de petit texte (3,75:1, insuffisant). Pour un bouton ou une étiquette orange, utiliser `#B83C0E`.

### Sombre « encre »

| Rôle | Hex | Usage |
|---|---|---|
| Fond | `#0F0F0D` | Fond |
| Surface | `#181816` | Cartes, cadres |
| Texte « os » | `#ECE8DF` | Texte (15,7:1) |
| Texte secondaire | `#A39E93` | Légendes (7,2:1) |
| Filets | `#2A2925` | Séparateurs |
| Accent ambre | `#FFB020` | Accent, boutons (texte `#0F0F0D` dessus, 10,5:1) |

Interdits : dégradés (surtout bleu → violet), lueurs, verre dépoli, ombres floues, plus d'une couleur d'accent.

---

## 2. Typographie

| Rôle | Police | Réglages |
|---|---|---|
| Titres | **Fraunces** (serif éditoriale, variable) | Graisse 420–450, interlettrage −2 %, interligne 1,04–1,25 |
| Texte | **Inter Tight** | 400, interligne 1,6, 60–70 caractères par ligne |
| Étiquettes, chiffres, tags, légendes | **JetBrains Mono** | Capitales, interlettrage +6 %, chiffres tabulaires |

- Texte toujours aligné à gauche, jamais justifié.
- Les chiffres clés sont en mono, gros, avec l'unité en petit en dessous (`3 245` / `samples/s`). Séparateur de milliers : espace fine (U+202F), identique en EN, DE et FR.
- Les trois polices sont libres (SIL Open Font License) et disponibles sur Google Fonts pour Canva, Figma, PowerPoint ou un logiciel de montage.

---

## 3. Géométrie et repères

- Angles droits, rayon 2 px maximum.
- Filets de 1 px ; 2 px seulement pour un trait d'accent (soulignement, barre latérale d'un sur-titre).
- Grille de 12 colonnes ; marges généreuses.
- **Croix de repérage** (11 px) aux coins d'une figure ou d'une fiche.
- **Règle graduée** fine sur un seul bord : graduation majeure tous les 80 px, mineure tous les 8 px, opacité ~55 %.
- **Légende de figure** sous chaque image ou schéma : `Fig. N:` en gras, puis une description courte. En allemand `Abb. N:`, en français `Fig. N :`.
- **Annotations** : point d'accent + trait fin + étiquette mono encadrée. 3 à 4 maximum par figure.
- **Badges de statut** en mono, bordure 1 px : plein = terminé / validé, pointillés orange = non validé, demi-carré = en développement.
- Schémas : monochromes, au trait, étapes numérotées `01`, `02`… ; l'accent ne sert qu'à marquer le résultat ou une limite.

---

## 4. Monogramme « MN »

Fichiers : `img/brand/monogram.svg` (vectoriel), `img/brand/monogram-512.png`, `img/favicon.svg` (s'adapte au thème), `img/favicon.ico`, `img/apple-touch-icon.png`.

- Construction : carré à filet fin, lettres M et N dessinées au trait (épaisseur ≈ 6 % du côté), petit carré d'accent dans le coin inférieur droit.
- Zone de protection : au moins ¼ de la largeur du carré tout autour.
- Taille minimale : 16 px (favicon, version à traits épais), 24 px ailleurs.
- Couleurs autorisées : encre sur papier, os sur encre ; le petit carré reste toujours en accent (`#D9480F` ou `#FFB020`).
- À ne pas faire : déformer, ajouter une ombre ou un dégradé, changer la police, recolorer les lettres en orange, placer sur une photo chargée sans aplat.

---

## 5. Ton

- Factuel, chiffré, sourcé. On montre la mesure et sa condition (« 3 245 samples/s avec 16 workers »).
- On dit ce qui n'est pas validé (« données synthétiques · non validé »). C'est un élément de la marque, pas une faiblesse à cacher.
- Pas de superlatifs, pas d'emojis, pas d'icônes génériques.

---

## 6. Déclinaisons YouTube et LinkedIn

| Support | Format | Composition |
|---|---|---|
| Photo de profil (YouTube, LinkedIn) | carré, ≥ 800 × 800 px | Ta photo, traitement naturel, fond uni ; ou le monogramme sur papier pour la chaîne |
| Bannière YouTube | 2560 × 1440 px, zone sûre centrale 1546 × 423 px | Fond papier, « MrNague » en Fraunces, une ligne de sous-titre en Inter Tight, une règle graduée en bas, monogramme à gauche dans la zone sûre |
| Bannière LinkedIn | 1584 × 396 px | Même grille ; laisser le tiers gauche du bas libre (la photo de profil le recouvre) ; 2–3 readouts mono maximum, uniquement des chiffres publiés |
| Miniature YouTube | 1280 × 720 px | Fond papier ou encre, un seul gros chiffre ou mot en mono / Fraunces, sur-titre mono `EP. 03 · BENCHMARK`, croix de repérage aux coins ; pas de flèches ni de visages surpris |
| Slide / carrousel LinkedIn | 1080 × 1350 px | En-tête mono (`MRNAGUE · RAPPORT N°`), titre Fraunces, figure légendée `Fig. N:`, pied avec règle graduée |

Règle commune : un seul accent par visuel, et chaque chiffre affiché doit pouvoir être retrouvé dans un dépôt ou un rapport publié.
