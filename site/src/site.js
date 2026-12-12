/* Gems of Rod : panier, menu, boutique et galerie. Aucune dépendance. */
{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const ROOT = document.documentElement.dataset.root || '';
const CAT = window.GOR_CAT || {};
/* langue de la page : textes traduits (window.GOR_T, voir tools/i18n.py) et noms des pièces */
const LOC = document.documentElement.lang || 'fr';
const tr = window.tr || (s => s);
for (const [s, n] of Object.entries(window.GOR_NAMES || {})) if (CAT[s]) CAT[s].name = n;
const eur = new Intl.NumberFormat(LOC, {style: 'currency', currency: 'EUR'});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/* panier : une ligne par article, quantité 1 (pièces uniques) */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('gor-cart') || '[]').filter(s => CAT[s]); } catch (e) {}
let sold = new Set();  /* pièces déjà vendues : restent affichées, marquées « Vendue » */
const save = () => { try { localStorage.setItem('gor-cart', JSON.stringify(cart)); } catch (e) {} };

const SOLD_MSG = tr('Vendue avant votre paiement : cette pierre a trouvé preneur entre-temps.');
const BIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="lid"><path d="M4 6.5h16"/><path d="M9.5 6.5V4.8c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2v1.7"/></g><path d="M6 6.5l.9 12.6c.1 1 .9 1.8 1.9 1.8h6.4c1 0 1.8-.8 1.9-1.8L18 6.5"/><path d="M10 10.5v6.5M14 10.5v6.5"/></svg>';
const line = s => { const p = CAT[s], v = sold.has(s); return `<div class="it${v ? ' gone' : ''}"><img src="${ROOT}${esc(p.img)}" alt="" loading="lazy"><div><b>${esc(p.name)}</b>${v ? `<em class="gone-msg">${SOLD_MSG}</em>` : ''}</div><div class="end"><span class="price">${v ? tr('Vendue') : eur.format(p.price)}</span><button class="rm" data-rm="${esc(s)}" aria-label="${esc(tr('Retirer du panier'))} : ${esc(p.name)}" title="${esc(tr('Retirer du panier'))}">${BIN}</button></div></div>`; };
function drawCart() {
  const c = $('#count');
  if (c) { c.textContent = cart.length || ''; c.dataset.n = cart.length; }
  const list = $('#cartList');
  if (!list) return;
  list.innerHTML = cart.length ? cart.map(line).join('') : '<p class="empty">' + tr('Votre panier est vide.') + '</p>';
  $('#total').textContent = eur.format(cart.filter(s => !sold.has(s)).reduce((a, s) => a + CAT[s].price, 0));
  $$('.add').forEach(b => { if (sold.has(b.dataset.slug)) return; const inCart = cart.includes(b.dataset.slug); b.classList.toggle('done', inCart); const t = inCart ? tr('Dans le panier') : (b.dataset.label || tr('Ajouter au panier')); if (b.classList.contains('ico')) { b.setAttribute('aria-label', t); b.title = t; } else b.textContent = t; });
}
function openCart(on) {
  $('#cart').classList.toggle('on', on); $('#veil').classList.toggle('on', on);
  $('#cart').setAttribute('aria-hidden', String(!on));
  if (on) $('#closeCart').focus();
}
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }

document.addEventListener('click', e => {
  const b = e.target.closest('.btn');
  if (b) {
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, sp = document.createElement('span');
    sp.className = 'ripple';
    sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(sp); setTimeout(() => sp.remove(), 750);
  }
  const add = e.target.closest('.add');
  if (add) {
    e.preventDefault();
    const s = add.dataset.slug;
    if (sold.has(s)) { toast(tr('Cette pierre a déjà été vendue.')); return; }
    if (cart.includes(s)) { openCart(true); return; }
    cart.push(s); save(); drawCart();
    const c = $('#count'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    toast(tr('Ajouté au panier : ') + CAT[s].name);
  }
  const rm = e.target.closest('[data-rm]');
  if (rm && !rm.disabled) { // la ligne glisse et se replie, puis le panier est redessiné
    rm.disabled = true; const it = rm.closest('.it'); it.style.height = it.offsetHeight + 'px'; void it.offsetWidth; it.classList.add('out');
    setTimeout(() => { cart = cart.filter(x => x !== rm.dataset.rm); save(); drawCart(); document.dispatchEvent(new Event('cartchange')); }, 380); }
  if (e.target.closest('.mnav a')) toggleMenu(false);
});
const toggleMenu = on => { $('#mnav').classList.toggle('on', on); $('#menuBtn').setAttribute('aria-expanded', String(on)); };
$('#menuBtn').addEventListener('click', () => toggleMenu(!$('#mnav').classList.contains('on')));
/* sélecteur de langue */
const langBtn = $('#langBtn'), langMenu = $('#langMenu');
const langOpen = on => { if (!langMenu) return; langMenu.hidden = !on; langBtn.setAttribute('aria-expanded', String(on)); };
if (langBtn) {
  langBtn.addEventListener('click', e => { e.stopPropagation(); langOpen(langMenu.hidden); });
  document.addEventListener('click', e => { if (!e.target.closest('.lang')) langOpen(false); });
}
$('#cartBtn').addEventListener('click', () => openCart(true));
$('#closeCart').addEventListener('click', () => openCart(false));
$('#veil').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openCart(false); toggleMenu(false); langOpen(false); } });
/* appels aux fonctions du site (absentes dans l'aperçu : réponse claire) */
async function api(path, body) {
  try {
    const r = await fetch(ROOT + 'api/' + path, body ? {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)} : {});
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('json')) return {offline: true};
    return Object.assign({httpOk: r.ok}, await r.json());
  } catch (e) { return {offline: true}; }
}

/* lettre d'information */
const nl = $('#nl');
if (nl) nl.addEventListener('submit', async e => {
  e.preventDefault();
  const v = $('#nlEmail').value.trim(), msg = $('#nlMsg');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { msg.textContent = tr('Merci d\'indiquer une adresse email valide.'); return; }
  if (!$('#nlConsent').checked) { msg.textContent = tr('Merci de cocher la case d\'accord.'); return; }
  const r = await api('lettre', {email: v, consent: true});
  msg.textContent = r.offline ? tr('Aperçu : l\'inscription fonctionnera une fois le site en ligne.')
    : r.ok ? tr('Merci, vous êtes inscrit. À très bientôt.') : tr(r.error || 'Inscription impossible pour le moment.');
  if (r.ok) nl.reset();
});

/* pièces déjà vendues en ligne */
function markSold(slugs) {
  slugs.forEach(s => sold.add(s));
  $$('.card').forEach(c => { const b = c.querySelector('.add'); if (b && sold.has(b.dataset.slug)) { c.classList.add('sold'); b.disabled = true; if (b.classList.contains('ico')) { b.setAttribute('aria-label', tr('Vendue')); b.title = tr('Vendue'); } else b.textContent = tr('Vendue'); } });
  $$('.info .add').forEach(b => { if (sold.has(b.dataset.slug)) { b.disabled = true; b.textContent = tr('Cette pièce est vendue'); const st = $('.info .stock'); if (st) { st.textContent = tr('Vendue'); st.classList.add('gone'); } } });
  $$('[data-qty]').forEach(q => { if (sold.has(q.dataset.qty)) { q.textContent = tr('Épuisé'); q.classList.add('gone'); } });
  drawCart(); drawSummary();
}
/* stock en direct : quantités restantes des articles en plusieurs exemplaires */
function showQty(rest) {
  $$('[data-qty]').forEach(q => { const n = rest[q.dataset.qty]; if (typeof n === 'number') { q.textContent = n > 0 ? tr('En stock : ') + n : tr('Épuisé'); q.classList.toggle('gone', n <= 0); } });
}
api('vendus').then(r => { if (r.restants) showQty(r.restants); if ((r.vendus || []).length) markSold(r.vendus); });

/* page de commande */
const form = $('#orderForm');
const SHIP = window.GOR_SHIP || {};
function drawSummary() {
  if (!form) return;
  const items = cart.filter(s => !sold.has(s)).map(s => CAT[s]);
  $('#sumList').innerHTML = cart.length ? cart.map(line).join('')
    : '<p class="empty">' + tr('Votre panier est vide.') + ' <a href="boutique">' + tr('Voir la boutique') + '</a></p>';
  const ship = SHIP[$('#f-pays').value];
  const sub = items.reduce((a, p) => a + p.price, 0);
  $('#sumShip').textContent = typeof ship === 'number' ? (ship ? eur.format(ship) : tr('Offerte')) : tr('À confirmer');
  $('#sumTotal').textContent = eur.format(sub + (typeof ship === 'number' ? ship : 0));
  $('#orderPay').disabled = !items.length;
}
if (form) {
  try { const saved = JSON.parse(localStorage.getItem('gor-client') || '{}'); for (const [k, v] of Object.entries(saved)) { const el = $('#f-' + k); if (el && k !== 'message') el.value = v; } } catch (e) {}
  $('#f-pays').addEventListener('change', drawSummary);
  document.addEventListener('cartchange', drawSummary);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = $('#orderMsg'), btn = $('#orderPay');
    const customer = {};
    ['prenom', 'nom', 'email', 'telephone', 'adresse', 'complement', 'code_postal', 'ville', 'pays', 'message'].forEach(k => customer[k] = $('#f-' + k).value.trim());
    const need = ['prenom', 'nom', 'email', 'adresse', 'code_postal', 'ville'].find(k => !customer[k]);
    if (need) { msg.textContent = tr('Merci de compléter tous les champs obligatoires.'); $('#f-' + need).focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(customer.email)) { msg.textContent = tr('Merci d\'indiquer une adresse email valide.'); $('#f-email').focus(); return; }
    if (!$('#f-cgv').checked) { msg.textContent = tr('Merci d\'accepter les conditions générales de vente.'); return; }
    try { const {message, ...keep} = customer; localStorage.setItem('gor-client', JSON.stringify(keep)); } catch (e) {}
    btn.disabled = true; btn.textContent = tr('Préparation du paiement…'); msg.textContent = '';
    const r = await api('checkout', {items: cart.filter(s => !sold.has(s)), customer, cgv: true, lang: LOC});
    if (r.url) { location.href = r.url; return; }
    btn.disabled = false; btn.textContent = tr('Payer par carte');
    msg.textContent = r.offline ? tr('Aperçu : le paiement SumUp sera actif une fois le site en ligne. Votre formulaire est bien rempli.') : tr(r.error || 'Le paiement n\'a pas pu être préparé.');
    if (r.sold) markSold([r.sold]);
  });
  drawSummary();
}

/* page de remerciement */
const thanks = $('#thanks');
if (thanks) {
  const ref = new URLSearchParams(location.search).get('commande');
  const show = r => {
    const m = $('#thanksMsg');
    if (r.offline || !ref) { m.textContent = tr('Aucune commande à afficher.'); return; }
    if (r.status === 'PAYEE') {
      m.textContent = tr('Votre commande {ref} est confirmée et payée. Un email de confirmation vient de vous être envoyé ; vous recevrez le numéro de suivi Colissimo dès l\'expédition.').replace('{ref}', r.ref);
      $('#thanksList').innerHTML = r.items.map(i => `<div class="it"><b>${esc(i.name)}</b><span class="price">${eur.format(i.price)}</span></div>`).join('')
        + `<div class="sumrow"><span>${tr('Livraison')}</span><span>${r.shipping ? eur.format(r.shipping) : tr('Offerte')}</span></div><div class="sumrow total"><span>${tr('Total payé')}</span><b>${eur.format(r.total)}</b></div>`;
      const paid = new Set(r.items.map(i => i.slug)); cart = cart.filter(s => !paid.has(s)); save(); drawCart();
    } else if (r.status === 'EN_ATTENTE') {
      m.textContent = tr('Votre paiement est en cours de confirmation par SumUp…'); setTimeout(() => api('commande?ref=' + encodeURIComponent(ref)).then(show), 3000);
    } else if (r.status === 'DEJA_VENDUE') {
      markSold(r.sold);
      const names = r.items.filter(i => r.sold.includes(i.slug)).map(i => '« ' + ((window.GOR_NAMES || {})[i.slug] || i.name) + ' »').join(', ');
      m.textContent = (r.sold.length > 1 ? tr('Nous sommes désolés : {noms} ont été vendues à un autre client juste avant votre paiement. Votre paiement a été annulé et rien n\'a été débité.')
        : tr('Nous sommes désolés : {noms} a été vendue à un autre client juste avant votre paiement. Votre paiement a été annulé et rien n\'a été débité.')).replace('{noms}', names);
    } else if (r.status === 'PAYEE_DEJA_VENDUE') {
      markSold(r.sold);
      m.textContent = tr('Nous sommes désolés : une pierre de votre commande a été vendue à un autre client quelques instants avant votre paiement. Vous serez remboursé intégralement et nous vous contactons par email dans les plus brefs délais.');
    } else if (r.status === 'ECHOUEE' || r.status === 'EXPIREE') {
      m.textContent = tr('Le paiement n\'a pas abouti et rien n\'a été débité. Votre panier est intact : vous pouvez réessayer.');
    } else m.textContent = tr(r.error || 'Commande introuvable.');
  };
  api('commande?ref=' + encodeURIComponent(ref || '')).then(show);
}

/* boutique : filtres et tri */
const grid = $('#shopGrid');
if (grid) {
  const cards = $$('#shopGrid .card');
  let cat = 'all';
  const fromHash = () => { const h = location.hash.slice(1); if (h && $$('.chip').some(c => c.dataset.f === h)) cat = h; };
  const apply = () => {
    const sort = $('#sort').value;
    const vis = cards.filter(c => cat === 'all' || c.dataset.cat === cat);
    vis.sort((a, b) => sort === 'prix-asc' ? a.dataset.price - b.dataset.price
      : sort === 'prix-desc' ? b.dataset.price - a.dataset.price
      : a.dataset.name.localeCompare(b.dataset.name, LOC));
    cards.forEach(c => { c.hidden = !vis.includes(c); });
    vis.forEach(c => grid.appendChild(c));
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === cat)));
    $('#shopCount').textContent = (vis.length > 1 ? tr('{n} pièces') : tr('{n} pièce')).replace('{n}', vis.length);
  };
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    cat = c.dataset.f;
    try { history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat); } catch (e) {}
    apply();
  }));
  $('#sort').addEventListener('change', apply);
  window.addEventListener('hashchange', () => { fromHash(); apply(); });
  fromHash(); apply();
}

/* fiche produit : galerie */
const slides = $('#slides');
if (slides) {
  const imgs = $$('#slides img'), th = $$('.thumbs button');
  const go = i => { i = (i + imgs.length) % imgs.length; slides.scrollTo({left: i * slides.clientWidth, behavior: 'smooth'}); };
  const cur = () => Math.round(slides.scrollLeft / Math.max(1, slides.clientWidth));
  const mark = () => th.forEach((b, i) => b.setAttribute('aria-current', String(i === cur())));
  slides.addEventListener('scroll', () => requestAnimationFrame(mark), {passive: true});
  th.forEach((b, i) => b.addEventListener('click', () => go(i)));
  const pv = $('#prev'), nx = $('#next');
  if (pv) pv.addEventListener('click', () => go(cur() - 1));
  if (nx) nx.addEventListener('click', () => go(cur() + 1));
  slides.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(cur() - 1); if (e.key === 'ArrowRight') go(cur() + 1); });
  mark();
}

drawCart();
}
