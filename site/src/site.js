/* Gems of Rod : panier, menu, boutique et galerie. Aucune dépendance. */
{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const ROOT = document.documentElement.dataset.root || '';
const CAT = window.GOR_CAT || {};
const eur = new Intl.NumberFormat('fr-FR', {style: 'currency', currency: 'EUR'});
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/* panier : une ligne par article, quantité 1 (pièces uniques) */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('gor-cart') || '[]').filter(s => CAT[s]); } catch (e) {}
const save = () => { try { localStorage.setItem('gor-cart', JSON.stringify(cart)); } catch (e) {} };

function drawCart() {
  const c = $('#count');
  if (c) { c.textContent = cart.length || ''; c.dataset.n = cart.length; }
  const list = $('#cartList');
  if (!list) return;
  list.innerHTML = cart.length ? cart.map(s => { const p = CAT[s]; return `<div class="it"><img src="${ROOT}${esc(p.img)}" alt="" loading="lazy"><div><b>${esc(p.name)}</b><button data-rm="${esc(s)}">Retirer</button></div><span class="price">${eur.format(p.price)}</span></div>`; }).join('')
    : '<p class="empty">Votre panier est vide.</p>';
  $('#total').textContent = eur.format(cart.reduce((a, s) => a + CAT[s].price, 0));
  $$('.add').forEach(b => { const inCart = cart.includes(b.dataset.slug); b.classList.toggle('done', inCart); b.textContent = inCart ? 'Dans le panier' : (b.dataset.label || 'Ajouter au panier'); });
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
    if (cart.includes(s)) { openCart(true); return; }
    cart.push(s); save(); drawCart();
    const c = $('#count'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    toast('Ajouté au panier : ' + CAT[s].name);
  }
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart = cart.filter(x => x !== rm.dataset.rm); save(); drawCart(); }
  if (e.target.closest('.mnav a')) toggleMenu(false);
});
const toggleMenu = on => { $('#mnav').classList.toggle('on', on); $('#menuBtn').setAttribute('aria-expanded', String(on)); };
$('#menuBtn').addEventListener('click', () => toggleMenu(!$('#mnav').classList.contains('on')));
$('#cartBtn').addEventListener('click', () => openCart(true));
$('#closeCart').addEventListener('click', () => openCart(false));
$('#veil').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openCart(false); toggleMenu(false); } });
$('#pay').addEventListener('click', () => {
  $('#payMsg').textContent = cart.length
    ? 'Le paiement sécurisé SumUp sera branché avant la mise en ligne : aucune somme n\'est débitée pour l\'instant.'
    : 'Ajoutez d\'abord une pierre au panier.';
});

/* lettre d'information */
const nl = $('#nl');
if (nl) nl.addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#nlEmail').value.trim();
  $('#nlMsg').textContent = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
    ? 'Merci. L\'inscription sera active dès la mise en ligne du site.'
    : 'Merci d\'indiquer une adresse email valide.';
});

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
      : a.dataset.name.localeCompare(b.dataset.name, 'fr'));
    cards.forEach(c => { c.hidden = !vis.includes(c); });
    vis.forEach(c => grid.appendChild(c));
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === cat)));
    $('#shopCount').textContent = vis.length + (vis.length > 1 ? ' pièces' : ' pièce');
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
