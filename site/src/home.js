/* Accueil immersif : animations liées au défilement. Le contenu est déjà dans la page
   (généré par build.py) ; ce script ne fait que l'animer. Aucune dépendance. */
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const m = $('xManif');
if (m) m.innerHTML = m.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g, (a, tag, word) => tag ? tag : `<span class="x-w">${word}</span>`);

const slides = [...document.querySelectorAll('.x-frame .x-sl')];
const words = [...document.querySelectorAll('#xManif .x-w')];
const rows = [...document.querySelectorAll('.x-cats a.x-c')];
const peeks = [...document.querySelectorAll('#xPeek img')];
const hzImgs = [...document.querySelectorAll('.x-track .x-im img')];
let curW = -1, curC = -1, mouse = null;

function setWork(i) {
  if (i === curW || !slides[i]) return;
  const first = curW < 0; curW = i;
  const d = slides[i].dataset, t = $('xTxt');
  if ($('xNum')) $('xNum').textContent = String(i + 1).padStart(2, '0');
  const go = () => { $('xName').textContent = d.name; $('xMeta').textContent = d.meta; $('xPrice').textContent = d.price; $('xLink').href = d.href; t.classList.remove('x-out'); };
  if (first || reduce) go(); else { t.classList.add('x-out'); setTimeout(go, 280); }
}
function setCat(i) {
  if (i === curC) return; curC = i;
  rows.forEach((r, k) => r.classList.toggle('x-on', k === i));
  peeks.forEach((p, k) => p.classList.toggle('x-on', k === i));
  $('xPeek').classList.toggle('x-on', i >= 0);
}

function frame() {
  const vh = innerHeight, y = scrollY;
  /* héros : la pierre recule, le logo s'efface, un voile tombe */
  const hp = clamp(y / (vh * 0.9));
  if (!reduce) {
    $('xHeroPh').style.transform = `scale(${1.18 - hp * 0.18}) translateY(${hp * -4}%)`;
    $('xLogo').style.transform = `translateY(${hp * -50}px) scale(${1 + hp * 0.18})`;
    $('xLogo').style.opacity = 1 - clamp(hp * 1.3);
    $('xTopLogo').style.opacity = clamp((hp - 0.45) * 2.5);
  }
  $('xVeil').style.opacity = clamp((hp - 0.45) * 1.6) * 0.9;
  /* manifeste : les mots s'allument au fil de la lecture */
  if (m) {
    const mr = m.getBoundingClientRect();
    const lit = Math.round(clamp((vh * 0.82 - mr.top) / (mr.height + vh * 0.25)) * words.length * 1.08);
    words.forEach((w, k) => w.classList.toggle('x-on', k < lit));
  }
  /* pièces : chaque tranche de défilement dévoile la suivante, bord fondu */
  const wk = $('xWork');
  if (wk && slides.length) {
    const wr = wk.getBoundingClientRect();
    const wp = clamp(-wr.top / (wk.offsetHeight - vh));
    const n = slides.length, f = wp * (n - 1);
    slides.forEach((s, k) => {
      const t = k === 0 ? 1 : ease(clamp((f - (k - 1) - 0.25) / 0.5));
      const e = (1 - t) * 112 - 12, g = `linear-gradient(#0000 ${e}%, #000 ${e + 12}%)`;
      s.style.webkitMaskImage = g; s.style.maskImage = g; s.style.zIndex = k;
      const im = s.firstElementChild;
      if (im && !reduce) { im.style.transform = `scale(${1.25 - t * 0.25}) translateY(${(f - k) * -3}%)`; im.style.filter = t > 0 && t < 1 ? `blur(${((1 - t) * 5).toFixed(1)}px)` : ''; }
    });
    setWork(Math.min(n - 1, Math.floor(f + 0.5)));
    $('xBar').style.width = (wp * 100) + '%';
  }
  /* atelier : volet qui s'ouvre + photo qui glisse */
  const sh = $('xShot'), sr = sh.getBoundingClientRect();
  const so = clamp((vh * 0.95 - sr.top) / (vh * 0.6));
  sh.style.clipPath = reduce ? 'none' : `inset(0 ${(1 - ease(so)) * 100}% 0 0 round 22px)`;
  if (!reduce) sh.firstElementChild.style.transform = `translateY(${-clamp((vh - sr.top) / (vh + sr.height)) * 15}%)`;
  /* lapidaire : le portrait s'ouvre en grand */
  if (!reduce) {
    const pc = $('xPic'), pr = ease(clamp((vh - pc.getBoundingClientRect().top) / (vh * 0.85)));
    pc.style.clipPath = `inset(${(1 - pr) * 10}% ${(1 - pr) * 14}% ${(1 - pr) * 10}% ${(1 - pr) * 14}% round 28px)`;
    pc.firstElementChild.style.transform = `scale(${1.3 - pr * 0.3})`;
  }
  /* univers : sur téléphone, la ligne au centre de l'écran est active */
  if (!mouse) {
    let best = -1, bd = 1e9;
    rows.forEach((r, k) => { const b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - vh * 0.5); if (d < bd && d < vh * 0.3) { bd = d; best = k; } });
    setCat(best);
    if (best >= 0) { const b = rows[best].getBoundingClientRect(); $('xPeek').style.left = (innerWidth < 760 ? innerWidth - $('xPeek').offsetWidth / 2 - 10 : innerWidth * 0.75) + 'px'; $('xPeek').style.top = (b.top + b.height / 2) + 'px'; }
  }
  /* vitrine : le défilement vertical fait glisser la galerie */
  const hz = $('xHz'), hr = hz.getBoundingClientRect(), tr = $('xTrack');
  const hpg = clamp(-hr.top / (hz.offsetHeight - vh));
  tr.style.transform = `translateX(${-hpg * (tr.scrollWidth - innerWidth)}px)`;
  if (!reduce) hzImgs.forEach(im => { const b = im.parentNode.getBoundingClientRect(); const c = (b.left + b.width / 2) / innerWidth - 0.5; im.style.transform = `translateX(${-8 - c * 14}%)`; });
}
let q = false;
const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; frame(); }); } };
addEventListener('scroll', ask, {passive: true});
addEventListener('resize', ask);

if (matchMedia('(hover: hover)').matches) {
  rows.forEach((r, k) => {
    r.addEventListener('mouseenter', () => { mouse = true; setCat(k); });
    r.addEventListener('mouseleave', () => setCat(-1));
  });
  const cats = $('xCats');
  cats.addEventListener('mousemove', e => { $('xPeek').style.left = e.clientX + 'px'; $('xPeek').style.top = e.clientY + 'px'; });
  cats.addEventListener('mouseleave', () => { mouse = null; ask(); });
}

/* chiffres qui défilent + blocs qui apparaissent */
const count = el => {
  const to = +el.dataset.n, d = +el.dataset.d, sm = el.querySelector('small').outerHTML, t0 = performance.now(), dur = 1600;
  const fmt = v => v.toLocaleString(document.documentElement.lang || 'fr', {minimumFractionDigits: d, maximumFractionDigits: d});
  const step = now => { const t = clamp((now - t0) / dur); el.innerHTML = fmt(to * (1 - Math.pow(1 - t, 4))) + sm; if (t < 1) requestAnimationFrame(step); };
  if (reduce) el.innerHTML = fmt(to) + sm; else requestAnimationFrame(step);
};
const show = el => { el.classList.add('x-shown'); const b = el.querySelector('b[data-n]'); if (b) count(b); };
const targets = document.querySelectorAll('.x-rv,#xSteps');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), {threshold: .25});
  targets.forEach(el => io.observe(el));
} else targets.forEach(show);
frame();
}
