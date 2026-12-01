// Gravures (demande de Sébastien, 30/11/2026) : un motif ou un texte se pose d'abord comme un
// calque (film translucide qui épouse la surface : plateau de chevalière, dessus de l'anneau ou
// intérieur de l'anneau), se place aux flèches, puis le bouton « Graver » l'incruste pour de bon :
// le métal est réellement creusé (soustraction booléenne manifold) ou le motif sort en relief.
// Les motifs sont dessinés à plat (traits d'épaisseur fixe en mm, aplats, points), réunis en une
// seule section 2D par manifold, extrudés puis enroulés sur la surface. Unités mm.
import * as THREE from 'three';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { profilePt, solidify } from './geom.js';
import FONTS from './fonts.json' with { type: 'json' };

let CSG = null;
export function setEngraveCSG(wasm) { CSG = wasm; }
export const csg = () => CSG;                          // moteur booléen (mode Dessin : fils plats et plaques)
export const engraveReady = () => !!CSG;
// Les objets manifold (solides, sections) vivent dans la mémoire WASM : on les libère dès qu'ils ne servent plus,
// sinon une longue séance (ou les 1 500 cas de npm test) finit par la saturer.
export const free = (...xs) => { for (const x of xs) try { if (x && typeof x.delete === 'function') x.delete(); } catch (e) { /* déjà libéré */ } };
// remplace a par b (résultat d'une opération sur a) en libérant a
const swap = (a, b) => { if (a !== b) free(a); return b; };

export const FONT_STYLES = [
  ['serif', 'Romaine'], ['classique', 'Classique'], ['baton', 'Bâton'], ['capitales', 'Capitales romaines'], ['decorative', 'Capitales décoratives'],
  ['didot', 'Didot'], ['garamond', 'Garamond'], ['anglaise', 'Anglaise'], ['calligraphie', 'Calligraphie'], ['parisienne', 'Parisienne'],
  ['fleurie', 'Script fleuri'], ['gothique', 'Gothique'], ['onciale', 'Onciale'], ['art-deco', 'Art déco'], ['moderne', 'Moderne'],
];
export const isEngraving = type => type === 'gravure' || type === 'texte' || type === 'image';
export const ENGRAVE_ON = [['plateau', 'Plateau'], ['anneau', 'Anneau (dessus)'], ['interieur', 'Intérieur de l’anneau']];

// ---------- Outils de dessin (coordonnées normalisées : largeur 1, centrée) ----------
const TAU = Math.PI * 2;
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const circ = (cx, cy, r, n = 28, a0 = 0, a1 = TAU) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const ring = (cx, cy, r, n = 32) => circ(cx, cy, r, n).slice(0, -1);              // contour fermé (aplat)
const cubic = (p0, p1, p2, p3, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); });
const path = (...segs) => segs.reduce((o, s, i) => o.concat(i ? s.slice(1) : s), []);   // segments bout à bout
const rot = (pts, a, cx = 0, cy = 0) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const move = (pts, dx, dy, k = 1) => pts.map(([x, y]) => [dx + x * k, dy + y * k]);
const flipX = pts => pts.map(([x, y]) => [-x, y]);
const star = (cx, cy, R, r, n = 5, a0 = Math.PI / 2) => Array.from({ length: 2 * n }, (_, i) => { const a = a0 + i * Math.PI / n, q = i % 2 ? r : R; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; });
const almond = (x0, y0, x1, y1, w) => {                // feuille en amande d'un point à l'autre
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w, ny = dx / L * w;
  return path(cubic([x0, y0], [mx + nx * 1.3 - dx * 0.25, my + ny * 1.3 - dy * 0.25], [mx + nx * 1.3 + dx * 0.25, my + ny * 1.3 + dy * 0.25], [x1, y1], 10),
    cubic([x1, y1], [mx - nx * 1.3 + dx * 0.25, my - ny * 1.3 + dy * 0.25], [mx - nx * 1.3 - dx * 0.25, my - ny * 1.3 - dy * 0.25], [x0, y0], 10)).slice(0, -1);
};
const heart = (cx, cy, s, n = 40) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU; return [cx + s * 16 * Math.sin(t) ** 3 / 17, cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]; });
const clipSeg = (a, b, H) => {                          // segment coupé au cadre [-0.5, 0.5] × [-H/2, H/2]
  let t0 = 0, t1 = 1; const d = [b[0] - a[0], b[1] - a[1]];
  for (const [p, q] of [[-d[0], a[0] + 0.5], [d[0], 0.5 - a[0]], [-d[1], a[1] + H / 2], [d[1], H / 2 - a[1]]]) {
    if (Math.abs(p) < 1e-12) { if (q < 0) return null; continue; }
    const r = q / p; if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r);
  }
  return t0 < t1 ? [[a[0] + d[0] * t0, a[1] + d[1] * t0], [a[0] + d[0] * t1, a[1] + d[1] * t1]] : null;
};
const hatch = (ang, step, H) => {                       // hachures parallèles couvrant le cadre
  const out = [], c = Math.cos(ang), s = Math.sin(ang), R = Math.hypot(0.5, H / 2) + step;
  for (let o = -R; o <= R; o += step) { const q = clipSeg([-s * o - c * R, c * o - s * R], [-s * o + c * R, c * o + s * R], H); if (q) out.push(q); }
  return out;
};

// ---------- Catalogue des motifs à graver : [id, nom, famille, rapport hauteur/largeur, dessin] ----------
// dessin(H, rnd) → { lines: [polylignes], fills: [contours pleins], dots: [[x, y, r]] } en coordonnées normalisées.
const P = [];
const def = (id, label, family, H, draw) => P.push({ id, label, family, H, draw });

// Effets naturels
def('ecorce', 'Écorce', 'Effets naturels', 1, (H, rnd) => {
  const lines = [];
  for (let i = 0; i < 13; i++) {
    const x0 = -0.46 + i / 12 * 0.92, ph = rnd() * 6; let y = -H / 2;
    while (y < H / 2) {
      const len = 0.12 + rnd() * 0.35, y1 = Math.min(H / 2, y + len), pts = [];
      for (let k = 0; k <= 12; k++) { const yy = y + (y1 - y) * k / 12; pts.push([x0 + 0.018 * Math.sin(yy * 17 + ph) + 0.008 * Math.sin(yy * 53 + ph * 2), yy]); }
      lines.push(pts); y = y1 + 0.03 + rnd() * 0.05;
    }
  }
  return { lines };
});
def('bois', 'Veines de bois', 'Effets naturels', 0.75, (H) => {
  const lines = [], kx = 0.12, ky = 0.02;
  for (let r = 1; r <= 3; r++) lines.push(ring(kx, ky, 0.035 * r, 30).concat([[kx + 0.035 * r, ky]]).map(([x, y]) => [x, ky + (y - ky) * 0.6]));
  for (let j = 0; j < 14; j++) {
    const y0 = -H / 2 + 0.02 + j / 13 * (H - 0.04), side = y0 > ky ? 1 : -1, pts = [];
    for (let k = 0; k <= 50; k++) { const x = -0.5 + k / 50; pts.push([x, y0 + side * 0.13 * Math.exp(-((x - kx) ** 2) / 0.03) / (1 + Math.abs(y0 - ky) * 7) + 0.008 * Math.sin(x * 9 + j)]); }
    lines.push(pts);
  }
  return { lines };
});
def('martele', 'Martelé', 'Effets naturels', 1, (H, rnd) => {
  const dots = [];
  for (let y = -H / 2 + 0.05, row = 0; y < H / 2; y += 0.085, row++) for (let x = -0.46 + (row % 2) * 0.045; x < 0.5; x += 0.09) dots.push([x + (rnd() - 0.5) * 0.025, y + (rnd() - 0.5) * 0.025, 0.03 + rnd() * 0.012]);
  return { dots };
});
def('sable', 'Sablé', 'Effets naturels', 1, (H, rnd) => ({ dots: Array.from({ length: 520 }, () => [rnd() - 0.5, (rnd() - 0.5) * H, 0.009 + rnd() * 0.006]) }));
def('craquele', 'Craquelé (pierre)', 'Effets naturels', 1, (H, rnd) => {
  const n = 7, m = Math.round(n * H), pt = [];
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    const edge = i === 0 || i === n || j === 0 || j === m;
    pt.push([-0.5 + i / n + (edge ? 0 : (rnd() - 0.5) * 0.1), -H / 2 + j / m * H + (edge ? 0 : (rnd() - 0.5) * 0.1)]);
  }
  const at = (i, j) => pt[j * (n + 1) + i], lines = [];
  const crack = (a, b) => { const pts = []; for (let k = 0; k <= 5; k++) { const t = k / 5, w = k % 5 ? (rnd() - 0.5) * 0.025 : 0; pts.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) * w, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) * w]); } return pts; };
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    if (i < n && j > 0 && j < m && rnd() > 0.12) lines.push(crack(at(i, j), at(i + 1, j)));
    if (j < m && i > 0 && i < n && rnd() > 0.12) lines.push(crack(at(i, j), at(i, j + 1)));
  }
  return { lines };
});
def('vagues', 'Vagues', 'Effets naturels', 0.6, (H) => {
  const lines = [], r = 0.125;
  for (let row = 0, y = -H / 2; y < H / 2 + r; y += r * 0.6, row++) for (let x = -0.5 + (row % 2) * r; x < 0.5 + r; x += 2 * r)
    if (x - r >= -0.5 - 1e-6 && x + r <= 0.5 + 1e-6 && y + r <= H / 2) for (const k of [1, 0.55]) lines.push(circ(x, y, r * k, 18, 0, Math.PI));
  return { lines };
});
def('ecailles', 'Écailles', 'Effets naturels', 1, (H) => {
  const lines = [], r = 0.09;
  for (let row = 0, y = H / 2; y > -H / 2 - r; y -= r * 0.75, row++) for (let x = -0.5 + (row % 2) * r; x < 0.5 + r; x += 2 * r)
    lines.push(circ(x, y, r, 14, Math.PI, TAU).filter(([a, b]) => a >= -0.5 && a <= 0.5 && b >= -H / 2));
  return { lines: lines.filter(l => l.length > 1) };
});
def('nid', 'Nid d’abeille', 'Effets naturels', 1, (H) => {
  const lines = [], r = 0.07, w = r * Math.sqrt(3);
  for (let row = 0, y = -H / 2; y < H / 2 + r; y += 1.5 * r, row++) for (let x = -0.5 + (row % 2) * w / 2; x < 0.5 + w; x += w) {
    const hex = Array.from({ length: 7 }, (_, i) => [x + r * Math.cos(Math.PI / 6 + i * Math.PI / 3), y + r * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
    for (let i = 0; i < 6; i++) { const q = clipSeg(hex[i], hex[i + 1], H); if (q) lines.push(q); }
  }
  return { lines };
});
def('montagnes', 'Montagnes', 'Effets naturels', 0.55, (H, rnd) => {
  const ridge = (y0, amp, peaks) => { const pts = [[-0.5, y0]]; for (let i = 0; i < peaks; i++) { const x0 = -0.5 + i / peaks, x1 = -0.5 + (i + 1) / peaks; pts.push([(x0 + x1) / 2 + (rnd() - 0.5) * 0.04, y0 + amp * (0.6 + rnd() * 0.4)], [x1, y0 + (rnd() - 0.5) * 0.03]); } return pts; };
  const back = ridge(-0.02, 0.22, 3), front = ridge(-H / 2 + 0.06, 0.16, 4);
  const snow = back.filter((_, i) => i % 2 === 1).map(([x, y]) => [[x - 0.04, y - 0.06], [x - 0.01, y - 0.035], [x + 0.015, y - 0.065], [x + 0.045, y - 0.05]]);
  return { lines: [back, front, ...snow], fills: [ring(0.3, H / 2 - 0.1, 0.06, 24)] };
});
def('feuille', 'Feuille nervurée', 'Effets naturels', 1.5, (H) => {
  const top = H / 2 - 0.03, bot = -H / 2 + 0.12, lines = [almond(0, bot, 0, top, 0.32).concat([[0, bot]]), [[0, -H / 2], [0, top - 0.05]]];
  for (let i = 1; i <= 5; i++) { const y = bot + (top - bot) * i / 6.2, s = Math.sin(Math.PI * i / 6.2) * 0.33; for (const sg of [-1, 1]) lines.push([[0, y], [sg * s * 0.55, y + 0.07], [sg * s * 0.9, y + 0.15]]); }
  return { lines };
});
def('fougere', 'Fougère', 'Effets naturels', 1.8, (H) => {
  const stem = Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [0.08 * Math.sin(t * 2.2), -H / 2 + t * H * 0.97]; }), lines = [stem];
  for (let i = 2; i < 20; i++) { const [x, y] = stem[i], L = 0.42 * Math.sin(Math.PI * (i / 20) ** 0.8) + 0.04; for (const sg of [-1, 1]) lines.push(almond(x, y, x + sg * L, y + 0.09, 0.035).concat([[x, y]])); }
  return { lines };
});
def('plume', 'Plume', 'Effets naturels', 2, (H, rnd) => {
  const shaft = Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [0.06 * Math.sin(t * 2.5), -H / 2 + t * H]; }), lines = [shaft];
  for (let i = 5; i < 20; i++) {
    const [x, y] = shaft[i], w = 0.42 * Math.sin(Math.PI * (i - 4) / 16) ** 0.7;
    for (const sg of [-1, 1]) if (rnd() > 0.12) lines.push([[x, y], [x + sg * w * 0.6, y + 0.04], [x + sg * w, y + 0.13]]);
  }
  return { lines };
});
def('branche', 'Branche d’olivier', 'Effets naturels', 0.45, (H) => {
  const stem = Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [-0.48 + t * 0.96, -0.05 * Math.sin(t * Math.PI) + 0.02]; }), fills = [];
  for (let i = 2; i < 24; i += 2) { const [x, y] = stem[i], sg = (i / 2) % 2 ? 1 : -1; fills.push(almond(x, y, x + 0.08, y + sg * 0.15, 0.03)); }
  fills.push(ring(-0.1, -0.12, 0.035, 20), ring(0.22, 0.13, 0.03, 20));
  return { lines: [stem], fills };
});
def('rose', 'Rose', 'Effets naturels', 1, () => {
  const sp = Array.from({ length: 70 }, (_, i) => { const t = i / 69 * 3.2 * Math.PI, r = 0.02 + 0.06 * t / (3.2 * Math.PI); return [r * Math.cos(t), 0.08 + r * Math.sin(t)]; }), lines = [sp];
  for (let k = 0; k < 5; k++) lines.push(rot(circ(0, 0.08 + 0.17, 0.12, 14, Math.PI * 1.15, Math.PI * 1.85), k * TAU / 5, 0, 0.08));
  lines.push(cubic([0, -0.05], [0.02, -0.2], [-0.02, -0.3], [0, -0.47]));
  return { lines, fills: [almond(0, -0.26, 0.22, -0.18, 0.06), almond(0, -0.34, -0.2, -0.3, 0.05)] };
});
def('arbre', 'Arbre de vie', 'Effets naturels', 1, (H) => {
  const lines = [circ(0, 0, 0.48, 64)];
  const grow = (x, y, a, L, d) => { if (d === 0) return; const x1 = x + L * Math.cos(a), y1 = y + L * Math.sin(a); lines.push([[x, y], [x1, y1]]); for (const da of [-0.45, 0.45]) grow(x1, y1, a + da, L * 0.72, d - 1); };
  lines.push([[0, -0.1], [0, 0.04]]); grow(0, 0.04, Math.PI / 2, 0.13, 5);
  const root = (a, L, d, x = 0, y = -0.1) => { if (!d) return; const x1 = x + L * Math.cos(a), y1 = y + L * Math.sin(a); lines.push([[x, y], [x1, y1]]); root(a - 0.3, L * 0.7, d - 1, x1, y1); root(a + 0.3, L * 0.7, d - 1, x1, y1); };
  root(-Math.PI / 2, 0.12, 4);
  return { lines: lines.map(l => l.map(([x, y]) => { const r = Math.hypot(x, y); return r > 0.47 ? [x * 0.47 / r, y * 0.47 / r] : [x, y]; })) };
});
def('soleil', 'Soleil', 'Effets naturels', 1, () => {
  const lines = [circ(0, 0, 0.17, 40)];
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r0 = 0.22, r1 = i % 2 ? 0.37 : 0.47; lines.push(i % 2 ? [[r0 * Math.cos(a), r0 * Math.sin(a)], [r1 * Math.cos(a), r1 * Math.sin(a)]] : Array.from({ length: 9 }, (_, k) => { const r = r0 + (r1 - r0) * k / 8, w = 0.04 * Math.sin(k * 1.6); return [r * Math.cos(a) - w * Math.sin(a), r * Math.sin(a) + w * Math.cos(a)]; })); }
  return { lines };
});
def('lune', 'Lune et étoiles', 'Effets naturels', 1, () => {
  const cres = [];                                     // croissant : grand arc extérieur, petit arc intérieur
  for (let i = 0; i <= 40; i++) { const a = Math.PI * 0.3 + i / 40 * Math.PI * 1.4; cres.push([-0.08 + 0.36 * Math.cos(a), 0.36 * Math.sin(a)]); }
  for (let i = 40; i >= 0; i--) { const a = Math.PI * 0.42 + i / 40 * Math.PI * 1.16; cres.push([0.07 + 0.29 * Math.cos(a) * 0.95, 0.29 * Math.sin(a) * 1.05]); }
  return { fills: [cres, star(0.28, 0.24, 0.09, 0.035), star(0.33, -0.12, 0.06, 0.024), star(0.14, 0.02, 0.045, 0.018)] };
});
// Ornements
def('rinceaux', 'Rinceaux', 'Ornements', 0.42, (H) => {
  const stem = Array.from({ length: 61 }, (_, i) => { const x = -0.5 + i / 60; return [x, 0.07 * Math.sin(x * TAU * 2)]; }), lines = [stem];
  for (let k = 0; k < 4; k++) {
    const x0 = -0.375 + k * 0.25, sg = k % 2 ? -1 : 1, cx = x0 + 0.05, cy = sg * 0.06;
    lines.push(Array.from({ length: 36 }, (_, i) => { const t = i / 35 * 4.4, r = 0.11 * (1 - t / 5.2); return [cx + r * Math.cos(sg * t + Math.PI), cy + sg * 0.05 + r * Math.sin(sg * t + Math.PI)]; }));
    lines.push(almond(x0 - 0.04, 0.07 * Math.sin((x0 - 0.04) * TAU * 2), x0 - 0.12, -sg * 0.15, 0.025).concat([[x0 - 0.04, 0.07 * Math.sin((x0 - 0.04) * TAU * 2)]]));
  }
  return { lines };
});
def('grecque', 'Frise grecque', 'Ornements', 0.25, () => {
  const u = 0.125, pts = [];
  for (let k = 0; k < 8; k++) { const x = -0.5 + k * u; pts.push([x, -0.09], [x + 0.75 * u, -0.09], [x + 0.75 * u, 0.09], [x + 0.25 * u, 0.09], [x + 0.25 * u, -0.02], [x + 0.5 * u, -0.02], [x + 0.5 * u, 0.04]); }
  return { lines: [pts.map(([x, y]) => [x, y]), [[-0.5, -0.115], [0.5, -0.115]], [[-0.5, 0.115], [0.5, 0.115]]] };
});
def('guilloche', 'Guilloché rosace', 'Ornements', 1, () => ({ lines: Array.from({ length: 12 }, (_, i) => Array.from({ length: 181 }, (_, k) => { const t = k / 180 * TAU, r = 0.3 + 0.15 * Math.sin(8 * t + i * TAU / 12 / 8 * 3); return [r * Math.cos(t), r * Math.sin(t)]; })) }));
def('guilloche-onde', 'Guilloché ondé', 'Ornements', 1, (H) => ({ lines: Array.from({ length: 16 }, (_, j) => Array.from({ length: 61 }, (_, k) => { const x = -0.5 + k / 60; return [x, -H / 2 + 0.03 + j / 15 * (H - 0.06) + 0.025 * Math.sin(x * TAU * 3 + j * 0.5)]; })) }));
def('clous', 'Clous de Paris', 'Ornements', 1, (H) => ({ lines: [...hatch(Math.PI / 4, 0.09, H), ...hatch(-Math.PI / 4, 0.09, H)] }));
def('stries', 'Stries (rainures)', 'Ornements', 1, (H) => ({ lines: hatch(0, 0.07, H) }));
def('chevrons', 'Chevrons', 'Ornements', 1, (H) => ({ lines: Array.from({ length: 9 }, (_, j) => { const y = -H / 2 + 0.06 + j / 8 * (H - 0.18); return Array.from({ length: 9 }, (_, i) => [-0.5 + i / 8, y + (i % 2) * 0.09]); }) }));
def('damier', 'Damier', 'Ornements', 1, (H) => { const fills = [], n = 8, s = 1 / n; for (let j = 0; j < Math.round(n * H); j++) for (let i = 0; i < n; i++) if ((i + j) % 2 === 0) { const x = -0.5 + i * s, y = -H / 2 + j * s; fills.push([[x, y], [x + s, y], [x + s, y + s], [x, y + s]]); } return { fills }; });
def('corde', 'Corde torsadée', 'Ornements', 0.18, () => {
  const lines = [[[-0.5, -0.07], [0.5, -0.07]], [[-0.5, 0.07], [0.5, 0.07]]];
  for (let x = -0.47; x < 0.48; x += 0.055) lines.push(cubic([x - 0.025, -0.07], [x - 0.005, -0.02], [x + 0.005, 0.02], [x + 0.03, 0.07], 6));
  return { lines };
});
def('perles', 'Rang de perles', 'Ornements', 0.1, () => ({ dots: Array.from({ length: 14 }, (_, i) => [-0.465 + i / 13 * 0.93, 0, 0.03]) }));
def('filet', 'Filet d’encadrement', 'Ornements', 0.8, (H) => ({ lines: [ring(0, 0, 0.5, 64).map(([x, y]) => [x * 0.97, y * H * 0.97]).concat([[0.485, 0]])], frame: 1 }));
def('double-filet', 'Double filet', 'Ornements', 0.8, (H) => ({ lines: [0.97, 0.86].map(k => ring(0, 0, 0.5, 64).map(([x, y]) => [x * k, y * H * k]).concat([[0.5 * k, 0]])), frame: 2 }));
def('art-deco', 'Éventail Art déco', 'Ornements', 0.6, (H) => {
  const lines = [], c = [0, -H / 2 + 0.02];
  for (const r of [0.2, 0.32, 0.44]) lines.push(circ(c[0], c[1], r, 30, 0, Math.PI));
  for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI; lines.push([[c[0] + 0.08 * Math.cos(a), c[1] + 0.08 * Math.sin(a)], [c[0] + 0.48 * Math.cos(a), c[1] + 0.48 * Math.sin(a)]]); }
  return { lines, fills: [circ(c[0], c[1], 0.08, 20, 0, Math.PI)] };
});
// Symboles et héraldique
const lys = () => {
  const mid = path(cubic([0, -0.08], [0.11, 0.02], [0.1, 0.28], [0, 0.46], 16), cubic([0, 0.46], [-0.1, 0.28], [-0.11, 0.02], [0, -0.08], 16)).slice(0, -1);
  const side = path(cubic([0.02, -0.07], [0.14, 0.05], [0.34, 0.04], [0.36, 0.25], 14), cubic([0.36, 0.25], [0.37, 0.34], [0.27, 0.35], [0.26, 0.26], 8),
    cubic([0.26, 0.26], [0.25, 0.15], [0.13, 0.05], [0.02, 0.03], 12)).slice(0, -1);
  const foot = path(cubic([0.03, -0.14], [0.12, -0.16], [0.22, -0.2], [0.2, -0.32], 10), cubic([0.2, -0.32], [0.14, -0.28], [0.1, -0.24], [0.02, -0.24], 8)).slice(0, -1);
  return [mid, side, flipX(side).reverse(), foot, flipX(foot).reverse(), [[-0.2, -0.13], [0.2, -0.13], [0.2, -0.06], [-0.2, -0.06]], path(cubic([-0.04, -0.13], [-0.03, -0.3], [0, -0.42], [0, -0.46], 8), cubic([0, -0.46], [0, -0.42], [0.03, -0.3], [0.04, -0.13], 8)).slice(0, -1)];
};
def('fleur-de-lys', 'Fleur de lys', 'Symboles', 1, () => ({ fills: lys() }));
def('couronne', 'Couronne', 'Symboles', 0.8, () => {
  const top = [[-0.4, -0.12]]; for (let i = 0; i <= 4; i++) { const x = -0.4 + i * 0.2; top.push([x, i % 2 ? 0.14 : 0.24]); if (i < 4) top.push([x + 0.1, 0.0]); }
  top.push([0.4, -0.12]);
  return { fills: [top, [[-0.42, -0.3], [0.42, -0.3], [0.42, -0.16], [-0.42, -0.16]], ...[-0.4, 0, 0.4].map(x => ring(x, 0.28, 0.045, 16)), ...[-0.2, 0.2].map(x => ring(x, 0.18, 0.035, 16))],
    dots: [[-0.22, -0.23, 0.03], [0, -0.23, 0.035], [0.22, -0.23, 0.03]].map(d => d) };
});
def('croix', 'Croix pattée', 'Symboles', 1, () => {
  const arm = [[-0.07, 0.06], [0.07, 0.06], [0.17, 0.46], [-0.17, 0.46]];
  return { fills: [0, 1, 2, 3].map(k => rot(arm, k * Math.PI / 2)).concat([[[-0.08, -0.08], [0.08, -0.08], [0.08, 0.08], [-0.08, 0.08]]]) };
});
def('ancre', 'Ancre', 'Symboles', 1.2, (H) => {
  const y0 = -H / 2 + 0.1, top = H / 2 - 0.1;
  const arm = path(cubic([0, y0], [0.18, y0], [0.32, y0 + 0.08], [0.36, y0 + 0.24], 12));
  return { lines: [[[0, top - 0.06], [0, y0]], [[-0.2, top - 0.16], [0.2, top - 0.16]], circ(0, top, 0.06, 20), arm, flipX(arm)],
    fills: [[[0.36, y0 + 0.32], [0.3, y0 + 0.2], [0.44, y0 + 0.22]], [[-0.36, y0 + 0.32], [-0.44, y0 + 0.22], [-0.3, y0 + 0.2]]] };
});
def('etoile', 'Étoile', 'Symboles', 1, () => ({ fills: [star(0, -0.02, 0.48, 0.19)] }));
def('rose-vents', 'Rose des vents', 'Symboles', 1, () => ({ fills: [star(0, 0, 0.48, 0.07, 4), rot(star(0, 0, 0.3, 0.06, 4), Math.PI / 4)], lines: [circ(0, 0, 0.36, 48)] }));
def('coeur', 'Cœur', 'Symboles', 1, () => ({ fills: [heart(0, 0.02, 0.46)] }));
def('trefle', 'Trèfle à quatre feuilles', 'Symboles', 1, () => ({ fills: [0, 1, 2, 3].map(k => rot(heart(0, 0.2, 0.2), k * Math.PI / 2 + Math.PI / 4)), lines: [cubic([0, 0], [0.06, -0.18], [0.14, -0.3], [0.3, -0.44])] }));
def('ecusson', 'Écu à chevron', 'Symboles', 1.15, (H) => {
  const t = H / 2 - 0.03, shield = path([[-0.4, t], [0.4, t]], cubic([0.4, t], [0.4, -0.1], [0.3, -0.35], [0, -H / 2 + 0.02], 14), cubic([0, -H / 2 + 0.02], [-0.3, -0.35], [-0.4, -0.1], [-0.4, t], 14));
  return { lines: [shield], fills: [[[-0.38, -0.05], [0, 0.22], [0.38, -0.05], [0.38, 0.07], [0, 0.34], [-0.38, 0.07]]], dots: [[-0.2, 0.36, 0.05], [0.2, 0.36, 0.05], [0, -0.22, 0.06]] };
});
def('infini', 'Infini', 'Symboles', 0.45, () => ({ lines: [Array.from({ length: 81 }, (_, i) => { const t = i / 80 * TAU, d = 1 + Math.sin(t) ** 2; return [0.46 * Math.cos(t) / d, 0.46 * Math.sin(t) * Math.cos(t) / d]; })] }));
def('fleur', 'Marguerite', 'Symboles', 1, () => ({ lines: Array.from({ length: 10 }, (_, k) => rot(almond(0, 0.1, 0, 0.46, 0.06).concat([[0, 0.1]]), k * TAU / 10)), fills: [ring(0, 0, 0.08, 24)] }));

// Ajourés (lot 4, d'après Drakon « Auto Voronoi », « Auto Squish ») : les aplats sont les jours ; avec « Ajourer »
// ils traversent le métal de part en part, sinon ils sont gravés en creux (cellules creusées, cloisons en relief).
const clipHalf = (poly, nx, ny, c) => {                 // garde le côté n·p ≤ c
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da = a[0] * nx + a[1] * ny - c, db = b[0] * nx + b[1] * ny - c;
    if (da <= 0) out.push(a);
    if ((da < 0) !== (db < 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
};
def('voronoi', 'Voronoï (cellules)', 'Ajourés', 1, (H, rnd) => {
  const n = 5, m = Math.max(2, Math.round(n * H)), pts = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) pts.push([-0.5 + (i + 0.2 + rnd() * 0.6) / n, -H / 2 + (j + 0.2 + rnd() * 0.6) / m * H]);
  const fills = pts.map((p, i) => {
    let cell = [[-0.5, -H / 2], [0.5, -H / 2], [0.5, H / 2], [-0.5, H / 2]];
    pts.forEach((q, j) => { if (i === j) return; const nx = q[0] - p[0], ny = q[1] - p[1], c = (q[0] * q[0] + q[1] * q[1] - p[0] * p[0] - p[1] * p[1]) / 2; cell = clipHalf(cell, nx, ny, c); });
    const cx = cell.reduce((a, v) => a + v[0], 0) / cell.length, cy = cell.reduce((a, v) => a + v[1], 0) / cell.length;
    return cell.map(([x, y]) => [cx + (x - cx) * 0.74, cy + (y - cy) * 0.74]);    // cloisons entre cellules
  }).filter(c => c.length > 2);
  return { fills };
});
def('dentelle', 'Dentelle', 'Ajourés', 1, (H) => {
  const fills = [], r = 0.085, st = r * 2.6, dz = st * Math.sqrt(3) / 2;
  for (let row = 0, y = -H / 2 + r * 1.3; y <= H / 2 - r * 1.3 + 1e-9; y += dz, row++)
    for (let x = -0.5 + r * 1.3 + (row % 2) * st / 2; x <= 0.5 - r * 1.3 + 1e-9; x += st) {
      fills.push(ring(x, y, r, 20));
      if (x + st / 2 <= 0.5 - r && y + dz / 3 <= H / 2 - r) fills.push(ring(x + st / 2, y + dz / 3, r * 0.28, 10));
    }
  return { fills };
});
def('quadrillage', 'Quadrillage ajouré', 'Ajourés', 1, (H) => {
  const fills = [], n = 6, w = 1 / n, gap = w * 0.22;
  for (let j = 0; j < Math.round(n * H); j++) for (let i = 0; i < n; i++) { const x = -0.5 + i * w + gap / 2, y = -H / 2 + j * w + gap / 2; fills.push([[x, y], [x + w - gap, y], [x + w - gap, y + w - gap], [x, y + w - gap]]); }
  return { fills };
});
def('ecailles-ajour', 'Écailles ajourées', 'Ajourés', 1, (H) => {
  const fills = [], r = 0.1;
  for (let row = 0, y = H / 2 - r; y > -H / 2 + r * 0.5; y -= r * 0.9, row++) for (let x = -0.5 + r + (row % 2) * r; x <= 0.5 - r + 1e-9; x += 2 * r)
    fills.push(circ(x, y, r * 0.82, 14, Math.PI, 2 * Math.PI).concat([[x + r * 0.82, y + r * 0.25], [x - r * 0.82, y + r * 0.25]]));
  return { fills };
});

export const ENGRAVINGS = P.map(p => [p.id, p.label, p.family]);
export const ENGRAVE_FAMILIES = [...new Set(P.map(p => p.family))];
const patternById = id => P.find(p => p.id === id) || P[0];
export const ENGRAVE_DEFAULTS = { size: 8, line: 0.3, depth: 0.3, stretch: 1, font: 'anglaise', textSize: 1.6 };

// ---------- Section 2D (manifold CrossSection) ----------
const area = p => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2;
const ccw = p => area(p) < 0 ? p.slice().reverse() : p;
function strokePolys(line, w, out) {
  // un rectangle par segment ; un disque aux bouts et aux seuls coudes marqués (sur une courbe régulière,
  // les rectangles voisins se recouvrent déjà) : beaucoup moins de polygones à réunir
  const r = w / 2, n = line.length;
  for (let i = 0; i < n; i++) {
    const [x, y] = line[i];
    let join = i === 0 || i === n - 1;
    if (!join) { const [a, b] = line[i - 1], [u, v] = line[i + 1], t1 = Math.atan2(y - b, x - a), t2 = Math.atan2(v - y, u - x); join = Math.abs(Math.atan2(Math.sin(t2 - t1), Math.cos(t2 - t1))) > 0.3; }
    if (join) out.push(ring(x, y, r, 10));
    if (i + 1 < n) {
      const [u, v] = line[i + 1], L = Math.hypot(u - x, v - y); if (L < 1e-6) continue;
      const nx = -(v - y) / L * r, ny = (u - x) / L * r, ex = (u - x) / L * r * 0.15, ey = (v - y) / L * r * 0.15;   // léger recouvrement aux jonctions
      out.push(ccw([[x + nx - ex, y + ny - ey], [x - nx - ex, y - ny - ey], [u - nx + ex, v - ny + ey], [u + nx + ex, v + ny + ey]]));
    }
  }
}
const sectionCache = new Map();
// Image gravée (logo, armoiries, dessin) : image en niveaux de gris envoyée par l'app (≤ 200 px de côté, base64),
// seuillée (sombre = gravé, ou l'inverse), réunie rangée par rangée en rectangles, puis lissée (bords arrondis).
const imageKey = E => { const s = E.img?.data || ''; let h = s.length; for (let i = 0; i < s.length; i += 61) h = (h * 33 + s.charCodeAt(i)) | 0; return [h, E.threshold ?? 128, !!E.invert, E.smooth ?? 0.5]; };
const b64bytes = s => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };
function imageSection(CSG, E) {
  const img = E.img; if (!img || !img.w || !img.h || !img.data) return null;
  const px = b64bytes(img.data), W = img.w, H = img.h, thr = E.threshold ?? 128, inv = !!E.invert, k = (E.size || 8) / W, rects = [];
  const on = (x, y) => { const v = px[y * W + x]; return inv ? v >= thr : v < thr; };
  for (let y = 0; y < H; y++) {
    let x = 0;
    while (x < W) {
      while (x < W && !on(x, y)) x++; const x0 = x;
      while (x < W && on(x, y)) x++;
      if (x > x0) { const X0 = (x0 - W / 2) * k, X1 = (x - W / 2) * k, Y0 = (H / 2 - y - 1) * k, Y1 = (H / 2 - y) * k + k * 0.02; rects.push([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]); }
    }
  }
  if (!rects.length) return null;
  let cs = new CSG.CrossSection(rects, 'Positive');
  const r = k * (E.smooth ?? 0.5);                      // lissage : escaliers des pixels arrondis, petits trous refermés
  if (r > 0) { cs = swap(cs, cs.offset(r, 'Round')); cs = swap(cs, cs.offset(-r, 'Round')); }
  return swap(cs, cs.simplify(k * 0.05));
}
/** Section 2D d'un motif ou d'un texte (mm, centrée), déjà tournée et retournée : { cs, frame } ou null si vide. */
export function engraveSection(E, frameOutline = null) {
  if (!CSG) return null;
  const { CrossSection } = CSG, d = { ...ENGRAVE_DEFAULTS, ...E }, polys = [];
  let cs, frame = false;
  // la section ne dépend que du dessin : gardée en mémoire (déplacer ou tourner un calque ne la refait pas)
  const key = JSON.stringify([E.type, d.pattern, d.size, d.line, d.stretch, d.text, d.font, d.textSize, d.inset, E.type === 'image' ? imageKey(E) : 0]);
  const isFrame = !!frameOutline && E.type !== 'texte' && ['filet', 'double-filet'].includes(d.pattern), hit = isFrame ? null : sectionCache.get(key);
  if (hit) cs = hit;
  else if (E.type === 'image') { cs = imageSection(CSG, E); if (!cs) return null; }
  else if (E.type === 'texte') {
    const text = String(E.text || '').slice(0, 60).split('\n').slice(0, 3).join('\n');
    const F = FONTS[d.font] || FONTS.serif, font = new Font(F);
    const clean = [...text].map(c => c === '\n' || F.glyphs[c] ? c : F.glyphs[c.normalize('NFD')[0]] ? c.normalize('NFD')[0] : F.glyphs[c.toUpperCase()] ? c.toUpperCase() : c === ' ' ? ' ' : '').join('');
    if (!clean.trim()) return null;
    const em = d.textSize / 0.7, shapes = font.generateShapes(clean, em), parts = [];
    for (const s of shapes) { const pts = s.extractPoints(4), cont = [pts.shape, ...pts.holes].filter(c => c.length > 2).map(c => c.map(p => [p.x, p.y])); if (cont.length) parts.push(new CrossSection(cont, 'EvenOdd')); }
    if (!parts.length) return null;
    cs = CrossSection.union(parts); free(...parts);
    const b = cs.bounds(); cs = swap(cs, cs.translate([-(b.min[0] + b.max[0]) / 2, -(b.min[1] + b.max[1]) / 2]));
  } else {
    const pat = patternById(d.pattern), H = pat.H * d.stretch;   // étirer agrandit le cadre du dessin, pas l'épaisseur des traits
    let g = pat.draw(H, rng(1 + [...pat.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 99991)), W = d.size;
    if (g.frame && frameOutline) {                    // filet sur un plateau : il suit le bord du plateau, en retrait
      g = { lines: frameOutline(Array.from({ length: g.frame }, (_, i) => (d.inset ?? 0.9) + i * 0.8)) }; W = 1; frame = true;
    }
    const S = ([x, y]) => [x * W, y * W];
    for (const l of g.lines || []) strokePolys(l.map(S), d.line, polys);
    for (const f of g.fills || []) polys.push(ccw(f.map(S)));
    for (const [x, y, r] of g.dots || []) polys.push(ring(x * W, y * W, r * W, 14));
    if (!polys.length) return null;
    cs = new CrossSection(polys, 'Positive');
  }
  if (!hit && !frame) { sectionCache.set(key, cs); if (sectionCache.size > 40) { const old = sectionCache.keys().next().value; free(sectionCache.get(old)); sectionCache.delete(old); } }
  // la section rendue est toujours une copie à libérer par l'appelant (celle du cache reste en mémoire)
  cs = frame ? cs : cs.translate([0, 0]);
  if (E.mirror) cs = swap(cs, cs.mirror([1, 0]));
  // posé partout (projection) : la rotation 3D du gizmo oriente déjà le calque, seule « Rotation » tourne le dessin
  const a = (d.rot || 0) + (E.on === 'libre' ? 0 : ((E.rot3 || [])[1] || 0)); if (a && !frame) cs = swap(cs, cs.rotate(a));
  if (!frame && hasDistort(E)) { const c2 = distort(cs, E); if (c2) cs = swap(cs, c2); }
  return { cs, frame };
}
// ---------- Déformations (demande de Sébastien, 01/12/2026 : « je ne peux pas faire de distorsions ») ----------
// shear : inclinaison (°) · bend : courbure (−1 à 1, 1 = demi-cercle) · wave : ondulation (mm) sur waveN ondes ·
// taper : évasement (−0,9 à 0,9 : le haut s'élargit, le bas se resserre).
// Les bords sont d'abord redécoupés tous les 0,15 mm : une ligne droite se courbe vraiment (pas de facettes).
export const hasDistort = E => !!(E.shear || E.bend || E.wave || E.taper);
function distort(cs, E) {
  const b = cs.bounds(), w = Math.max(0.5, b.max[0] - b.min[0]), h = Math.max(0.5, b.max[1] - b.min[1]);
  const cx = (b.min[0] + b.max[0]) / 2, cy = (b.min[1] + b.max[1]) / 2;
  const sh = Math.tan((E.shear || 0) * Math.PI / 180), bend = Math.max(-1, Math.min(1, E.bend || 0)), R = bend ? w / (bend * Math.PI) : 0;
  const A = E.wave || 0, nW = Math.max(0.5, E.waveN || 2), tp = Math.max(-0.9, Math.min(0.9, E.taper || 0));
  const f = ([x0, y0]) => {
    let x = x0 - cx, y = y0 - cy;
    x *= 1 + tp * (2 * y / h);                               // évasement : largeur × (1 + taper) en haut, × (1 − taper) en bas
    x += sh * y;                                             // inclinaison
    y += A * Math.sin(2 * Math.PI * nW * (x / w + 0.5));     // ondulation
    if (R) { const t = x / R; [x, y] = [(R + y) * Math.sin(t), (R + y) * Math.cos(t) - R]; }   // courbure en arc
    return [x + cx, y + cy];
  };
  const polys = cs.toPolygons().map(poly => {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 0.15));
      for (let k = 0; k < n; k++) out.push(f([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]));
    }
    return out;
  });
  if (!polys.length) return null;
  return new CSG.CrossSection(polys, 'Positive');
}

// ---------- Surface d'accueil ----------
// surf : { kind: 'plateau', y, M (Matrix4 de la tête) } | { kind: 'anneau' | 'interieur', f (fonction du corps), profile }
// Position du motif sur la surface : u (mm, le long de la largeur/circonférence), w (mm, le long du doigt).
function profileEdge(profile, a, b, top) {            // hauteur du profil (au-dessus/au-dessous de la ligne moyenne) en fonction de u
  const pts = Array.from({ length: 65 }, (_, i) => profilePt(profile, (top ? 0 : Math.PI) + i / 64 * Math.PI, a, b)).sort((p, q) => p[0] - q[0]);
  return u => {
    if (u <= pts[0][0] || u >= pts[pts.length - 1][0]) return 0;
    let i = 1; while (pts[i][0] < u) i++;
    const [u0, v0] = pts[i - 1], [u1, v1] = pts[i]; return v0 + (v1 - v0) * (u - u0) / ((u1 - u0) || 1);
  };
}
function placer(surf, E, depth, H, mode) {
  // e ∈ [0, H] : épaisseur d'extrusion. creux : de −depth sous la surface à +1 au-dessus ;
  // relief : de −0,25 (soudé) à +depth ; calque : un film de 0,03 mm à 0,01 au-dessus.
  const base = mode === 'creux' ? -depth : mode === 'relief' ? -0.25 : 0.012;
  const pu = E.px || 0, pw = E.z || 0, off = E.off || [0, 0, 0];
  if (surf.kind === 'libre') {                        // posé partout : projeté le long de −N sur le métal, épouse ce qu'il touche
    const { P, U, W, N, hit } = surf, cache = new Map(), d0 = surf.d0 ?? 0;
    return v => {
      const key = Math.round(v[0] * 4000) + ',' + Math.round(v[1] * 4000);
      let h = cache.get(key);
      if (!h) {
        const at = (x, y) => hit(P.clone().addScaledVector(U, x).addScaledVector(W, -y));
        h = at(v[0], v[1]);
        // point juste au bord du métal : ramené vers le centre du dessin jusqu'au métal (pas de pointe dans le vide)
        for (let k = 1; !h && k <= 12; k++) h = at(v[0] * (1 - k * 0.02), v[1] * (1 - k * 0.02));
        if (!h) h = { p: P.clone().addScaledVector(U, v[0]).addScaledVector(W, -v[1]).addScaledVector(N, -d0), n: N };
        cache.set(key, h);
      }
      // calque : posé selon la normale du métal (il épouse) ; creux et relief : le long de l'axe du projecteur, comme le burin
      // du graveur — sur un arrondi, la gravure ne fait pas le tour du bord et ne détache aucun éclat de métal
      const n = mode === 'calque' ? h.n : N;
      v[0] = h.p.x + n.x * (base + v[2]); v[1] = h.p.y + n.y * (base + v[2]); v[2] = h.p.z + n.z * (base + v[2]);
    };
  }
  if (surf.kind === 'plateau') {
    const M = surf.M;
    const side = 10 * Math.sin((E.rot3 || [])[0] * Math.PI / 180 || 0);   // anneau rouge : glisse le long du doigt
    return v => { const p = new THREE.Vector3(pu + off[0] + v[0], surf.y + base + v[2], pw + off[2] + side - v[1]).applyMatrix4(M); v[0] = p.x; v[1] = p.y; v[2] = p.z; };
  }
  // gizmo (demande de Sébastien : « les flèches Y et Z et les rotations ne font rien ») : anneau bleu = tourner
  // autour du doigt, anneau rouge = glisser en travers de l'anneau, flèches X et Y = glisser le long du corps
  const r3 = E.rot3 || [0, 0, 0], rad = Math.PI / 180;
  const inner = surf.kind === 'interieur', th0 = (E.th ?? (inner ? Math.PI : 0)) - r3[2] * rad, cache = new Map();
  const edge = (th) => {                              // profil du corps à cet angle (mis en cache par pas de 0,005 rad)
    const k = Math.round(th * 200); if (cache.has(k)) return cache.get(k);
    const p = surf.f(k / 200), e = profileEdge(surf.profile, p.a, p.b, !inner), r = { p, e }; cache.set(k, r); return r;
  };
  const R0 = (() => { const p = surf.f(th0); return inner ? p.r - p.b : p.r + p.b; })();
  // déplacement monde (flèches X et Y) projeté sur la tangente de l'anneau au point de pose
  const arc0 = off[0] * Math.cos(th0) - off[1] * Math.sin(th0), side = surf.f(th0).a * Math.sin(r3[0] * rad);   // ±90° : d'un bord à l'autre
  return v => {
    const th = th0 + (arc0 + (inner ? -1 : 1) * v[0]) / R0;
    const { p, e } = edge(th), wz = pw + off[2] + side - v[1], uu = wz - p.z, s = e(uu) || (inner ? -p.b : p.b) * 0.2;
    const rr = p.r + s + (inner ? -1 : 1) * (base + v[2]);
    v[0] = (p.dx || 0) + Math.sin(th) * rr; v[1] = (p.dy || 0) + Math.cos(th) * rr; v[2] = wz;
  };
}
const toGeo = (man, crease = true) => {
  const mesh = man.getMesh(), np = mesh.numProp, vp = mesh.vertProperties, pos = new Float32Array(mesh.numVert * 3);
  for (let i = 0; i < mesh.numVert; i++) { pos[3 * i] = vp[i * np]; pos[3 * i + 1] = vp[i * np + 1]; pos[3 * i + 2] = vp[i * np + 2]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(mesh.triVerts), 1));
  if (!crease) { g.computeVertexNormals(); return g; }
  return toCreasedNormals(g, Math.PI / 5);
};
/**
 * Solide d'une gravure posé sur sa surface. mode : 'calque' (film d'aperçu), 'creux' (outil qui
 * creuse), 'relief' (métal ajouté). Renvoie { man (Manifold), geo () → BufferGeometry } ou null.
 */
export function engraveSolid(E, surf, mode, frameOutline) {
  const sec = engraveSection(E, frameOutline); if (!sec) return null;
  let { cs } = sec;
  if (surf.fit && !sec.frame) {                        // plateau : le dessin (un prénom trop long…) est ramené dans le plat du plateau
    const b = cs.bounds(), k = Math.min(1, surf.fit[0] / (b.max[0] - b.min[0] || 1), surf.fit[1] / (b.max[1] - b.min[1] || 1));
    if (k < 1) cs = swap(cs, cs.scale(k));
  }
  if (sec.frame) E = { ...E, px: 0, z: 0, off: [0, 0, 0] };   // le filet reste calé sur le bord du plateau
  // ajouré : le jour traverse tout le métal (8 mm sous la surface : anneau, plateau et dessous)
  const d = { ...ENGRAVE_DEFAULTS, ...E }, depth = E.through && mode !== 'relief' ? 8 : Math.max(0.1, Math.min(1.2, d.depth));
  const H = mode === 'creux' ? depth + 1 : mode === 'relief' ? depth + 0.25 : 0.03;
  // posé partout : le dessin s'arrête là où il n'y a plus de métal sous le projecteur (relevé tous les ~0,1 mm, bords lissés)
  if (surf.kind === 'libre') {
    const b = cs.bounds(), span = Math.max(b.max[0] - b.min[0], b.max[1] - b.min[1]), st = Math.max(0.12, span / 80), rects = [];
    const { P, U, W, hit } = surf, at = (x, y) => !!hit(P.clone().addScaledVector(U, x).addScaledVector(W, -y));
    for (let y = b.min[1] - st; y <= b.max[1] + st; y += st) {
      let run = null;
      for (let x = b.min[0] - st; x <= b.max[0] + 2 * st; x += st) {
        const ok = x <= b.max[0] + st && at(x + st / 2, y + st / 2);
        if (ok && run === null) run = x;
        if (!ok && run !== null) { rects.push([[run, y], [x, y], [x, y + st * 1.02], [run, y + st * 1.02]]); run = null; }
      }
    }
    if (!rects.length) { free(cs); return null; }
    let mask = new CSG.CrossSection(rects, 'Positive');
    mask = swap(mask, mask.offset(-st * 0.3, 'Round')); mask = swap(mask, mask.offset(st * 0.3, 'Round'));   // escaliers adoucis
    const c2 = cs.intersect(mask); free(mask); cs = swap(cs, c2);
    if (cs.isEmpty()) { free(cs); return null; }
  }
  // anneau : le motif s'arrête au bord du métal (un dessin plus large que le corps ne déborde plus dans le vide)
  if (surf.kind !== 'plateau' && surf.kind !== 'libre' && surf.f) {
    const inner = surf.kind === 'interieur', r3 = E.rot3 || [0, 0, 0], off = E.off || [0, 0, 0];
    const th0 = (E.th ?? (inner ? Math.PI : 0)) - r3[2] * Math.PI / 180, p0 = surf.f(th0), R0 = inner ? p0.r - p0.b : p0.r + p0.b;
    const arc0 = off[0] * Math.cos(th0) - off[1] * Math.sin(th0), W = (E.z || 0) + off[2] + p0.a * Math.sin(r3[0] * Math.PI / 180);
    // contour réel du corps sous le motif (suit une branche qui s'écarte, un corps effilé…)
    const b = cs.bounds(), lowE = [], highE = [], N = 24;
    for (let i = 0; i <= N; i++) {
      const u = b.min[0] - 0.5 + (b.max[0] - b.min[0] + 1) * i / N, p = surf.f(th0 + (arc0 + (inner ? -1 : 1) * u) / R0), c = W - p.z;
      lowE.push([u, c - p.a * 0.96]); highE.unshift([u, c + p.a * 0.96]);
    }
    const strip = new CSG.CrossSection([lowE.concat(highE)], 'Positive'), c2 = cs.intersect(strip); free(strip); cs = swap(cs, c2);
    if (cs.isEmpty()) { free(cs); return null; }
  }
  let man = cs.extrude(H); free(cs);
  if (surf.kind !== 'plateau') man = swap(man, man.refineToLength(surf.kind === 'libre' ? 0.25 : 0.35));
  man = swap(man, man.warp(placer(surf, E, depth, H, mode)));
  // man : à libérer par l'appelant (free) une fois la géométrie tirée ou le métal creusé
  return { man, geo: () => toGeo(man, mode !== 'calque') };
}
// Pièce de métal (BufferGeometry dans le repère du monde) moins l'outil ; null si rien n'a changé.
// Résultat gardé en mémoire (clé : empreinte de la pièce + gravure) : régler autre chose ne recreuse pas.
const carveCache = new Map();
const print = g => { const a = g.attributes.position.array; let h = a.length; for (let i = 0; i < a.length; i += 7) h = (h * 31 + Math.round(a[i] * 1000)) | 0; return h; };
export function solidOf(geo) {                      // maillage fermé → solide manifold
  const { Mesh, Manifold } = CSG, src = geo.index ? geo : solidify(geo), p = src.attributes.position;
  const m = new Mesh({ numProp: 3, vertProperties: new Float32Array(p.array), triVerts: new Uint32Array(src.index.array) }); m.merge();
  return new Manifold(m);
}
export function carve(geo, cutter, key = null) {
  const k = key && print(geo) + '|' + key;
  if (k && carveCache.has(k)) { const c = carveCache.get(k); return c && c.clone(); }
  const { Mesh, Manifold } = CSG, src = geo.index ? geo : solidify(geo), p = src.attributes.position;
  const m = new Mesh({ numProp: 3, vertProperties: new Float32Array(p.array), triVerts: new Uint32Array(src.index.array) }); m.merge();
  const solid = new Manifold(m), before = solid.volume(), out = solid.subtract(cutter);
  const res = out.isEmpty() || Math.abs(out.volume() - before) < 1e-4 ? null : toGeo(out);
  free(solid, out);
  if (k) { carveCache.set(k, res); if (carveCache.size > 24) carveCache.delete(carveCache.keys().next().value); }
  return res && (k ? res.clone() : res);
}
