#!/usr/bin/env python3
"""Construit le site statique Gems of Rod dans site/dist/.

    python3 site/tools/build.py

Entrées : site/data/catalogue.json (repris de SumUp par import_sumup.py),
site/data/maison.json (coordonnées affichées), site/public/ (photos, logo),
site/src/ (styles et script). Sortie : des pages HTML prêtes à publier.
"""
import hashlib
import html, json, re, shutil, sys
from datetime import date
from pathlib import Path
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pages  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SITE = "https://gemsofrod.com"
CAT = json.loads((ROOT / "data" / "catalogue.json").read_text())["products"]
MAISON = json.loads((ROOT / "data" / "maison.json").read_text())
BY = {p["slug"]: p for p in CAT}
EMAIL = MAISON.get("email", "").strip()
INSTAGRAM = MAISON.get("instagram", "")
PLAY = MAISON.get("application", "")
TERMS = MAISON["conditions"]

# Pièces mises en avant sur l'accueil (ordre d'affichage) ; ignorées si vendues.
HERO = MAISON["vitrine_ouverture"]
FEATURED = MAISON["selection_du_moment"]
CATS = [("pierres-fines", "Pierres fines", "Pierres Fines"), ("pierres-brutes", "Pierres brutes", "Pierres Brutes"),
        ("pierres-de-synthese", "Pierres de synthèse", "Pierres de synthèse"), ("bijoux", "Bijoux", "Bijoux"),
        ("collaborations", "Collaborations", "Collaborations"), ("materiel", "Matériel", "Matériel")]
CAT_KEY = {src: (key, label) for key, label, src in CATS}

e = lambda s: html.escape(str(s), quote=True)
eur = lambda v: f"{v:,.2f}".replace(",", " ").replace(".", ",").replace(" ", " ") + " €"
avail = [p for p in CAT if p["available"]]
catkey = lambda p: CAT_KEY.get(p["category"], ("autres", p["category"]))

def contact(subject):
    """Lien de contact : email si renseigné dans maison.json, sinon le bas de page."""
    return f"mailto:{EMAIL}?subject={quote(subject)}" if EMAIL else "#contact"

def spec(p, *keys):
    for k, v in p["specs"]:
        if k.lower() in keys:
            return v
    return ""

def card_meta(p):
    sp = re.sub(r"\s*\(.*?\)", "", spec(p, "espèce", "pierre"))
    second = spec(p, "origine") or spec(p, "taille") or spec(p, "métal")
    return ", ".join(x for x in (sp, second) if x) or catkey(p)[1]

def img(p, i=0):
    if not p["images"]:
        return ""
    return p["images"][min(i, len(p["images"]) - 1)]["file"]

ICON = {
 "cart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 "menu": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h16M4 16h16"/></svg>',
 "close": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m6 6 12 12M18 6 6 18"/></svg>',
 "prev": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m14 6-6 6 6 6"/></svg>',
 "next": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m10 6 6 6-6 6"/></svg>',
}

def ver(name):
    """Empreinte du fichier : change à chaque modification, ce qui oblige les navigateurs
    à recharger le CSS/JS au lieu de garder l'ancienne version en mémoire."""
    return hashlib.sha1((DIST / "assets" / name).read_bytes()).hexdigest()[:8]


def page(r, title, desc, body, path, current="", head_extra="", search=""):
    nav = [(f"{r}boutique.html", "Boutique"), (f"{r}index.html#atelier", "L'atelier"), (f"{r}index.html#sur-mesure", "Sur mesure"), ("#contact", "Contact")]
    links = "".join(f'<a href="{h}"{" aria-current=page" if l == current else ""}>{l}</a>' for h, l in nav)
    shop_links = "".join(f'<li><a href="{r}boutique.html#{k}">{l}</a></li>' for k, l, _ in CATS if any(catkey(p)[0] == k for p in avail))
    contact_links = (f'<li><a href="mailto:{e(EMAIL)}">{e(EMAIL)}</a></li>' if EMAIL else "") + \
                    (f'<li><a href="{e(INSTAGRAM)}">Instagram</a></li>' if INSTAGRAM else "") + \
                    f'<li><a href="{r}index.html#sur-mesure">Demander un devis</a></li>'
    return f"""<!DOCTYPE html>
<html lang="fr" data-root="{r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="claude:search" content="{e(search or 'Site de la boutique en ligne Gems of Rod, atelier lapidaire : pierres précieuses et fines taillées à la main, bijoux et créations sur mesure. Thème sombre bordeaux et or, photos des pierres, panier et fiches techniques.')}">
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}/{path}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Gems of Rod">
<link rel="icon" href="{r}img/logo/icone-32.png" sizes="32x32"><link rel="apple-touch-icon" href="{r}img/logo/icone-180.png">
<meta name="theme-color" content="#1a050b">
<link rel="stylesheet" href="{r}assets/site.css?v={ver('site.css')}">
{head_extra}</head>
<body>
<div class="ribbon">{" · ".join(e(t) for t in TERMS)}</div>
<header><div class="bar">
<a class="logo" href="{r}index.html" aria-label="Gems of Rod, accueil"><img src="{r}img/logo/monogramme.png" alt="" width="77" height="48">Gems of Rod</a>
<nav class="main" aria-label="Navigation principale">{links}</nav>
<div class="tools"><button class="icon-btn" id="cartBtn" aria-label="Ouvrir le panier">{ICON['cart']}<span class="count" id="count"></span></button>
<button class="icon-btn" id="menuBtn" aria-label="Menu" aria-expanded="false">{ICON['menu']}</button></div>
</div></header>
<nav class="mnav" id="mnav" aria-label="Menu">{links}</nav>
<main>
{body}
</main>
<footer id="contact"><div class="foot">
<div><img class="brandf" src="{r}img/logo/logo.webp" alt="Gems of Rod" width="210" height="130" loading="lazy"><p>Atelier lapidaire et maison de gemmes de couleur. Pierres précieuses et fines naturelles, taillées à la main en France.</p></div>
<div><h4>Boutique</h4><ul>{shop_links}</ul></div>
<div><h4>Contact</h4><ul>{contact_links}</ul></div>
<div><h4>Informations</h4><ul><li><a href="{r}livraison-retours.html">Livraison et retours</a></li><li><a href="{r}cgv.html">Conditions générales de vente</a></li><li><a href="{r}mentions-legales.html">Mentions légales</a></li><li><a href="{r}confidentialite.html">Confidentialité</a></li></ul></div>
</div>
<div class="legal"><span>© {date.today().year} Gems of Rod, gemsofrod.com</span><span>Paiement sécurisé par SumUp</span></div></footer>
<div class="veil" id="veil"></div>
<aside class="cart" id="cart" aria-label="Panier" aria-hidden="true">
<div class="cart-h"><h3>Votre panier</h3><button class="icon-btn" id="closeCart" aria-label="Fermer le panier">{ICON['close']}</button></div>
<div class="cart-l" id="cartList"></div>
<div class="cart-f"><div class="tot"><span>Total</span><b id="total"></b></div>
<a class="btn solid wide" id="pay" href="{r}commande.html">Commander <span class="arrow">→</span></a>
<small id="payMsg">{e(TERMS[0])}. Paiement par carte via SumUp.</small></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="{r}assets/catalogue.js?v={ver('catalogue.js')}"></script>
<script src="{r}assets/site.js?v={ver('site.js')}"></script>
</body>
</html>
"""

def card(p, r, lazy=True):
    key, label = catkey(p)
    second = f'<img src="{r}{e(img(p, 1))}" alt="" loading="lazy">' if len(p["images"]) > 1 else ""
    return f"""<article class="card" data-cat="{key}" data-price="{p['price']}" data-name="{e(p['name'])}">
<div class="pic"><img src="{r}{e(img(p))}" alt="{e(p['name'])}"{' loading="lazy"' if lazy else ''}>{second}</div>
<div class="cb"><h3><a href="{r}produit/{p['slug']}.html">{e(p['name'])}</a></h3><p class="meta">{e(card_meta(p))}</p>
<div class="row"><span class="price">{eur(p['price'])}</span><button class="btn sm add" data-slug="{p['slug']}">Ajouter au panier</button></div></div>
</article>"""

def short(p):
    sp = re.sub(r"\s*\(.*?\)", "", spec(p, "espèce", "pierre"))
    col = spec(p, "couleur").split(" ")[0].lower()
    if sp:
        return f"{sp} {col}".strip() if col and col not in sp.lower() else sp
    n = p["name"].split(":")[-1] if ":" in p["name"] else p["name"]
    return re.sub(r"\s*[–-]\s.*$|\s+de\s+\d.*$|\s+\d.*$", "", n).strip()

def home():
    r = ""
    hero = [BY[s] for s in HERO if s in BY and BY[s]["available"]][:4]
    case = "".join(f'<a href="produit/{p["slug"]}.html"><img src="{e(img(p))}" alt="{e(p["name"])}"><span>{e(short(p))}</span></a>' for p in hero)
    feat = [BY[s] for s in FEATURED if s in BY and BY[s]["available"]]
    feat += [p for p in sorted(avail, key=lambda p: -p["price"]) if p not in feat]
    feat = feat[:8]
    count = lambda *ks: sum(1 for p in avail if catkey(p)[0] in ks)
    tiles = [(("pierres-fines",), "pierres-fines", "Pierres fines", "spinelle-lavande-1-125-carat"),
             (("bijoux", "collaborations"), "bijoux", "Bijoux et créations", "pendentif-citrine-et-argent-925"),
             (("pierres-brutes",), "pierres-brutes", "Pierres brutes et lots", "lot-apatite-bleue-28-596-carat")]
    tiles_html = "".join(
        f'<a class="col" href="boutique.html#{k}"><img src="{e(img(BY[s]))}" alt="" loading="lazy"><div><h3>{l}</h3><p>{count(*ks)} pièces <span class="arrow">→</span></p></div></a>'
        for ks, k, l, s in tiles if s in BY and count(*ks))
    engs = [("Traitements déclarés", "Une pierre chauffée ou huilée est toujours indiquée comme telle.", '<circle cx="17" cy="17" r="10"/><path d="m25 25 9 9"/>'),
            ("Fiche d'identification", "Fiche Gems of Rod sur demande, et certificat de laboratoire selon la pierre.", '<rect x="7" y="5" width="26" height="30" rx="1"/><path d="M12 13h16M12 18h16M12 23h9"/><circle cx="27" cy="28" r="4"/>'),
            ("Envoi suivi et assuré", "Par Colissimo, dans un emballage discret.", '<path d="M5 12 20 5l15 7v16l-15 7-15-7z"/><path d="M5 12l15 7 15-7M20 19v16"/>'),
            ("Retour sous 14 jours", "Une pierre ne vous convient pas : vous la renvoyez.", '<path d="M8 20a12 12 0 1 0 4-9"/><path d="M8 6v7h7"/>')]
    engs_html = "".join(f'<div class="eng"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">{s}</svg><h3>{t}</h3><p>{d}</p></div>' for t, d, s in engs)
    app = f"""<section class="band">
 <div class="wrap app">
  <img src="img/maison/app.webp" alt="Icône de l'application Gems of Rod Encyclopédie" loading="lazy">
  <div><h3 style="font-size:28px">L'application Gems of Rod Encyclopédie</h3><p>173 pierres précieuses, pierres fines et minéraux ornementaux : fiches techniques, origines, prix indicatifs au carat et un atelier de facettage pour simuler vos tailles. Gratuite et entièrement hors-ligne.</p></div>
  <a class="btn" href="{e(PLAY)}">Google Play <span class="arrow">→</span></a>
 </div>
</section>""" if PLAY else ""
    body = f"""
<section class="band hero">
 <div class="wrap">
  <div>
   <img class="brand" src="img/logo/logo.webp" alt="Gems of Rod" width="300" height="185">
   <h1>Pierres taillées à la main, en France.</h1>
   <p class="lead">Gems of Rod est un atelier lapidaire et une maison de gemmes de couleur. Je sélectionne, je taille et je vends des pierres précieuses et des pierres fines naturelles.</p>
   <div class="ctas"><a class="btn solid" href="boutique.html">Découvrir la boutique <span class="arrow">→</span></a><a class="btn" href="#sur-mesure">Créer un bijou sur mesure</a></div>
   <ul class="proofs">{"".join(f"<li>{e(t)}</li>" for t in TERMS)}</ul>
  </div>
  <div class="case">{case}</div>
 </div>
</section>

<section class="band" style="padding-top:clamp(24px,3vw,40px)">
 <div class="wrap">
  <div class="head"><h2>La sélection du moment</h2><a class="btn" href="boutique.html">Toute la boutique <span class="arrow">→</span></a></div>
  <div class="grid">{"".join(card(p, r) for p in feat)}</div>
 </div>
</section>

<section class="band" style="padding-top:0">
 <div class="wrap"><h2>Nos collections</h2><div class="cols">{tiles_html}</div></div>
</section>

<section class="band atelier" id="atelier">
 <div class="wrap split">
  <div>
   <h2>Taillées dans mon atelier</h2>
   <p class="lead" style="margin-top:20px">Spinelles, topazes, grenats, aigues-marines : je les taille facette par facette pour faire ressortir leur éclat et leur couleur.</p>
   <p class="lead">Je choisis la taille en fonction de la pierre brute que j'ai sur la table. Les joailliers et les créateurs les montent en bijoux, les collectionneurs les gardent telles quelles.</p>
   <div class="ctas"><a class="btn" href="boutique.html#pierres-fines">Voir les pierres taillées <span class="arrow">→</span></a></div>
  </div>
  <figure class="photo" style="margin:0;aspect-ratio:3/2"><img src="img/maison/bruts.webp" alt="Cristaux bruts de gemmes avant la taille à la main" loading="lazy"></figure>
 </div>
</section>

<section class="band">
 <div class="wrap me">
  <figure style="margin:0"><div class="photo"><img src="img/maison/portrait.webp" alt="{e(MAISON['fondateur'])}, artisan lapidaire et fondateur de Gems of Rod" loading="lazy"></div><figcaption>{e(MAISON['fondateur'])}, artisan lapidaire et fondateur</figcaption></figure>
  <div>
   <h2>Chaque pierre, décrite sans détour</h2>
   <p class="lead" style="margin-top:20px">Pour chaque pierre, j'indique le poids, les dimensions, le traitement, et l'origine quand on peut l'établir. Une fiche d'identification est disponible sur demande.</p>
   <div class="engs" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">{engs_html}</div>
  </div>
 </div>
</section>

<section class="band atelier" id="sur-mesure">
 <div class="wrap">
  <h2>Votre bijou, dessiné autour de votre pierre</h2>
  <p class="lead" style="margin-top:14px">Bague, pendentif, boucles d'oreilles ou chevalière : la pièce est créée autour de la pierre que vous aurez choisie.</p>
  <div class="steps">
   <div class="step"><h3>Un premier échange</h3><p>Vos envies, l'occasion, votre budget et vos mesures, de vive voix ou par message.</p></div>
   <div class="step"><h3>Le choix de la pierre</h3><p>Une sélection de pierres avec leur poids, leur origine et leurs traitements.</p></div>
   <div class="step"><h3>Le dessin en 3D</h3><p>Modélisation, vues cotées et rendu réaliste pour valider chaque détail avant la fonte.</p></div>
   <div class="step"><h3>La fabrication</h3><p>Fonte, sertissage et polissage, puis remise en main propre ou envoi assuré.</p></div>
  </div>
  <div class="terms"><p>Chaque devis est valable {MAISON['devis_validite_jours']} jours. Un acompte de {MAISON['acompte_pourcent']} % est demandé à la commande : son versement vaut validation de celle-ci.</p><a class="btn solid" href="{contact('Demande de devis sur mesure')}">Demander un devis <span class="arrow">→</span></a></div>
 </div>
</section>

{app}

<section class="band letter">
 <div class="wrap">
  <div><h2>Les nouvelles pierres, en avant-première</h2><p class="lead" style="margin-top:12px">Une lettre par mois : nouvelles pierres, coulisses de l'atelier, conseils pour bien choisir.</p></div>
  <form class="nl" id="nl" novalidate><label for="nlEmail" class="vh">Votre adresse email</label><input id="nlEmail" type="email" placeholder="Votre adresse email" autocomplete="email"><button class="btn solid" type="submit">S'inscrire</button><label class="check"><input type="checkbox" id="nlConsent"> <span>J'accepte de recevoir la lettre de Gems of Rod. Désinscription en un clic, voir la <a href="confidentialite.html">confidentialité</a>.</span></label><p class="msg" id="nlMsg" aria-live="polite"></p></form>
 </div>
</section>"""
    org = {"@context": "https://schema.org", "@type": "Organization", "name": "Gems of Rod", "url": SITE, "logo": f"{SITE}/img/logo/logo.webp"}
    if INSTAGRAM:
        org["sameAs"] = [INSTAGRAM]
    return page(r, "Lapidaire en France, pierres taillées main | Gems of Rod",
                "Atelier lapidaire en France : pierres précieuses et fines naturelles, taillées à la main et documentées, pour créateurs de bijoux et collectionneurs.",
                body, "", head_extra=f'<script type="application/ld+json">{json.dumps(org, ensure_ascii=False)}</script>\n')

def shop():
    r = ""
    present = [(k, l) for k, l, _ in CATS if any(catkey(p)[0] == k for p in avail)]
    n = lambda k: sum(1 for p in avail if catkey(p)[0] == k)
    chips = f'<button class="chip" data-f="all" aria-pressed="true">Tout<small>{len(avail)}</small></button>' + "".join(
        f'<button class="chip" data-f="{k}" aria-pressed="false">{l}<small>{n(k)}</small></button>' for k, l in present)
    cards = "".join(card(p, r, lazy=i > 7) for i, p in enumerate(sorted(avail, key=lambda p: p["name"].lower())))
    body = f"""
<section class="band" style="padding-top:clamp(28px,4vw,56px)">
 <div class="wrap">
  <h1>La boutique</h1><p class="lead" style="margin-top:12px">Pierres précieuses et fines naturelles taillées à la main, bijoux et matériel de gemmologie.</p>
  <div class="filters"><div class="chips" role="group" aria-label="Catégories">{chips}</div>
  <label class="sort" for="sort"><span id="shopCount"></span><select id="sort"><option value="nom">Nom A–Z</option><option value="prix-asc">Prix croissant</option><option value="prix-desc">Prix décroissant</option></select></label></div>
  <div class="grid" id="shopGrid">{cards}</div>
 </div>
</section>"""
    return page(r, "Boutique | Gems of Rod", "Pierres précieuses et fines naturelles taillées à la main en France, bijoux et matériel : toute la boutique Gems of Rod.",
                body, "boutique.html", current="Boutique")

def product(p):
    r = "../"
    key, label = catkey(p)
    imgs = p["images"]
    slides = "".join(f'<img src="{r}{e(i["file"])}" alt="{e(p["name"])}, photo {n + 1}" width="{i["w"]}" height="{i["h"]}"{" loading=lazy" if n else ""}>' for n, i in enumerate(imgs))
    many = len(imgs) > 1
    thumbs = "".join(f'<button aria-label="Photo {n + 1}"><img src="{r}{e(i["file"])}" alt="" loading="lazy"></button>' for n, i in enumerate(imgs)) if many else ""
    nav = f'<div class="galnav"><button class="icon-btn" id="prev" aria-label="Photo précédente">{ICON["prev"]}</button><button class="icon-btn" id="next" aria-label="Photo suivante">{ICON["next"]}</button></div>' if many else ""
    text = list(p["text"])
    quote_html = f"<blockquote>{e(text.pop(0))}</blockquote>" if text and text[0].startswith("«") else ""
    specs = "".join(f'<tr><th scope="row">{e(k)}</th><td>{e(v)}</td></tr>' for k, v in p["specs"])
    related = sorted((x for x in avail if x["category"] == p["category"] and x is not p), key=lambda x: abs(x["price"] - p["price"]))[:4]
    related = related or [x for x in avail if x is not p][:4]
    body = f"""
<section class="band" style="padding-top:clamp(20px,3vw,40px)">
 <div class="wrap">
  <nav class="crumbs" aria-label="Fil d'Ariane"><a href="{r}index.html">Accueil</a><span>/</span><a href="{r}boutique.html#{key}">{e(label)}</a><span>/</span><span>{e(p['name'])}</span></nav>
  <div class="prod">
   <div class="gal"><div class="galbox"><div class="slides" id="slides" tabindex="0" aria-label="Photos">{slides}</div>{nav}</div><div class="thumbs">{thumbs}</div></div>
   <div class="info">
    <span class="tag">{e(label)}</span>
    <h1>{e(p['name'])}</h1>
    <span class="price">{eur(p['price'])}</span>
    <p class="stock">{'Disponible' if p['available'] else 'Vendu'}</p>
    <div class="buy"><button class="btn solid add" data-slug="{p['slug']}" data-label="Ajouter au panier">Ajouter au panier</button>
    <a class="btn" href="{contact(p['name'])}">Poser une question</a></div>
    <ul class="assur">{"".join(f"<li>{e(t)}</li>" for t in TERMS)}<li>Paiement par carte sécurisé via SumUp</li></ul>
    <div class="desc">{quote_html}{"".join(f"<p>{e(t)}</p>" for t in text)}</div>
    {f'<table class="specs"><caption>Fiche technique</caption><tbody>{specs}</tbody></table>' if specs else ''}
   </div>
  </div>
 </div>
</section>
<section class="band" style="padding-top:0">
 <div class="wrap"><div class="head"><h2>Vous aimerez aussi</h2><a class="btn" href="{r}boutique.html#{key}">{e(label)} <span class="arrow">→</span></a></div>
 <div class="grid">{"".join(card(x, r) for x in related)}</div></div>
</section>"""
    ld = {"@context": "https://schema.org", "@type": "Product", "name": p["name"], "description": p["summary"],
          "image": [f"{SITE}/{i['file']}" for i in imgs], "category": label, "sku": p.get("id"),
          "brand": {"@type": "Brand", "name": "Gems of Rod"},
          "offers": {"@type": "Offer", "price": f"{p['price']:.2f}", "priceCurrency": "EUR", "url": f"{SITE}/produit/{p['slug']}.html",
                     "availability": "https://schema.org/InStock" if p["available"] else "https://schema.org/SoldOut",
                     "itemCondition": "https://schema.org/NewCondition"}}
    extra = f'<meta property="og:image" content="{SITE}/{e(img(p))}">\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
    return page(r, p["seo_title"], p["summary"], body, f"produit/{p['slug']}.html", head_extra=extra,
                search=f"Fiche produit de la boutique Gems of Rod : {p['name']}. Galerie de photos, prix, fiche technique et ajout au panier, sur fond bordeaux et or.")

def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(ROOT / "public", DIST)
    (DIST / "assets").mkdir()
    for f in ("site.css", "site.js"):
        shutil.copy(ROOT / "src" / f, DIST / "assets" / f)
    mini = {p["slug"]: {"name": p["name"], "price": p["price"], "img": img(p)} for p in avail}
    ship = {k: z.get("prix") for k, z in MAISON.get("livraison", {}).items()}
    (DIST / "assets" / "catalogue.js").write_text("window.GOR_CAT=" + json.dumps(mini, ensure_ascii=False, separators=(",", ":"))
                                                 + ";\nwindow.GOR_SHIP=" + json.dumps(ship) + ";\n")
    (DIST / "index.html").write_text(home())
    (DIST / "boutique.html").write_text(shop())
    upd = date.today().strftime("%d/%m/%Y")
    extra = [("commande.html", "Votre commande | Gems of Rod", "Finaliser votre commande Gems of Rod.", pages.commande(MAISON)),
             ("merci.html", "Merci | Gems of Rod", "Confirmation de commande Gems of Rod.", pages.merci()),
             ("mentions-legales.html", "Mentions légales | Gems of Rod", "Mentions légales du site gemsofrod.com.", pages.mentions(MAISON, upd)),
             ("cgv.html", "Conditions générales de vente | Gems of Rod", "Conditions générales de vente de Gems of Rod.", pages.cgv(MAISON, upd)),
             ("livraison-retours.html", "Livraison et retours | Gems of Rod", "Livraison Colissimo suivie et assurée, retours sous 14 jours.", pages.livraison(MAISON, upd)),
             ("confidentialite.html", "Confidentialité | Gems of Rod", "Politique de confidentialité de gemsofrod.com.", pages.confidentialite(MAISON, upd))]
    for name, title, desc, body in extra:
        (DIST / name).write_text(page("", title, desc, body, name))
    (DIST / "produit").mkdir()
    for p in CAT:
        (DIST / "produit" / f"{p['slug']}.html").write_text(product(p))
    urls = [f"{SITE}/", f"{SITE}/boutique.html"] + [f"{SITE}/produit/{p['slug']}.html" for p in avail]
    (DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + "".join(f"<url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    (DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /outils/\nSitemap: {SITE}/sitemap.xml\n")
    # Emails de la lettre (site/emails/) : servis tels quels et sur une page « Copier le code »,
    # pour les coller dans Brevo depuis un téléphone. Hors index (robots + noindex).
    (DIST / "outils").mkdir()
    for f in sorted((ROOT / "emails").glob("*.html")):
        code = f.read_text()
        (DIST / "outils" / f.name).write_text(code)
        # Version « bloc HTML » de l'éditeur glisser-déposer de Brevo : styles + contenu du body.
        bloc = (re.search(r"<style>.*?</style>", code, re.S).group(0) + "\n"
                + re.search(r"<body[^>]*>(.*)</body>", code, re.S).group(1).strip())
        (DIST / "outils" / f"{f.stem}-code.html").write_text(
            '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex">'
            '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Code de l\'email</title>'
            '<style>body{margin:0;padding:18px;background:#1a050b;color:#f4e6df;font:16px Helvetica,Arial,sans-serif}'
            'button{width:100%;padding:18px;font-size:18px;background:#d9b673;color:#24080f;border:0;border-radius:6px;font-weight:600}'
            'textarea{width:100%;height:22vh;margin-top:14px;box-sizing:border-box;background:#24080f;color:#e8d3cc;border:1px solid #4a1c28;font:11px monospace}'
            'p{line-height:1.5}a{color:#e2c07e}</style></head><body>'
            f'<p>Code de l\'email <b>{f.stem}</b> : touchez le bouton puis collez-le dans Brevo. '
            f'<a href="{f.name}">Voir l\'email</a></p>'
            '<p><b>Éditeur glisser-déposer de Brevo</b> (bloc « HTML ») :</p>'
            '<button id="b2">Copier le code du bloc HTML</button><textarea id="t2" readonly>' + html.escape(bloc) + '</textarea>'
            '<p><b>Éditeur « Coder votre propre contenu »</b> (page entière) :</p>'
            '<button id="b">Copier le code complet</button><textarea id="t" readonly>' + html.escape(code) + '</textarea>'
            '<script>for(const[b,t]of[[b,t],[b2,t2]])b.onclick=async()=>{try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();document.execCommand("copy")}'
            'b.textContent="Code copié ✓"}</script></body></html>')
    # Anciennes adresses de la boutique SumUp (gemsofrod.com/product/<slug>), connues de Google :
    # redirigées pour de bon vers la fiche du nouveau site, le reste vers la boutique.
    (DIST / "_redirects").write_text("".join(f"/product/{p['slug']} /produit/{p['slug']}.html 301\n" for p in CAT)
                                     + "/product/* /boutique.html 301\n")
    print(f"site construit dans {DIST} : {len(CAT)} fiches produits")
    if pages.MISSING:
        print("À compléter dans data/maison.json avant la mise en ligne :")
        for m in dict.fromkeys(pages.MISSING):
            print("  -", m)

if __name__ == "__main__":
    main()
