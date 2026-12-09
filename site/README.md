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
  en avant sur l'accueil, durée de validité des devis, acompte, liens) et l'email de contact
  officiel affiché sur le site.
- `public/` : photos produits (WebP, 640 × 480 comme chez SumUp), logo détouré,
  photos de la maison. Copié tel quel dans `dist/`.
- `src/site.css`, `src/site.js` : styles et script (panier, menu, filtres,
  galerie), sans bibliothèque.

- `tools/pages.py` : pages commande, merci et pages légales (mentions légales,
  CGV, livraison et retours, confidentialité). Une information légale absente de
  `maison.json` (`legal`, `livraison`, `expedition_sous_jours_ouvres`) s'affiche
  surlignée « à compléter » et le build en donne la liste : rien n'est inventé.
- `public/fonts/` : Cormorant Garamond et Jost hébergées sur le site (licence OFL),
  aucun appel à Google Fonts.

## Paiement et commandes (Cloudflare Pages Functions)

- `functions/api/checkout.js` : recalcule le prix depuis le catalogue (jamais celui
  du navigateur), refuse une pièce déjà vendue ou un pays sans frais de port, crée
  un paiement SumUp hébergé (Hosted Checkout) et renvoie le client vers SumUp.
- `functions/api/sumup-webhook.js` : SumUp prévient du paiement ; le statut est
  relu chez SumUp avant d'être cru. Pièce marquée vendue, emails envoyés une fois.
- Stock : chaque article est une pièce unique, sauf ceux listés dans
  `data/stock.json` (quantité disponible en ligne + date « depuis »). Chaque vente
  en ligne décompte une unité ; l'article s'affiche « Vendue » une fois épuisé.
  Réassort : nouvelle quantité et nouvelle date (le compteur repart de zéro).
- Pièce vendue : jamais retirée du site, affichée « Vendue » (boutique, fiche,
  panier). Plusieurs clients peuvent ouvrir le paiement d'une même pièce ; dès que
  l'un paie, les paiements des autres sont annulés chez SumUp (rien débité) et
  leur page affiche « vendue avant votre paiement ». Si deux paiements passent à
  la même seconde, le second est marqué « à rembourser » (email à la maison et
  excuses au client) : le remboursement se fait à la main depuis SumUp.
- `functions/api/commande.js` : statut d'une commande pour la page merci (sans
  donnée personnelle). `vendus.js` : pièces vendues. `lettre.js` : inscription à
  la lettre avec consentement.
- `lib/shop.js` : outils communs et emails (Resend, facultatif).

Réglages Cloudflare (jamais dans le code, le dépôt est public) : espace KV lié
sous le nom `ORDERS` ; variables `SUMUP_API_KEY` (secret), `SUMUP_MERCHANT_CODE`,
et pour les emails `RESEND_API_KEY` (secret) + `MAIL_FROM` (domaine vérifié chez
Resend par DNS). Sans ces réglages, le site s'affiche et refuse poliment le paiement.

Les paiements restant chez SumUp, l'app Gestion continue de voir les ventes.

## Publication prévue

Cloudflare Pages (gratuit, usage commercial autorisé) : dossier racine `site`,
commande de build `python3 tools/build.py`, dossier publié `dist`.
Projet créé le 09/12/2026 : `gems-of-rod` (adresse provisoire
https://gems-of-rod.pages.dev), relié au dépôt GitHub, déploiement automatique à
chaque enregistrement. Espace KV `gems-of-rod-commandes` lié sous le nom `ORDERS`.
Attention, le dossier publié est `dist` (relatif à `site`), pas `site/dist`. Le domaine
`gemsofrod.com` (chez LWS) ne bascule qu'une fois le site validé ; d'ici là la
boutique SumUp reste en ligne.

## Reste à faire

1. Compléter `maison.json` : identité légale, SIRET, TVA, médiateur, frais de
   port et délai d'expédition.
2. Créer le projet Cloudflare Pages, le KV `ORDERS` et les secrets.
3. Source du catalogue après la bascule : l'import lit aujourd'hui la boutique
   SumUp sur gemsofrod.com, qui ne sera plus là ; passer à l'export Excel SumUp
   ou éditer le catalogue directement.
4. Bascule DNS chez LWS (sans toucher aux MX).
