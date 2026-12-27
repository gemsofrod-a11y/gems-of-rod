# Randonnée 3D : conception

**But.** Une application de randonnée pour téléphone, en français : carte en relief 3D, coins insolites et parcours balisés.
**Contrainte décidée par Sébastien.** Aucun coût : pas de Google Maps Platform, pas de clé, pas de carte bancaire. Captures d'écran avant mise en ligne.

## Approches
1. **Relief reconstruit (retenue)** : MapLibre GL JS (libre), relief Mapterhorn, photos aériennes et plan IGN. Gratuit, sans clé, consultable hors ligne. Couverture : France.
2. Google 3D Maps : clé et moyen de paiement obligatoires. Écartée par Sébastien.
3. CesiumJS : libre, mais plus lourd sur téléphone et son relief hébergé demande un compte.

## Application
- Site statique sans compilation dans `docs/randonnee/`, installable sur l'écran d'accueil.
- Carte : relief 3D, vue aérienne ou plan, bascule 2D/3D, position, recherche de lieu (IGN).
- Insolites : BD TOPO de l'IGN et inventaire national du patrimoine géologique (3 977 sites), classés par type, avec une catégorie « Minéraux » ; textes et photos de Wikipédia seulement si l'article porte exactement le nom du lieu, à moins de 2 km.
- Randonnées : itinéraires pédestres de l'IGN, import GPX, distance, dénivelé, durée estimée, profil, survol 3D.
- Carnet : favoris, trouvailles avec photo, parcours gardés hors ligne. Tout reste sur le téléphone (IndexedDB).
- Avertissements : mines, grottes, ruines, propriétés privées.

## Hors périmètre
Comptes, partage public, guidage vocal.

## Choix techniques laissés à Claude
Nom provisoire « Sentiers insolites ». OpenStreetMap (Overpass) a été écarté : serveurs publics gratuits trop instables, et l'IGN couvre le besoin. Durée : méthode DIN 33466 (4 km/h, 300 m/h en montée, 500 m/h en descente).

## Vue immersive (ajout du 27/12/2026)

**Demande :** « une vraie 3D avec des éléments en 3D comme les arbres les rivières les falaises les bâtiments », toujours gratuit.

**Approches :** (1) ajouter des volumes dans MapLibre : simple, mais ni falaises ni arbres crédibles ; (2) CesiumJS : prêt pour le globe, mais les tuiles 3D réalistes sont payantes ; (3) scène three.js construite sur place avec les relevés de l'IGN. Choix : (3), dans une vue à part ouverte depuis un lieu, une randonnée ou la carte.

**Une scène :** 1,2 km de côté, avec le relief simplifié jusqu'à 4,5 km autour.

- Relief : modèle de terrain détaillé de l'IGN, photo aérienne plaquée, roche dessinée sur les pentes raides.
- Arbres : un par sommet du couvert végétal (LiDAR HD ; à défaut, surface moins sol), à sa hauteur mesurée. L'essence, résineux ou feuillu, vient des zones de végétation, sinon de l'altitude.
- Eau : surfaces et cours d'eau BD TOPO, courant animé, écume dans les pentes.
- Bâtiments : contours et hauteurs BD TOPO. La forme des toits et les fenêtres sont déduites, pas mesurées.
- Marche à hauteur d'homme, le long du tracé s'il y en a un.

**Limites :** relevé vu du ciel, donc pas de creux sous la roche (intérieur de grotte, dessous d'une arche). Le nombre d'arbres est plafonné sur téléphone. Les huit derniers paysages environ restent disponibles hors ligne.

## Essai hors de France (27/12/2026)

La vue immersive et le fond de carte fonctionnent hors des zones couvertes par l'IGN. Quand l'IGN n'a pas de relief, `js/world.js` prend le relais, sans clé :

- relief et photos : tuiles Mapterhorn (données ouvertes, réutilisation permise). Finesse variable : environ 1 à 3 m là où un pays publie ses relevés, 30 m ailleurs ; photo à 10 m en général, bien plus fine en Suisse par exemple ;
- photos des États-Unis : USGS, domaine public ;
- eau, bois et bâtiments : OpenStreetMap par OpenFreeMap. Les cours d'eau intermittents ne sont pas dessinés ;
- arbres : estimés, répartis dans les bois sur les points sombres de la photo. L'application l'indique à l'écran.

Reste à faire si l'essai est retenu : recherche de lieux, lieux insolites et sentiers hors de France.

## Monde entier et pierres

- En France, rien ne change : IGN et inventaire géologique. Ailleurs, ou quand l'IGN répond moins de cinq lieux, `js/planet.js` prend le relais.
- Lieux : Wikidata (CC0), 8 km, élargis à 20 km là où il y en a moins de 25. Une ville dense répond trop lentement à 20 km.
- Sentiers : Waymarked Trails (OpenStreetMap). Aperçu des tronçons proches, tracé entier à l'ouverture. La longueur n'est connue qu'à ce moment : pas de filtre par longueur hors de France. Les via ferrata sont signalées.
- Recherche : IGN et Wikidata ensemble. Une ville très connue passe avant un hameau français du même nom. Un nom de pierre ouvre l'onglet Pierres.
- Pierres : `data/pierres.json`, fabriqué par `node tools/randonnee/pierres.mjs` à partir de `tools/randonnee/pierres.txt` et des mines de Wikidata (diamant, émeraude, rubis, saphir). Une zone n'est gardée que si Wikidata connaît ce lieu à moins de 60 km. **Les pierres associées à chaque zone sont une liste établie à la main, à titre indicatif, à relire.** L'application le dit.
- Sources écartées : inventaire USGS (MRDS) et Photon, injoignables pendant le développement ; Overpass, instable.
- Limite : sous les tropiques, photo et cartes libres sont souvent trop pauvres pour une belle vue immersive (Muzo). La vue l'indique au lieu d'inventer des arbres.
