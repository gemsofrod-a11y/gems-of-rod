# Site gemsofrod.com — boutique en ligne Gems of Rod

Site statique sur mesure (thème « Rubis nuit », bordeaux et or) qui remplacera
la boutique en ligne SumUp sur `gemsofrod.com`. Aucune dépendance à installer
pour le construire : Python 3 suffit (Pillow seulement pour l'import des photos).

## Commandes

```bash
python3 site/tools/import_sumup.py   # reprend catalogue + photos depuis gemsofrod.com (SumUp)
python3 site/tools/build.py          # génère le site dans site/dist/
```

- `data/catalogue.json` : les 34 articles repris de SumUp (nom, prix, catégorie,
  textes, fiche technique, photos). Régénéré par l'import, ne pas éditer à la main.
- `data/maison.json` : réglages de la maison (conditions affichées, pièces mises
  en avant sur l'accueil, durée de validité des devis, acompte, liens). L'email de
  contact y est vide tant que Sébastien n'a pas choisi l'adresse à afficher.
- `public/` : photos produits (WebP, 640 × 480 comme chez SumUp), logo détouré,
  photos de la maison. Copié tel quel dans `dist/`.
- `src/site.css`, `src/site.js` : styles et script (panier, menu, filtres,
  galerie), sans bibliothèque.

## Publication prévue

Cloudflare Pages (gratuit, usage commercial autorisé) : commande de build
`python3 site/tools/build.py`, dossier publié `site/dist`. Le domaine
`gemsofrod.com` (chez LWS) ne bascule qu'une fois le site validé ; d'ici là la
boutique SumUp reste en ligne.

## Reste à faire

1. Paiement : panier → paiement SumUp (fonction Cloudflare qui crée le paiement,
   clé API jamais dans le code).
2. Pages légales : mentions légales, CGV, livraison et retours, confidentialité.
3. Email de contact à afficher, inscription à la lettre.
4. Publication Cloudflare, puis bascule DNS chez LWS (sans toucher aux MX).
