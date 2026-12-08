// Tailles de pierres du marché, facettées en vraie géométrie (rondiste en y = 0).
// Contours repris de ring3d/engine.js (eux-mêmes alignés sur RingStoneGeometry.kt).
import * as THREE from 'three';

// ---------- Contours normalisés (-1..1 ; x = largeur, z = longueur) ----------
function cubic(p0, p1, p2, p3, n, out) {
  for (let i = 1; i <= n; i++) {
    const t = i / n, mt = 1 - t;
    out.push([mt ** 3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t ** 3 * p3[0],
      mt ** 3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t ** 3 * p3[1]]);
  }
}
function quad(p0, p1, p2, n, out) {
  for (let i = 1; i <= n; i++) { const t = i / n, mt = 1 - t; out.push([mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0], mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]]); }
}
const ellipse = () => Array.from({ length: 96 }, (_, i) => { const a = -Math.PI / 2 + i / 96 * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; });
const superE = e => () => Array.from({ length: 96 }, (_, i) => { const a = -Math.PI / 2 + i / 96 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** (2 / e), Math.sign(s) * Math.abs(s) ** (2 / e)]; });
const clipRect = c => () => [[-1 + c, -1], [1 - c, -1], [1, -1 + c], [1, 1 - c], [1 - c, 1], [-1 + c, 1], [-1, 1 - c], [-1, -1 + c]];
const rect = () => [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const regular = (n, ph = 0) => () => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + ph + i / n * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; });
function marquise() { const o = [[0, -1]]; cubic([0, -1], [0.55, -1], [1, -0.45], [1, 0], 16, o); cubic([1, 0], [1, 0.45], [0.55, 1], [0, 1], 16, o); cubic([0, 1], [-0.55, 1], [-1, 0.45], [-1, 0], 16, o); cubic([-1, 0], [-1, -0.45], [-0.55, -1], [0, -1], 16, o); o.pop(); return o; }
function poire() { const o = [[0, -1]]; cubic([0, -1], [0.62, -0.82], [1, -0.1], [1, 0.32], 16, o); cubic([1, 0.32], [1, 0.74], [0.5, 1], [0, 1], 16, o); cubic([0, 1], [-0.5, 1], [-1, 0.74], [-1, 0.32], 16, o); cubic([-1, 0.32], [-1, -0.1], [-0.62, -0.82], [0, -1], 16, o); o.pop(); return o; }
function coeur() { const o = [[0, 0.82]]; cubic([0, 0.82], [-1.05, 0.1], [-1.05, -0.78], [0, -0.38], 24, o); cubic([0, -0.38], [1.05, -0.78], [1.05, 0.1], [0, 0.82], 24, o); o.pop(); return o; }
function trillion() { const o = [[0, -1]]; quad([0, -1], [1.05, 0.35], [1, 0.75], 14, o); quad([1, 0.75], [0, 0.55], [-1, 0.75], 14, o); quad([-1, 0.75], [-1.05, 0.35], [0, -1], 14, o); o.pop(); return o; }
const triangle = () => [[0, -1], [1, 0.75], [-1, 0.75]];
const kite = () => [[0, -1], [0.85, -0.1], [0, 1], [-0.85, -0.1]];
const shield = () => [[0, -1], [0.75, -0.55], [1, 0.25], [0.62, 1], [-0.62, 1], [-1, 0.25], [-0.75, -0.55]];
const trapeze = () => [[-0.6, -1], [0.6, -1], [1, 1], [-1, 1]];
const tapered = () => [[-0.62, -1], [0.62, -1], [1, 1], [-1, 1]];
const lozenge = () => [[0, -1], [1, 0], [0, 1], [-1, 0]];
function halfMoon() { const o = [[-1, 0.4], [1, 0.4]]; for (let i = 1; i < 24; i++) { const a = i / 24 * Math.PI; o.push([Math.cos(a), 0.4 - 1.4 * Math.sin(a)]); } return o; }
function bullet() { const o = [[-0.8, 1], [0.8, 1], [0.8, -0.2]]; quad([0.8, -0.2], [0.75, -0.8], [0, -1], 10, o); quad([0, -1], [-0.75, -0.8], [-0.8, -0.2], 10, o); return o; }

// style : brilliant (facettes triangulaires et losanges), step (degrés), mixed (couronne à degrés,
// pavillon brillant), old (taille ancienne : petite table, haute couronne, colette ouverte),
// rose (base plate, dôme de facettes), briolette (goutte toute facettée), cabochon, pearl.
export const CUTS = [
  { id: 'rond', label: 'Rond brillant', family: 'Brillant', outline: ellipse, ratio: 1, style: 'brilliant' },
  { id: 'ovale', label: 'Ovale', family: 'Brillant', outline: ellipse, ratio: 1.35, style: 'brilliant' },
  { id: 'coussin', label: 'Coussin', family: 'Brillant', outline: superE(3.2), ratio: 1, style: 'brilliant' },
  { id: 'coussin-long', label: 'Coussin allongé', family: 'Brillant', outline: superE(3.2), ratio: 1.25, style: 'brilliant' },
  { id: 'princesse', label: 'Princesse', family: 'Brillant', outline: rect, ratio: 1, style: 'brilliant', corners: true },
  { id: 'radiant', label: 'Radiant', family: 'Mixte', outline: clipRect(0.18), ratio: 1.2, style: 'mixed', corners: true },
  { id: 'marquise', label: 'Marquise', family: 'Brillant', outline: marquise, ratio: 2, style: 'brilliant', points: [[0, -1], [0, 1]] },
  { id: 'poire', label: 'Poire', family: 'Brillant', outline: poire, ratio: 1.5, style: 'brilliant', points: [[0, -1]] },
  { id: 'coeur', label: 'Cœur', family: 'Brillant', outline: coeur, ratio: 1, style: 'brilliant', points: [[0, 0.82]] },
  { id: 'trillion', label: 'Trillion', family: 'Brillant', outline: trillion, ratio: 1, style: 'brilliant', points: [[0, -1], [1, 0.75], [-1, 0.75]] },
  { id: 'emeraude', label: 'Émeraude', family: 'À degrés', outline: clipRect(0.26), ratio: 1.4, style: 'step', corners: true },
  { id: 'asscher', label: 'Asscher', family: 'À degrés', outline: clipRect(0.32), ratio: 1, style: 'step', corners: true },
  { id: 'carre', label: 'Carré', family: 'À degrés', outline: rect, ratio: 1, style: 'step', corners: true },
  { id: 'baguette', label: 'Baguette', family: 'À degrés', outline: rect, ratio: 2.4, style: 'step', corners: true },
  { id: 'baguette-effilee', label: 'Baguette effilée', family: 'À degrés', outline: tapered, ratio: 2.4, style: 'step', corners: true },
  { id: 'trapeze', label: 'Trapèze', family: 'À degrés', outline: trapeze, ratio: 0.8, style: 'step', corners: true },
  { id: 'triangle', label: 'Triangle', family: 'À degrés', outline: triangle, ratio: 1, style: 'step', corners: true },
  { id: 'kite', label: 'Cerf-volant', family: 'À degrés', outline: kite, ratio: 1.3, style: 'step', corners: true },
  { id: 'bouclier', label: 'Bouclier', family: 'À degrés', outline: shield, ratio: 1, style: 'step', corners: true },
  { id: 'losange', label: 'Losange', family: 'À degrés', outline: lozenge, ratio: 1.3, style: 'step', corners: true },
  { id: 'hexagone', label: 'Hexagone', family: 'À degrés', outline: regular(6, Math.PI / 6), ratio: 1, style: 'step', corners: true },
  { id: 'octogone', label: 'Octogone', family: 'À degrés', outline: regular(8, Math.PI / 8), ratio: 1, style: 'step', corners: true },
  { id: 'demi-lune', label: 'Demi-lune', family: 'À degrés', outline: halfMoon, ratio: 0.6, style: 'step' },
  { id: 'obus', label: 'Obus', family: 'À degrés', outline: bullet, ratio: 1.4, style: 'step' },
  { id: 'ancienne', label: 'Taille ancienne (européenne)', family: 'Ancienne', outline: ellipse, ratio: 1, style: 'old' },
  { id: 'coussin-ancien', label: 'Coussin ancien (old mine)', family: 'Ancienne', outline: superE(2.8), ratio: 1, style: 'old' },
  { id: 'rose', label: 'Taille rose', family: 'Ancienne', outline: ellipse, ratio: 1, style: 'rose' },
  { id: 'briolette', label: 'Briolette', family: 'Fantaisie', outline: poire, ratio: 1.6, style: 'briolette' },
  { id: 'cabochon', label: 'Cabochon rond', family: 'Cabochon', outline: ellipse, ratio: 1, style: 'cabochon' },
  { id: 'cabochon-ovale', label: 'Cabochon ovale', family: 'Cabochon', outline: ellipse, ratio: 1.35, style: 'cabochon' },
  { id: 'cabochon-poire', label: 'Cabochon poire', family: 'Cabochon', outline: poire, ratio: 1.5, style: 'cabochon' },
  { id: 'perle', label: 'Perle ronde', family: 'Perle', outline: ellipse, ratio: 1, style: 'pearl' },
];
// profil de la briolette (rayon / largeur, hauteur / longueur) : panse ronde en bas, pointe en haut
export const BRIOLETTE_PROFILE = [[0, -0.55], [0.2, -0.53], [0.35, -0.46], [0.45, -0.34], [0.5, -0.18], [0.48, -0.02], [0.41, 0.15], [0.31, 0.3], [0.17, 0.44], [0, 0.55]];
export const cutById = id => CUTS.find(c => c.id === id) || CUTS[0];

export function centered(poly) {
  let x = 0, y = 0; poly.forEach(p => { x += p[0]; y += p[1]; });
  x /= poly.length; y /= poly.length; return poly.map(p => [p[0] - x, p[1] - y]);
}
// Échantillonne le contour par rayons partant du centre (même nombre de points pour tous les étages).
export function byAngle(poly, n, phase = 0) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + phase + i / n * 2 * Math.PI, dx = Math.cos(a), dy = Math.sin(a);
    let best = [0, 0], bt = 1e9;
    for (let j = 0; j < poly.length; j++) {
      const p = poly[j], q = poly[(j + 1) % poly.length], ex = q[0] - p[0], ey = q[1] - p[1];
      const den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
      const t = (p[0] * ey - p[1] * ex) / den, s = (p[0] * dy - p[1] * dx) / den;
      if (t > 0 && s >= -1e-5 && s <= 1 + 1e-5 && t < bt) { bt = t; best = [dx * t, dy * t]; }
    }
    out.push(best);
  }
  return out;
}
export function supportPoint(poly, dx, dy) { let b = poly[0], bd = -1e9; for (const p of poly) { const d = p[0] * dx + p[1] * dy; if (d > bd) { bd = d; b = p; } } return b; }

// Pierre de taille `cut` (objet de CUTS), largeur w (mm) ; longueur = w × ratio.
export function gemGeometry(cut, w) {
  const L = w * cut.ratio, poly = centered(cut.outline());
  const d = (w + L) / 2, st = cut.style;
  const P = (p, k, y) => [p[0] * k * w / 2, y, p[1] * k * L / 2];
  const verts = [], tri = (a, b, c) => verts.push(...a, ...b, ...c), quadF = (a, b, c, e) => { tri(a, b, c); tri(a, c, e); };
  const finish = (crown, pav, smooth = false) => {
    // chaque facette tournée vers l'extérieur (pierres convexes : centre de référence au milieu de la hauteur)
    const cy = (crown - pav) / 2;
    for (let i = 0; i < verts.length; i += 9) {
      const ax = verts[i], ay = verts[i + 1], az = verts[i + 2], bx = verts[i + 3] - ax, by = verts[i + 4] - ay, bz = verts[i + 5] - az, qx = verts[i + 6] - ax, qy = verts[i + 7] - ay, qz = verts[i + 8] - az;
      const nx = by * qz - bz * qy, ny = bz * qx - bx * qz, nz = bx * qy - by * qx;
      const mx = (ax * 3 + bx + qx) / 3, my = (ay * 3 + by + qy) / 3 - cy, mz = (az * 3 + bz + qz) / 3;
      if (nx * mx + ny * my + nz * mz < 0) for (let k = 0; k < 3; k++) { const t = verts[i + 3 + k]; verts[i + 3 + k] = verts[i + 6 + k]; verts[i + 6 + k] = t; }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    if (smooth) { const m = mergeVertices(g); m.computeVertexNormals(); m.userData = { crown, pav, poly, w, L }; return m; }
    g.computeVertexNormals(); g.userData = { crown, pav, poly, w, L }; return g;
  };
  if (st === 'pearl') {
    const g = new THREE.SphereGeometry(w / 2, 48, 32); g.userData = { crown: w / 2, pav: w / 2, poly, w, L }; return g;
  }
  if (st === 'cabochon') {   // dôme lisse suivant le contour, base plate
    const R = byAngle(poly, 64), h = 0.42 * d, rings = 12, base = -0.06 * d;
    const ring = k => R.map(p => P(p, Math.cos(k * Math.PI / 2), h * Math.sin(k * Math.PI / 2)));
    for (let l = 0; l < rings; l++) { const A = ring(l / rings), B = ring((l + 1) / rings); for (let i = 0; i < 64; i++) { const j = (i + 1) % 64; quadF(A[i], B[i], B[j], A[j]); } }
    const g0 = R.map(p => P(p, 1, base)), top = ring(0);
    for (let i = 0; i < 64; i++) { const j = (i + 1) % 64; quadF(g0[j], top[j], top[i], g0[i]); tri([0, base, 0], g0[j], g0[i]); }
    return finish(h, -base, true);
  }
  if (st === 'rose') {        // 24 facettes triangulaires en 2 couronnes, base plate
    const N = 6, G = byAngle(poly, 2 * N), M = byAngle(poly, N, Math.PI / N), h = 0.4 * d, base = -0.04 * d;
    for (let k = 0; k < N; k++) {
      const k1 = (k + 1) % N, m0 = P(M[k], 0.55, h * 0.62), mp = P(M[(k - 1 + N) % N], 0.55, h * 0.62);
      const g0 = P(G[2 * k], 1, 0), gm = P(G[2 * k + 1], 1, 0), g1 = P(G[(2 * k + 2) % (2 * N)], 1, 0);
      tri([0, h, 0], P(M[k1], 0.55, h * 0.62), m0);
      tri(m0, g0, gm); tri(m0, gm, g1); tri(mp, g0, m0);
      const b0 = P(G[2 * k], 1, base), bm = P(G[2 * k + 1], 1, base), b1 = P(G[(2 * k + 2) % (2 * N)], 1, base);
      quadF(g0, b0, bm, gm); quadF(gm, bm, b1, g1); tri([0, base, 0], bm, b0); tri([0, base, 0], b1, bm);
    }
    return finish(h, -base);
  }
  if (st === 'briolette') {   // goutte facettée, pointe en haut (pendentifs)
    const N = 12, prof = BRIOLETTE_PROFILE.map(([r, y]) => [r * w, y * L]);
    for (let s = 0; s < prof.length - 1; s++) for (let k = 0; k < N; k++) {
      const ph = s % 2 ? 0.5 : 0, a0 = (k + ph) / N * 2 * Math.PI, a1 = (k + 1 + ph) / N * 2 * Math.PI, b = (k + 0.5 + (s % 2 ? 0 : 0.5)) / N * 2 * Math.PI;
      const [r0, y0] = prof[s], [r1, y1] = prof[s + 1];
      const A0 = [r0 * Math.cos(a0), y0, r0 * Math.sin(a0)], A1 = [r0 * Math.cos(a1), y0, r0 * Math.sin(a1)];
      const B = [r1 * Math.cos(b), y1, r1 * Math.sin(b)], Bp = [r1 * Math.cos(b - 2 * Math.PI / N), y1, r1 * Math.sin(b - 2 * Math.PI / N)];
      tri(A0, B, A1); tri(A0, Bp, B);
    }
    return finish(0.55 * L, 0.55 * L);
  }
  const old = st === 'old';
  const crown = (st === 'step' ? 0.12 : old ? 0.2 : 0.16) * d, pav = (st === 'step' ? 0.42 : 0.43) * d, girdle = 0.02 * d;
  const yT = girdle / 2 + crown, yG = girdle / 2, yGb = -girdle / 2, yC = -girdle / 2 - pav;
  const polygonal = poly.length <= 8;
  if (st === 'step') {
    const base = polygonal ? poly : byAngle(poly, 24);
    const cr = [[1, yG], [0.9, yG + crown * 0.4], [0.8, yG + crown * 0.75], [0.7, yT]].map(([k, y]) => base.map(p => P(p, k, y)));
    for (let l = 0; l < 3; l++) for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length; quadF(cr[l][i], cr[l][j], cr[l + 1][j], cr[l + 1][i]); }
    const top = cr[3]; for (let i = 1; i < top.length - 1; i++) tri(top[0], top[i], top[i + 1]);
    const gb = base.map(p => P(p, 1, yGb));
    for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length; quadF(cr[0][i], cr[0][j], gb[j], gb[i]); }
    // pavillon à degrés qui se termine en arête (keel) pour les formes allongées
    const pr = [gb, base.map(p => P(p, 0.72, yGb - pav * 0.35)), base.map(p => P(p, 0.42, yGb - pav * 0.7)), base.map(p => P([p[0] * 0.25, p[1]], 0.12, yC))];
    for (let l = 0; l < 3; l++) for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length; quadF(pr[l][j], pr[l][i], pr[l + 1][i], pr[l + 1][j]); }
    const bot = pr[3]; for (let i = 1; i < bot.length - 1; i++) tri(bot[0], bot[i + 1], bot[i]);
    return finish(crown, pav);
  }
  // brillant, mixte, ancien : 16 secteurs (table, étoiles, bezels, demi-facettes, pavillon)
  const N = old ? 8 : 16, tableK = old ? 0.45 : 0.56;
  const G = byAngle(poly, 2 * N), T = byAngle(poly, N), S = byAngle(poly, N, Math.PI / N);
  if (st === 'mixed') {       // couronne à degrés + pavillon brillant
    const base = polygonal ? poly : byAngle(poly, 24);
    const cr = [[1, yG], [0.86, yG + crown * 0.5], [0.72, yT]].map(([k, y]) => base.map(p => P(p, k, y)));
    for (let l = 0; l < 2; l++) for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length; quadF(cr[l][i], cr[l][j], cr[l + 1][j], cr[l + 1][i]); }
    const top = cr[2]; for (let i = 1; i < top.length - 1; i++) tri(top[0], top[i], top[i + 1]);
    const gb = base.map(p => P(p, 1, yGb));
    for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length; quadF(cr[0][i], cr[0][j], gb[j], gb[i]); }
    for (let i = 0; i < base.length; i++) { const j = (i + 1) % base.length, m = P([(base[i][0] + base[j][0]) / 2, (base[i][1] + base[j][1]) / 2], 0.5, yC + pav * 0.45); tri(gb[j], gb[i], m); tri(m, [0, yC, 0], gb[j]); tri(gb[i], [0, yC, 0], m); }
    return finish(crown, pav);
  }
  const culet = old ? 0.1 : 0;
  for (let k = 0; k < N; k++) {
    const k1 = (k + 1) % N, km = (k - 1 + N) % N;
    const T0 = P(T[k], tableK, yT), T1 = P(T[k1], tableK, yT);
    const Sk = P(S[k], 0.8, yG + crown * 0.42), Sp = P(S[km], 0.8, yG + crown * 0.42);
    const G0 = P(G[2 * k], 1, yG), Gm = P(G[2 * k + 1], 1, yG), G1 = P(G[(2 * k + 2) % (2 * N)], 1, yG);
    tri([0, yT, 0], T1, T0); tri(T0, T1, Sk); tri(T0, Sk, G0); tri(T0, G0, Sp); tri(Sk, Gm, G0); tri(Sk, G1, Gm);
    const B0 = P(G[2 * k], 1, yGb), Bm = P(G[2 * k + 1], 1, yGb), B1 = P(G[(2 * k + 2) % (2 * N)], 1, yGb);
    quadF(G0, Gm, Bm, B0); quadF(Gm, G1, B1, Bm);
    const y1 = yC + pav * 0.45, M0 = P(T[k], 0.45, y1), M1 = P(T[k1], 0.45, y1);
    tri(B0, Bm, M0); tri(Bm, B1, M1); tri(Bm, M1, M0);
    if (culet) { const C0 = P(T[k], culet, yC), C1 = P(T[k1], culet, yC); quadF(M0, M1, C1, C0); tri([0, yC, 0], C0, C1); }
    else tri(M0, M1, [0, yC, 0]);
  }
  return finish(crown, pav);
}

// Fusion des sommets identiques (pour un lissage continu des cabochons).
function mergeVertices(g) {
  const p = g.attributes.position, map = new Map(), pos = [], idx = [];
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;
    let k = map.get(key); if (k === undefined) { k = pos.length / 3; map.set(key, k); pos.push(p.getX(i), p.getY(i), p.getZ(i)); }
    idx.push(k);
  }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setIndex(idx); return m;
}
