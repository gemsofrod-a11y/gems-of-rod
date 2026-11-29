# Studio CAO — conception de bagues en 3D (module `:cad`)

Application Android distincte de l'encyclopédie (`:app`), de l'assistant (`:assistant`)
et de la gestion (`:gestion`). Usage atelier de Gems of Rod : dessiner une bague au
millimètre, la contrôler, chiffrer, montrer un rendu réaliste à la cliente et produire
le fichier STL pour la fonte. Distribuée en APK direct, jamais sur le Play Store
(`android-release.yml` reste scopé à `:app`).

Télécharger la dernière version (publiée par le workflow `cad-apk.yml`) :
https://github.com/gemsofrod-a11y/gems-of-rod/releases/download/cad-latest/gems-of-rod-studio-cao.apk

## Architecture

| Partie | Où | Rôle |
|---|---|---|
| Moteur 3D | `engine/src` (three.js) | Construit la bague, contrôle les liaisons, rend les pierres, fusionne le métal, exporte le STL |
| Moteur empaqueté | `src/main/assets/engine/` | `engine.js` + `manifold.wasm` + `catalog.json`, produits par `npm run build` — à recommiter après toute modification de `engine/src` |
| Vignettes | `src/main/assets/thumbs/` | Rendus pré-calculés des catalogues (`npm run thumbs`, poste avec Playwright) |
| App | `src/main/java/fr/gemsofrod/cad` | Kotlin / Compose : projets, atelier en 3 étapes, outils, rapport, rendu, export |

La WebView du moteur est servie par `WebViewAssetLoader` (adresse https locale, pour
que le moteur charge son WASM). **Aucune permission réseau** : tout est dans l'APK, les
projets restent dans le téléphone (`filesDir/projets`).

### Moteur (`engine/src`)

- `cuts.js` — 32 tailles du marché, facettées en vraie géométrie (brillants, à degrés,
  mixtes, anciennes, rose, briolette, cabochons, perle). Contours alignés sur ceux du
  compositeur de l'encyclopédie (`android/ring3d`, `RingStoneGeometry.kt`).
- `gems.js` — 78 pierres. Indice, densité et dispersion repris de `FacetMaterial`
  (`FacetDesign.kt`) quand elles y figurent. Pierres transparentes rendues par lancer
  de rayons dans la pierre (Snell, Fresnel, réflexion totale, jusqu'à 7 rebonds,
  dispersion RVB, absorption de Beer-Lambert) ; astérie et chatoyance en shader.
- `ring.js` — construction en 3 étapes (chaton → corps → pierres de décoration),
  14 styles de corps × 6 profils, 11 sertis de centrale, 5 sertis d'accompagnement,
  chatons ajoutés (trilogie, toi et moi), outils d'édition (déplacer, échelle,
  épaisseur, courbure), contrôle des liaisons au 0,02 mm sur les maillages réels.
- `bridge.js` — API appelée par l'app (`window.cad.load / report / exportStl / render / views`)
  et réponses via l'interface Java `Android`. Fusion du métal en un seul solide
  étanche par `manifold-3d` : poids exact et STL imprimable.

### Contrôle continu

`npm test` (lancé par la CI à chaque compilation) construit 446 configurations du
catalogue et vérifie qu'aucune pièce ne flotte et que le métal se fusionne en un solide
étanche ; deux cas volontairement faux doivent être détectés.

## Commandes

```bash
cd android/cad/engine
npm ci            # dépendances du moteur
npm test          # contrôle de fabrication sur tout le catalogue
npm run build     # moteur → src/main/assets/engine (à commiter)
NODE_PATH=$(npm root -g) npm run thumbs   # vignettes (Playwright + Chromium)

cd android
./gradlew :cad:testDebugUnitTest :cad:assembleRelease
```

## Captures de l'app

Le workflow `cad-apk.yml` installe l'APK dans un émulateur (Pixel 6, API 34) et capture
chaque écran de démonstration : `adb shell am start -n fr.gemsofrod.cad/.MainActivity --es demo <nom>`
avec `<nom>` parmi `projets chaton corps decoration deplacer echelle trilogie mesurer rapport vues rendu export`
(voir `.github/scripts/cad-screens.sh`). Les images sont poussées sur la branche `cad-screenshots`.

## Limites connues

- Le chiffrage reprend la grille tarifaire (cours du 13/09/2026, cours de l'or modifiable
  dans le Rapport) ; le pavé, l'impression et la fonte restent « à chiffrer ».
- Un chaton ajouté sur un corps à deux branches se pose à cheval sur les deux.
- La briolette se monte en pendentif : dans une bague, elle est remplacée par la poire.
