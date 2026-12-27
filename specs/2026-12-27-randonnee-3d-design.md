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
