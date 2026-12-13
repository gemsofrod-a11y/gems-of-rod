// Oreille de présentation (boucles d'oreilles, 13/12/2026) : support montré comme le buste des colliers, ni pesé ni exporté.
// Oreille droite vue de profil : x vers l'arrière de la tête, y vers le haut, z hors de la tête (face avant). Unités mm.
// Le modèle est un relief (hélix enroulé, anthélix en Y, conque creusée, tragus, antitragus, lobe charnu) posé sur le
// contour de l'oreille, fermé par un dos bombé derrière la conque ; bords arrondis. ~31 × 62 mm, comme une oreille adulte.
import * as THREE from 'three';

const S = 0.13;                                   // le dessin de référence est en « unités » ; 1 u = 0,13 mm
const C0 = [235, 300];                            // centre du maillage polaire (fond de la conque)
const mm = ([X, Y]) => [(X - C0[0]) * S, -(Y - C0[1]) * S];

// contour (Béziers cubiques, unités du dessin, y vers le bas), parcouru depuis l'avant du haut de l'hélix
const OUT = [
  [[150, 150], [155, 70], [265, 40], [325, 100]],
  [[325, 100], [375, 150], [368, 250], [342, 315]],
  [[342, 315], [322, 368], [305, 392], [296, 430]],
  [[296, 430], [288, 466], [284, 505], [242, 515]],
  [[242, 515], [204, 522], [182, 494], [184, 462]],
  [[184, 462], [186, 436], [176, 418], [166, 400]],
  [[166, 400], [152, 372], [142, 340], [140, 300]],
  [[140, 300], [137, 240], [142, 190], [150, 150]],
];
const bez = (P, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]); };
const OUTLINE = []; for (const P of OUT) for (let i = 0; i < 40; i++) OUTLINE.push(bez(P, i / 40));
const NOUT = OUTLINE.length;

function segDist(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
const polyDist = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segDist(p, L[i], L[i + 1])); return m; };
// distance au bord et position le long du contour (0 → 1, départ à l'avant du haut)
function edge(p) {
  let m = Infinity, at = 0;
  for (let i = 0; i < NOUT; i++) { const d = segDist(p, OUTLINE[i], OUTLINE[(i + 1) % NOUT]); if (d < m) { m = d; at = i / NOUT; } }
  return { d: m, at };
}
const g2 = (p, c, sx, sy = sx) => Math.exp(-(((p[0] - c[0]) / sx) ** 2 + ((p[1] - c[1]) / sy) ** 2));
const ridge = (p, L, s) => Math.exp(-((polyDist(p, L) / s) ** 2));
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const ANTI = [[286, 380], [298, 320], [294, 262], [278, 212]];   // anthélix : corps, puis il se sépare en deux branches…
const ANTI_SUP = [[278, 212], [272, 170], [262, 128]];             // …branche supérieure (vers le haut de l'hélix)
const ANTI_INF = [[278, 212], [246, 200], [214, 194]];             // …et branche inférieure (vers l'avant)
const CRUS = [[158, 252], [186, 258], [214, 270]];                // racine de l'hélix (entre dans la conque)

/** Relief de la face avant (mm, au-dessus du plan moyen) en un point du dessin. */
function front(p) {
  const { d, at } = edge(p);
  // hélix : bourrelet enroulé le long du bord, du haut de l'avant jusqu'à l'arrière du lobe (pas sur le lobe ni côté visage)
  const helixOn = at < 0.5 ? 1 - smooth(0.30, 0.40, at) : smooth(0.88, 0.95, at);
  const helix = 5.2 * helixOn * Math.exp(-(((d - 22) / 17) ** 2));
  const scapha = -1.6 * helixOn * Math.exp(-(((d - 46) / 12) ** 2));       // gouttière sous l'hélix
  const anti = 5.2 * Math.max(ridge(p, ANTI, 19), 0.8 * ridge(p, ANTI_SUP, 15), 0.6 * ridge(p, ANTI_INF, 12));
  const fossa = -1.4 * g2(p, [236, 168], 22, 16);                             // fosse triangulaire entre les branches
  const concha = -6.5 * Math.exp(-((((p[0] - 238) / 62) ** 2 + ((p[1] - 322) / 70) ** 2) ** 1.25));
  const canal = -7 * g2(p, [192, 330], 13, 19);
  const crus = 2.4 * ridge(p, CRUS, 10);
  const tragus = 5.5 * g2(p, [170, 334], 14, 26);
  const antitragus = 4.2 * g2(p, [238, 408], 24, 13);
  const lobe = 2.2 * smooth(420, 480, p[1]);                                   // lobe charnu
  return 2.2 + helix + scapha + anti + fossa + concha + canal + crus + tragus + antitragus + lobe;
}
/** Occlusion approximée : un creux est plus sombre que le relief moyen autour (relief flouté, grille de 3 unités). */
let BLUR = null;
const GX0 = 110, GY0 = 20, GS = 3, GW = 96, GH = 180;
function blurred(p) {
  if (!BLUR) {
    let A = new Float32Array(GW * GH);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) A[j * GW + i] = front([GX0 + i * GS, GY0 + j * GS]);
    const K = [], sg = 4; for (let k = -10; k <= 10; k++) K.push(Math.exp(-(k * k) / (2 * sg * sg)));   // σ = 12 unités
    const ks = K.reduce((x, y) => x + y, 0);
    for (const horiz of [true, false]) {
      const Bv = new Float32Array(GW * GH);
      for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
        let v = 0; for (let k = -10; k <= 10; k++) { const ii = horiz ? Math.min(GW - 1, Math.max(0, i + k)) : i, jj = horiz ? j : Math.min(GH - 1, Math.max(0, j + k)); v += A[jj * GW + ii] * K[k + 10]; }
        Bv[j * GW + i] = v / ks;
      }
      A = Bv;
    }
    BLUR = A;
  }
  const fx = Math.min(GW - 1.001, Math.max(0, (p[0] - GX0) / GS)), fy = Math.min(GH - 1.001, Math.max(0, (p[1] - GY0) / GS)), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
  const at = (a, b) => BLUR[b * GW + a];
  return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
}
function occl(p, zf) { return Math.max(0.25, Math.min(1, 0.82 + 0.16 * (zf - blurred(p)) + 0.025 * zf)); }
/** Dos (mm, sous le plan moyen, négatif) : à peu près plat, bombé derrière la conque. */
const back = (p, zf) => Math.min(-1.6 - 1.2 * smooth(420, 480, p[1]), zf - 2.2);

/** Point du dessin (unités) dans la direction a (radians) à la fraction v du rayon jusqu'au bord. */
function rayEdge(a) {
  const dir = [Math.cos(a), Math.sin(a)]; let best = 0;
  for (let i = 0; i < NOUT; i++) {        // intersection rayon / segment la plus lointaine
    const A = OUTLINE[i], B = OUTLINE[(i + 1) % NOUT], ex = B[0] - A[0], ey = B[1] - A[1];
    const den = dir[0] * ey - dir[1] * ex; if (Math.abs(den) < 1e-9) continue;
    const ax = A[0] - C0[0], ay = A[1] - C0[1], t = (ax * ey - ay * ex) / den, s = (ax * dir[1] - ay * dir[0]) / den;
    if (t > 0 && s >= 0 && s <= 1) best = Math.max(best, t);
  }
  return best;
}

let cache = null;
/** Maillage fermé de l'oreille (maillage polaire : face avant, bord arrondi, dos). */
export function earGeometry(NU = 520, NV = 170) {
  if (cache) return cache;
  const pos = [], idx = [], R = [], col = [];
  for (let i = 0; i < NU; i++) R.push(rayEdge(i / NU * 2 * Math.PI));
  // v : 0 au centre → 1 au bord ; resserré près du bord pour l'arrondi
  const vs = []; for (let j = 0; j <= NV; j++) { const t = j / NV; vs.push(1 - (1 - t) ** 1.25); }
  const ROUND = 18;                                  // largeur de l'arrondi du bord (unités)
  const ring = (j, sideF) => {
    const row = [];
    for (let i = 0; i < NU; i++) {
      const a = i / NU * 2 * Math.PI, r = R[i] * vs[j], p = [C0[0] + Math.cos(a) * r, C0[1] + Math.sin(a) * r];
      const dEdge = (R[i] - r), k = Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, dEdge / ROUND)) ** 2));
      const zf = front(p), z = sideF ? zf * k : back(p, zf) * k, [x, y] = mm(p);
      row.push(pos.length / 3); pos.push(x, y, z); const o = sideF ? occl(p, zf) : 0.8; col.push(o, o, o);
    }
    return row;
  };
  const F = [], B = [];
  for (let j = 0; j < NV; j++) { F.push(ring(j, true)); B.push(ring(j, false)); }
  const E = ring(NV, true);                         // bord commun (z = 0)
  F.push(E); B.push(E);
  const quad = (a, b, c, d, flip) => flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    const i2 = (i + 1) % NU;
    quad(F[j][i], F[j][i2], F[j + 1][i], F[j + 1][i2], false);
    quad(B[j][i], B[j][i2], B[j + 1][i], B[j + 1][i2], true);
  }
  // centres : éventails
  const cf = pos.length / 3, [cx, cy] = mm(C0); pos.push(cx, cy, front(C0)); const cb = cf + 1; pos.push(cx, cy, back(C0, front(C0))); col.push(0.4, 0.4, 0.4, 0.8, 0.8, 0.8);
  for (let i = 0; i < NU; i++) { const i2 = (i + 1) % NU; idx.push(cf, F[0][i], F[0][i2]); idx.push(cb, B[0][i2], B[0][i]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  cache = g; return g;
}

/** Emplacements de piercing (dessin de référence, d'après une planche de perceur) ; `to` = bord que l'anneau enjambe. */
export const EAR_HOLES = [
  { id: 'lobe1', label: 'Lobe', p: [228, 484], to: [0, 1] },
  { id: 'lobe2', label: '2e trou', p: [254, 470], to: [0.4, 1] },
  { id: 'lobe3', label: '3e trou', p: [276, 448], to: [1, 0.6] },
  { id: 'tragus', label: 'Tragus', p: [172, 334], to: [-1, 0] },
  { id: 'anti-tragus', label: 'Anti-tragus', p: [236, 412], to: [0, 1] },
  { id: 'daith', label: 'Daith', p: [194, 262], to: [-0.2, 1] },
  { id: 'rook', label: 'Rook', p: [226, 196], to: [0, 1] },
  { id: 'anti-helix', label: 'Anti-hélix', p: [182, 214] },
  { id: 'flat', label: 'Flat', p: [248, 152] },
  { id: 'helix', label: 'Hélix', p: [318, 150], to: [1, 0] },
  { id: 'helix-bas', label: 'Hélix bas', p: [330, 300], to: [1, 0.2] },
  { id: 'orbital', label: 'Double hélix / orbital', p: [300, 92], to: [0.5, -1] },
  { id: 'industriel', label: 'Industriel', p: [176, 136], q: [338, 178] },
  { id: 'contraconch', label: 'Contraconch', p: [292, 286] },
  { id: 'snug', label: 'Snug', p: [292, 352], to: [1, 0.3] },
  { id: 'conque', label: 'Conque', p: [262, 340], to: [1, 0.2] },
];
/** Point du dessin → mm (plan de l'oreille), et relief avant / dos en ce point. */
export function earPoint(P) { const [x, y] = mm(P), zf = front(P); return { x, y, front: zf, back: back(P, zf) }; }
