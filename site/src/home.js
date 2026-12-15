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

/* Ouverture « La genèse » : des points de lumière tirés de la photo se rassemblent pour
   former la pierre, la vraie photo apparaît, puis le logo et la phrase. Une fois par
   visite ; un toucher, un défilement ou une touche la passent. */
{
const box = document.getElementById('xIntro');
if (box) {
  const cv = box.querySelector('.x-in-cv'), ph = box.querySelector('.x-in-ph'), logo = box.querySelector('.x-in-logo'), q = box.querySelector('.x-in-q');
  const [x0, y0, x1, y1] = box.dataset.box.split(',').map(Number), W = +box.dataset.w, H = +box.dataset.h;
  const g = cv.getContext('2d'), clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = t => 1 - Math.pow(1 - clamp(t), 3), io = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  let parts = [], t0 = 0, done = false, ox = 0, oy = 0;
  /* « moins d'animations » demandé : pas de particules, seulement la photo, le logo et la phrase en fondu */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const end = () => {
    if (done) return; done = true;
    try { sessionStorage.setItem('gor-intro', '1'); } catch (e) {}
    box.classList.add('x-gone'); document.documentElement.classList.remove('x-intro-on');
    setTimeout(() => box.remove(), 900);
  };
  function layout() {
    const vw = innerWidth, vh = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = vw * dpr; cv.height = vh * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* pierre au centre de l'écran, un peu au-dessus du milieu ; photo à sa taille réelle */
    const cy = vh * 0.38, sx = (x0 + x1) / 2, sy = (y0 + y1) / 2;
    ox = vw / 2 - sx; oy = cy - sy;
    box.style.setProperty('--y', cy + 'px');
    box.style.setProperty('--dx', (-sx) + 'px'); box.style.setProperty('--dy', (-sy) + 'px');
    ph.style.left = (vw / 2) + 'px';
  }
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const cg = c.getContext('2d'); cg.drawImage(img, 0, 0, W, H);
    let d; try { d = cg.getImageData(0, 0, W, H).data; } catch (e) { return end(); }
    /* contour de la pierre : rectangle à pans coupés inscrit dans la boîte */
    const cx = (x0 + x1) / 2, cyy = (y0 + y1) / 2, hw = (x1 - x0) / 2, hh = (y1 - y0) / 2, cut = Math.min(hw, hh) * .28;
    const inside = (x, y) => { const ax = Math.abs(x - cx), ay = Math.abs(y - cyy); return ax <= hw && ay <= hh && (ax - (hw - cut)) + (ay - (hh - cut)) <= cut; };
    const step = innerWidth < 600 ? 1.6 : 1.3;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) {
      if (!inside(x, y)) continue;
      const i = (Math.round(y) * W + Math.round(x)) * 4;
      parts.push({x, y, a: rnd() * Math.PI * 2, r: 30 + rnd() * 520, col: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`, warm: rnd() < .45, dl: rnd() * .5});
    }
    layout(); addEventListener('resize', layout);
    t0 = performance.now() - (calm ? 2100 : 0); requestAnimationFrame(draw);
    /* un toucher la passe, mais pas avant d'avoir vu la pierre se former (évite qu'un geste au chargement l'annule) */
    setTimeout(() => ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(ev => addEventListener(ev, end, {once: true, passive: true})), calm ? 400 : 1200);
  };
  img.onerror = end;
  setTimeout(() => { if (!t0) end(); }, 4000);  /* photo trop lente : on n'attend pas sur un écran noir */
  img.src = ph.currentSrc || ph.src;
  function draw(now) {
    if (done) return;
    const t = (now - t0) / 1000, vw = innerWidth, vh = innerHeight, ccx = vw / 2, ccy = vh * .38;
    g.clearRect(0, 0, vw, vh);
    const fadeP = ease((t - 2.3) / .8);
    if (fadeP < 1 && !calm) {
      g.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        const k = io((t - .3 - p.dl) / 1.7), sw = (1 - k) * 2.2 + t * .25, r = p.r * (1 - k);
        const X = (ccx + Math.cos(p.a + sw) * r) * (1 - k) + (p.x + ox) * k, Y = (ccy + Math.sin(p.a + sw) * r * 1.3) * (1 - k) + (p.y + oy) * k;
        g.globalAlpha = (.75 - fadeP * .75) * (.3 + .6 * k);
        g.fillStyle = k < .7 ? (p.warm ? '#e6d3ad' : '#c7b8db') : p.col;
        g.fillRect(X, Y, 1.5, 1.5);
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    ph.style.opacity = fadeP;
    logo.style.opacity = ease((t - 2.6) / .6); logo.style.translate = `0 ${(1 - ease((t - 2.6) / .6)) * 14}px`;
    q.style.opacity = ease((t - 2.9) / .6); q.style.translate = `0 ${(1 - ease((t - 2.9) / .6)) * 14}px`;
    if (t > 4.6) return end();
    requestAnimationFrame(draw);
  }
}
}
