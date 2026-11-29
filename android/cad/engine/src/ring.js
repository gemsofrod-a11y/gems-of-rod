// Moteur paramétrique Studio CAO (maquette) — construction en 3 étapes :
//   1. chaton (pierre centrale de n'importe quelle taille, serti, galerie, halo)
//   2. corps (12 styles × 6 profils, raccordé au chaton)
//   3. pierres de décoration (halo, épaules : grains, rail, barrettes)
// Chaque pièce est rangée dans `parts` ; checkLinks() vérifie ensuite sur les maillages réels
// que tout se touche. Unités mm. Axe du doigt = Z, sommet de la bague = +Y.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { cutById, gemGeometry, byAngle, supportPoint } from './cuts.js';
import { gemById, gemMaterial, gemObject } from './gems.js';

export const METALS = {
  jaune: { color: 0xf1c467, rough: 0.12, density: 15.5, label: 'Or jaune 18 ct' },
  gris: { color: 0xe4e5e8, rough: 0.08, density: 15.9, label: 'Or gris 18 ct rhodié' },
  rose: { color: 0xeeb29a, rough: 0.12, density: 15.2, label: 'Or rose 18 ct' },
  platine: { color: 0xd9dad8, rough: 0.10, density: 21.4, label: 'Platine 950' },
  palladium: { color: 0xcfcfcb, rough: 0.11, density: 12.0, label: 'Palladium 950' },
  argent: { color: 0xf3f1ec, rough: 0.09, density: 10.4, label: 'Argent 925' },
};

export const SHANKS = [
  ['droit', 'Droit'], ['effile', 'Effilé'], ['inverse', 'Effilé inversé'], ['cathedrale', 'Cathédrale'],
  ['fendu', 'Fendu'], ['croise', 'Croisé (bypass)'], ['torsade', 'Torsadé'], ['vague', 'Vague'],
  ['double', 'Double anneau'], ['tension', 'Tension'], ['chevaliere', 'Chevalière'], ['eternite', 'Alliance éternité'],
  ['toi-et-moi', 'Toi et moi'], ['epaule', 'Épaulé à degrés'],
];
export const PROFILES = [['demi-jonc', 'Demi-jonc'], ['confort', 'Confort'], ['plat', 'Plat'], ['couteau', 'Couteau'], ['carre', 'Carré'], ['rond', 'Rond']];
export const SETTINGS = [
  ['griffes', 'Griffes rondes'], ['griffes-doubles', 'Griffes doubles'], ['griffes-v', 'Griffes en V'], ['griffe-aigle', 'Griffes d’aigle'],
  ['couronne', 'Couronne'], ['clos', 'Serti clos'], ['demi-clos', 'Demi-clos'], ['clos-ras', 'Clos ras (massé)'], ['tension', 'Tension'],
  ['invisible', 'Serti invisible'], ['illusion', 'Serti illusion'],
];
export const ACCENTS = [['grains', 'Grains partagés'], ['rail', 'Rail (canal)'], ['barrette', 'Barrettes'], ['micro', 'Micro-pavé 2 rangs'], ['etoile', 'Serti étoilé']];
export const ACCENT_CUTS = [['rond', 'Rond'], ['princesse', 'Princesse'], ['baguette', 'Baguette']];

export const DEFAULT = {
  stage: 3, size: 54, metal: 'jaune', shankStyle: 'fendu', profile: 'confort',
  gem: 'diamant', cut: 'rond', center: 6.5, setting: 'griffes', prongs: 4, halo: 1, haloStone: 1.3,
  accentGem: 'diamant', accentCut: 'rond', pave: true, paveStone: 1.2, accent: 'grains', bottomW: 2.2, topW: 1.7, bottomT: 1.8, topT: 1.5,
};
export const STAGES = ['Chaton', 'Corps', 'Pierres de décoration'];
export const PAV = 0.431;

// ---------- Profils de corps (u le long du doigt, v radial ; t ∈ [0, 2π[, v > 0 = extérieur) ----------
export function profilePt(name, t, a, b) {
  const c = Math.cos(t), s = Math.sin(t), se = e => [a * Math.sign(c) * Math.abs(c) ** (2 / e), b * Math.sign(s) * Math.abs(s) ** (2 / e)];
  switch (name) {
    case 'rond': return se(2);
    case 'carre': return se(9);
    case 'plat': return se(10);
    case 'demi-jonc': return s >= 0 ? [a * Math.sign(c) * Math.abs(c) ** 0.8, -b + 2 * b * s ** 0.9] : [a * Math.sign(c) * Math.abs(c) ** 0.2, -b];
    case 'couteau': return s >= 0 ? [a * Math.sign(c) * Math.abs(c) ** 0.3, -b + 2 * b * (0.3 + 0.7 * (1 - Math.abs(c))) * Math.min(1, s * 6)] : [a * Math.sign(c) * Math.abs(c) ** 0.2, -b];
    default: return se(3.2);     // confort
  }
}

// Balayage autour de Z. f(θ) -> { r, a, b, z, dx, dy } ; ouvert entre th0 et th1 (bouts fermés) ou fermé.
function sweep(f, profile, { th0 = -Math.PI, th1 = Math.PI, closed = true, N = 260, M = 32 } = {}) {
  const pos = [], idx = [], n = closed ? N : N + 1;
  for (let i = 0; i < n; i++) {
    const th = th0 + i / N * (th1 - th0), p = f(th), rx = Math.sin(th), ry = Math.cos(th);
    for (let j = 0; j < M; j++) { const [u, v] = profilePt(profile, j / M * 2 * Math.PI, p.a, p.b); const R = p.r + v; pos.push(rx * R + (p.dx || 0), ry * R + (p.dy || 0), p.z + u); }
  }
  const rows = closed ? N : N;
  for (let i = 0; i < rows; i++) for (let j = 0; j < M; j++) {
    const i1 = closed ? (i + 1) % N : i + 1;
    const a = i * M + j, b = i1 * M + j, c = i1 * M + (j + 1) % M, d = i * M + (j + 1) % M;
    idx.push(a, b, c, a, c, d);
  }
  if (!closed) for (const [row, flip] of [[0, true], [N, false]]) {    // bouchons aux deux bouts
    let cx = 0, cy = 0, cz = 0; for (let j = 0; j < M; j++) { cx += pos[(row * M + j) * 3]; cy += pos[(row * M + j) * 3 + 1]; cz += pos[(row * M + j) * 3 + 2]; }
    const k = pos.length / 3; pos.push(cx / M, cy / M, cz / M);
    for (let j = 0; j < M; j++) { const a = row * M + j, b = row * M + (j + 1) % M; flip ? idx.push(k, a, b) : idx.push(k, b, a); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function rod(a, b, r, mat) {
  const g = new THREE.Group(), d = b.clone().sub(a), L = d.length();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 14, 1), mat);
  c.position.copy(a).add(b).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  g.add(c, ball(a, r, mat), ball(b, r, mat));
  return g;
}
function ball(p, r, mat) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat); m.position.copy(p); return m; }
// Tube le long d'une courbe ; ouvert, ses deux bouts sont bouchés (maillage étanche pour l'impression).
function tube(pts, r, mat, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts, closed), T = Math.max(48, pts.length * 4), R = 12;
  const g = new THREE.TubeGeometry(curve, T, r, R, closed);
  if (!closed) {
    const pos = Array.from(g.attributes.position.array), idx = Array.from(g.index.array);
    for (const [ring, flip] of [[0, true], [T, false]]) {
      const c = curve.getPointAt(ring ? 1 : 0), k = pos.length / 3; pos.push(c.x, c.y, c.z);
      for (let j = 0; j < R; j++) { const a = ring * (R + 1) + j, b = a + 1; flip ? idx.push(k, a, b) : idx.push(k, b, a); }
    }
    const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); h.setIndex(idx); h.computeVertexNormals();
    return new THREE.Mesh(h, mat);
  }
  return new THREE.Mesh(g, mat);
}
const smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

// Muret fermé (serti clos) suivant un contour 3D au même y, de y0 à y1, épaisseur e vers l'extérieur.
// from/to : portion du contour (demi-clos).
function wall(ring, e, y0, y1, mat, from = 0, to = 1, lip = 0) {
  const n = ring.length, a = Math.round(from * n), b = Math.round(to * n), full = from === 0 && to === 1;
  const pos = [], idx = [], out = (i) => { const p = ring[(i + n) % n], q = ring[(i + 1) % n], o = ring[(i - 1 + n) % n]; const tx = q.x - o.x, tz = q.z - o.z, l = Math.hypot(tx, tz) || 1; return [tz / l, -tx / l]; };
  const cnt = full ? n : b - a + 1;
  for (let k = 0; k < cnt; k++) {
    const i = a + k, p = ring[i % n], [nx, nz] = out(i);
    const sg = Math.sign(nx * p.x + nz * p.z) || 1;      // normale vers l'extérieur
    const ox = nx * sg, oz = nz * sg;
    pos.push(p.x - ox * lip, y1, p.z - oz * lip, p.x, y0, p.z, p.x + ox * e, y0, p.z + oz * e, p.x + ox * e, y1, p.z + oz * e);
  }
  const segs = full ? n : cnt - 1;
  for (let k = 0; k < segs; k++) for (let q = 0; q < 4; q++) {
    const k1 = (k + 1) % cnt, p0 = k * 4 + q, p1 = k * 4 + (q + 1) % 4, q0 = k1 * 4 + q, q1 = k1 * 4 + (q + 1) % 4;
    idx.push(p0, q0, p1, p1, q0, q1);
  }
  if (!full) for (const [k, flip] of [[0, true], [cnt - 1, false]]) { const s = k * 4; flip ? idx.push(s, s + 1, s + 2, s, s + 2, s + 3) : idx.push(s, s + 2, s + 1, s, s + 3, s + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

// Contour décalé de δ mm (vers l'extérieur) d'un contour 3D plan.
function offsetRing(ring, d, y) {
  const n = ring.length;
  return ring.map((p, i) => {
    const q = ring[(i + 1) % n], o = ring[(i - 1 + n) % n], tx = q.x - o.x, tz = q.z - o.z, l = Math.hypot(tx, tz) || 1;
    let nx = tz / l, nz = -tx / l; if (nx * p.x + nz * p.z < 0) { nx = -nx; nz = -nz; }
    return new THREE.Vector3(p.x + nx * d, y, p.z + nz * d);
  });
}
// Points répartis à pas constant (abscisse curviligne) sur un contour fermé.
function along(ring, step) {
  const n = ring.length, seg = ring.map((p, i) => p.distanceTo(ring[(i + 1) % n])), total = seg.reduce((a, b) => a + b, 0);
  const count = Math.max(3, Math.floor(total / step)), out = [];
  for (let k = 0; k < count; k++) {
    let s = k / count * total, i = 0; while (s > seg[i]) { s -= seg[i]; i++; }
    out.push(ring[i].clone().lerp(ring[(i + 1) % n], s / seg[i]));
  }
  return out;
}

// Réglages d'édition (tous facultatifs) : thick, follow, shankBend, head { off, top, bottom, prongR, len, bend, stoneOff, prong },
// sides [{ th, d, cut, gem, prongs, setting, off, … }], select (préfixes surlignés), noHead.
const geoCache = new Map(), roundGeo = d => { if (!geoCache.has(d)) geoCache.set(d, gemGeometry(cutById('rond'), d)); return geoCache.get(d); };
const styleOf = cfg => ({ ...cfg, topT: cfg.shankStyle === 'chevaliere' ? 2.4 : cfg.topT });

function stoneInfo(cutId, w) {
  const cut = cutById(cutId === 'briolette' ? 'poire' : cutId);     // la briolette se monte en pendentif, pas en bague
  const geo = gemGeometry(cut, w), { crown, pav, poly, L } = geo.userData;
  return { cut, geo, crown, pav: cut.style === 'pearl' ? w * 0.18 : pav, poly, w, L };
}

export function geometryOf(cfg0) {
  const cfg = styleOf(cfg0), t = cfg.thick || 0, H = cfg.head || {};
  const rin = cfg.size / Math.PI / 2;                 // taille FR = tour de doigt (mm)
  const inv = cfg.setting === 'invisible', S = stoneInfo(inv ? 'princesse' : cfg.cut, cfg.center), pd = inv ? S.pav / 3 : S.pav, d = (S.w + S.L) / 2;
  const top = rin + cfg.topT + t;                     // dessus du corps sous la tête
  const headY = top + pd + 0.35;                      // rondiste ; colette 0,35 mm au-dessus du corps
  const lowY = top - 0.2, lowR = Math.min(1.5, 0.3 * Math.min(S.w, S.L)) * (H.bottom || 1);
  const railY = headY - 0.45 * pd;
  const outline = byAngle(S.poly, 64).map(p => new THREE.Vector3(p[0] * S.w / 2, 0, p[1] * S.L / 2));
  const bezel = ['clos', 'clos-ras', 'invisible'].includes(cfg.setting), e = Math.max(0.45, 0.06 * d) * (cfg.setting === 'clos-ras' ? 1.6 : 1);
  const haloD = cfg.haloStone, haloTube = 0.45 * haloD + t / 2, halos = [];
  for (let h = 0; h < (cfg.noHead || ['eternite', 'toi-et-moi'].includes(cfg.shankStyle) ? 0 : cfg.halo); h++) {
    const delta = (bezel ? e : 0) + 0.12 + haloD / 2 + 0.05 + h * (haloD + 0.1), stoneY = headY - 0.3 - h * 0.25;
    halos.push({ ring: offsetRing(outline, delta, stoneY), stoneY, frameY: stoneY - 0.35 * haloD });
  }
  const last = halos.length ? halos[halos.length - 1].ring : offsetRing(outline, bezel ? e : 0.6, 0);
  const outerR = Math.max(...last.map(p => Math.hypot(p.x, p.z))) + (halos.length ? haloTube : 0);
  const off = new THREE.Vector3(...(H.off || [0, 0, 0]));
  return { cfg, rin, S, pd, d, top, headY, lowY, lowR, railY, outline, bezel, e, halos, haloTube, outerR, off, t };
}

// Nombre de griffes possible pour une taille et un serti : l'interface ne propose que ceux-là
// et le moteur pose exactement le nombre retenu (jamais un autre en silence).
//  - formes à coins (princesse, émeraude, baguette…) : une griffe par coin, nombre fixe ;
//  - serti couronne : 6, 8 ou 10 griffes ;
//  - sinon 3 à 8, et jamais moins que le nombre de pointes à protéger (poire, marquise, cœur, trillion).
export function prongPlan(cutId, setting, n) {
  const cut = cutById(cutId), poly = cut.outline();
  let choices;
  if (cut.corners && poly.length <= 8) choices = [4];
  else if (setting === 'couronne') choices = [6, 8, 10];
  else choices = [3, 4, 5, 6, 8].filter(k => k >= Math.max(3, (cut.points || []).length));
  const count = choices.includes(n) ? n : choices.reduce((best, k) => Math.abs(k - n) < Math.abs(best - n) ? k : best, choices[0]);
  return { count, choices, fixed: choices.length === 1 };
}

// Où poser les griffes : n griffes réparties sur le contour ; chaque pointe de la pierre prend la
// griffe la plus proche (griffe en V), les formes à coins ont une griffe par coin.
function prongSpots(S, n, setting) {
  const poly = S.poly, ang = p => Math.atan2(p[1], p[0]);
  if (S.cut.corners && poly.length <= 8) {
    return [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([dx, dz]) =>
      ({ p: supportPoint(poly, dx * S.w, dz * S.L), v: poly.length <= 4 || setting === 'griffes-v' }));
  }
  const spots = byAngle(poly, n, Math.PI / n).map(p => ({ p, v: setting === 'griffes-v' }));
  for (const q of S.cut.points || []) {
    const tip = supportPoint(poly, q[0], q[1]);
    let best = -1, bd = 1e9;
    spots.forEach((s, i) => { if (s.tip) return; let d = Math.abs(ang(s.p) - ang(tip)); d = Math.min(d, 2 * Math.PI - d); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) spots[best] = { p: tip, v: true, tip: true };
  }
  return spots;
}

// Chaton complet en coordonnées locales. P : { id, label, S, gem, setting, prongs, girdleY, lowY, lowR, railY, halos, haloTube, t, H, top, e }
function chaton(P, mats, add) {
  const { metal } = mats, H = P.H || {}, t = P.t || 0, S = P.S, set = P.setting;
  const so = new THREE.Vector3(...(H.stoneOff || [0, 0, 0]));
  const gem = gemById(P.gem), pearl = S.cut.style === 'pearl';
  const placed = [];
  if (set === 'invisible') {                           // 3 × 3 princesses jointives, tenues par un treillis sous le rondiste
    const s3 = S.w / 3, g3 = gemGeometry(cutById('princesse'), s3), pv = g3.userData.pav;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const st = mats.stone(g3, gem, s3); st.position.set(i * s3, P.girdleY, j * s3).add(so);
      add(st, 1, 'gem', P.label + ' · pierre', `stone:${P.id}`); placed.push(s3);
    }
    const yb = P.girdleY - 0.1 * pv - 0.05, half = S.w / 2;
    for (const k of [-0.5, 0.5]) {
      add(rod(new THREE.Vector3(k * s3, yb, -half), new THREE.Vector3(k * s3, yb, half), 0.18, metal), 1, 'metal', P.label + ' · treillis', `top:${P.id}`);
      add(rod(new THREE.Vector3(-half, yb, k * s3), new THREE.Vector3(half, yb, k * s3), 0.18, metal), 1, 'metal', P.label + ' · treillis', `top:${P.id}`);
    }
  } else {
    const stone = mats.stone(S.geo, gem, S.w); stone.position.set(0, P.girdleY, 0).add(so);
    add(stone, 1, 'gem', P.label + ' · pierre', `stone:${P.id}`); placed.push(S.w);
  }
  const ring = (k, y) => P.outline.map(p => new THREE.Vector3(p.x * k, y, p.z * k));
  const dir = p => new THREE.Vector3(p[0] * S.w / 2, 0, p[1] * S.L / 2);
  const railK = 0.82 * (H.top || 1), r0 = (H.prongR || 0.36) + t / 2;
  if (pearl) {                                         // perle : coupelle + tige
    const R = S.w / 2, yc = P.girdleY - 0.6 * R, rc = Math.sqrt(R * R - (0.6 * R) ** 2);
    const cup = P.outline.map(p => new THREE.Vector3(p.x / (S.w / 2) * rc, yc, p.z / (S.L / 2) * rc));
    add(wall(cup, 0.4 + t / 2, P.lowY, yc + 0.15, metal), 1, 'metal', P.label + ' · coupelle', `top:${P.id}`);
    return placed;
  }
  if (set === 'tension') return placed;                // tenue par les bouts du corps
  const lowRail = () => add(new THREE.Mesh(new THREE.TorusGeometry(P.lowR, 0.32 + t / 2, 14, 64), metal).rotateX(Math.PI / 2).translateZ(-P.lowY), 1, 'metal', P.label + ' · rail bas', `low:${P.id}`);
  // montant : du rail bas jusqu'à un point du chaton (collerette, muret ou rail haut)
  const post = (to, tag) => { const ou = to.clone().setY(0).normalize(), p0 = ou.clone().multiplyScalar(P.lowR).setY(P.lowY);
    add(tube([p0, p0.clone().lerp(to, 0.5).addScaledVector(ou, 0.15), to], r0, metal).add(ball(p0, r0, metal), ball(to, r0, metal)), 1, 'metal', P.label + ' · montant', tag); };
  if (set === 'illusion') {
    // plaque miroir facettée autour d'une petite pierre : elle paraît plus grande
    const R = S.w / 2, g = P.girdleY, lat = new THREE.LatheGeometry([new THREE.Vector2(R * 0.55, g - 0.1), new THREE.Vector2(R * 1.75, g - 0.3), new THREE.Vector2(R * 1.75, g - 0.75),
      new THREE.Vector2(R * 0.5, g - 0.95), new THREE.Vector2(R * 0.55, g - 0.1)], 12);
    add(new THREE.Mesh(lat, mats.facetMetal), 1, 'metal', P.label + ' · plaque miroir', `top:${P.id}`);
    for (let k = 0; k < 4; k++) { const q = P.outline[k * 16 + 8]; add(ball(q.clone().addScaledVector(q.clone().normalize(), 0.05).setY(g + 0.12), 0.2 + t / 2, metal), 1, 'metal', P.label + ' · grain', `prong:${P.id}`); }   // grains sur le contour réel
    lowRail();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; post(new THREE.Vector3(Math.cos(a) * R * 1.2, g - 0.6, Math.sin(a) * R * 1.2), `prong:${P.id}`); }
  } else if (set === 'clos' || set === 'clos-ras' || set === 'invisible') {
    // collerette courte qui entoure le rondiste, portée par 4 montants sur le rail bas
    const crown = set === 'invisible' ? S.crown / 3 : S.crown, pv = set === 'invisible' ? S.pav / 3 : S.pav;
    const y1 = P.girdleY + crown * (set === 'clos-ras' ? 0.15 : 0.35), y0 = P.girdleY - Math.min(1.2, 0.4 * pv) - (set === 'invisible' ? 0.3 : 0);
    add(wall(P.outline.map(p => p.clone().add(so.clone().setY(0))), P.e + t / 2, y0, y1, metal, 0, 1, 0.3), 1, 'metal', P.label + ' · serti clos', `top:${P.id}`);
    lowRail();
    for (const sp of prongSpots(S, 4, 'griffes')) post(dir(sp.p).addScaledVector(dir(sp.p).normalize(), P.e / 2).setY(y0 + 0.1), `prong:${P.id}`);
  } else {
    lowRail();
    const spots = prongSpots(S, prongPlan(S.cut.id, set, P.prongs).count, set);
    // rail haut : suit la forme ; en couronne, il ondule et monte vers chaque griffe
    let railPts = ring(railK, P.railY);
    if (set === 'couronne') {
      const peaks = spots.map(s => Math.atan2(s.p[1] * S.L, s.p[0] * S.w)), hi = P.girdleY - 0.35;
      railPts = railPts.map(p => { const a = Math.atan2(p.z, p.x); const w = Math.max(...peaks.map(pk => { let da = Math.abs(a - pk); da = Math.min(da, 2 * Math.PI - da); return Math.exp(-((da / 0.32) ** 2)); })); return p.setY(P.railY + (hi - P.railY) * w); });
    }
    add(tube(railPts, 0.3 + t / 2, metal, true), 1, 'metal', P.label + ' · rail haut', `top:${P.id}`);
    if (set === 'demi-clos') {
      const y1 = P.girdleY + S.crown * 0.35;
      for (const [a, b] of [[0.15, 0.35], [0.65, 0.85]]) add(wall(P.outline, P.e * 0.8 + t / 2, P.railY - 0.3, y1, metal, a, b, 0.3), 1, 'metal', P.label + ' · demi-clos', `top:${P.id}`);
      for (const i of [16, 48]) post(P.outline[i].clone().addScaledVector(P.outline[i].clone().normalize(), P.e * 0.4).setY(P.railY - 0.2), `prong:${P.id}`);
      for (const i of [0, 32]) post(P.outline[i].clone().multiplyScalar(railK).setY(P.railY), `prong:${P.id}`);
    } else {
      spots.forEach((sp, i) => {
        const o = (H.prong || {})[i + 1] || {}, len = o.len || H.len || 1, bend = o.bend ?? H.bend ?? 0;
        const r = (o.r || 0) + (o.r ? t / 2 : r0) * (sp.v ? 1.2 : 1);
        const base = dir(sp.p), out = base.clone().normalize(), tg = new THREE.Vector3(-out.z, 0, out.x);
        const offsets = set === 'griffes-doubles' ? [-0.45, 0.45] : [0];
        for (const dt of offsets) {
          const b = base.clone().addScaledVector(tg, dt), ou = b.clone().normalize();
          const p0 = ou.clone().multiplyScalar(P.lowR).setY(P.lowY);
          const p1 = b.clone().multiplyScalar(railK).setY(P.railY);
          const tipIn = 0.3 * (len - 1);
          const p2 = b.clone().addScaledVector(ou, 0.08 - tipIn).setY(P.girdleY + 0.22 + 0.25 * (len - 1)).add(so);
          const pts = [p0, p0.clone().lerp(p1, 0.5).addScaledVector(ou, bend), p1, p1.clone().lerp(p2, 0.5).addScaledVector(ou, bend * 0.7), p2];
          const g = new THREE.Group();
          g.add(tube(pts, r, metal), ball(p0, r, metal));
          if (set === 'griffe-aigle') {                 // pointe effilée qui mord sur la couronne
            const tip = p2.clone().addScaledVector(ou, -0.7).setY(p2.y + 0.12), cone = new THREE.Mesh(new THREE.ConeGeometry(r, p2.distanceTo(tip), 12), metal);
            cone.position.copy(p2).lerp(tip, 0.5); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(p2).normalize());
            g.add(ball(p2, r, metal), cone);
          } else if (sp.v) {                            // griffe en V : protège la pointe
            g.add(ball(p2.clone().addScaledVector(tg, 0.28), r + 0.04, metal), ball(p2.clone().addScaledVector(tg, -0.28), r + 0.04, metal), ball(p2, r + 0.02, metal));
          } else g.add(ball(p2, r + 0.06, metal));
          add(g, 1, 'metal', `${P.label} · griffe ${i + 1}`, `prong:${P.id}:${i + 1}`);
        }
      });
    }
  }
  if (P.halos && P.halos.length) {
    for (const h of P.halos) add(tube(h.ring.map(p => p.clone().setY(h.frameY)), P.haloTube, metal, true), 1, 'metal', P.label + ' · siège de halo', `halo:${P.id}`);
    const last = P.halos[P.halos.length - 1], nb = Math.max(4, P.prongs);
    for (let k = 0; k < nb; k++) {                    // ponts galerie → sièges de halo, entre deux griffes
      const i = Math.round((k + 0.5) / nb * 64 + 8) % 64, from = ['clos', 'clos-ras', 'invisible'].includes(set) ? P.outline[i].clone().multiplyScalar(1).setY(last.frameY) : P.outline[i].clone().multiplyScalar(railK * 0.95).setY(P.railY);
      add(rod(from, last.ring[i].clone().setY(last.frameY), 0.34 + t / 2, metal), 1, 'metal', P.label + ' · pont de halo', `halo:${P.id}`);
    }
  }
  return placed;
}

export function buildRing(cfg0, mats) {
  const G = geometryOf(cfg0), cfg = G.cfg, group = new THREE.Group(), parts = [], t = G.t;
  const sel = cfg.select || [], style = cfg.shankStyle;
  let target = group;
  const add = (obj, stage, kind, name, tag = '') => {
    if (stage > cfg.stage) return;
    const picked = sel.some(s => tag.startsWith(s));
    obj.traverse(o => { if (!o.isMesh) return; if (o.userData.overlay) { if (picked) o.visible = false; return; } parts.push({ mesh: o, stage, kind, name, tag, picked }); if (picked) o.material = kind === 'gem' ? mats.selGem : mats.sel; });
    target.add(obj);
  };
  const { metal } = mats, stones = [];
  const accent = gemById(cfg.accentGem);
  const noHead = cfg.noHead || style === 'eternite' || style === 'toi-et-moi';

  // ---------- 1. Chaton central ----------
  const head = new THREE.Group(); head.position.copy(G.off); group.add(head);
  const setting = style === 'tension' ? 'tension' : cfg.setting;
  if (!noHead) {
    target = head;
    stones.push(...chaton({ id: 'main', label: 'Chaton central', S: G.S, gem: cfg.gem, setting, prongs: cfg.prongs, girdleY: G.headY, lowY: G.lowY, lowR: G.lowR,
      railY: G.railY, outline: G.outline, halos: G.halos, haloTube: G.haloTube, t, H: cfg.head, top: G.top, e: G.e }, mats, add)); target = group;
  }

  // ---------- 2. Corps ----------
  const follow = cfg.follow !== false, bendS = (cfg.shankBend || 0) + (style === 'croise' ? 2.4 : style === 'toi-et-moi' ? 1.4 : 0);
  const W = { droit: [2.0, 2.0, 1.7, 1.7], inverse: [1.8, 2.6, 1.8, 1.6] }[style] || [cfg.bottomW, cfg.topW, cfg.bottomT, cfg.topT];
  const branches = { fendu: [-1, 1], torsade: [-1, 1], double: [-1, 1] }[style] || [0];
  // tension : le corps s'ouvre et ses deux bouts montent pincer la pierre au rondiste
  const tens = style === 'tension' ? (() => { const hw = Math.min(G.outline[16].x, -G.outline[48].x) - 0.1; return { th: Math.atan2(hw, G.headY), rEnd: Math.hypot(G.headY, hw) }; })() : null;
  const shank = [];
  for (const sgn of branches) {
    const f = (th0) => {
      const th = Math.atan2(Math.sin(th0), Math.cos(th0));   // angle ramené dans ]-π, π] (corps ouvert en tension)
      const u = 1 - Math.abs(th) / Math.PI, at = Math.abs(th);
      let a = (W[0] + (W[1] - W[0]) * u + t) / 2, b = (W[2] + (W[3] - W[2]) * u + t) / 2;
      if (style === 'chevaliere') { const k = smooth(1 - at / 0.9); a += (4.6 - a) * k; b += (1.2 - b) * k; }
      if (style === 'torsade' || style === 'double') { a = 0.72 + t / 2; b = 0.72 + t / 2; }
      if (style === 'epaule') { const inc = [0.32, 0.5, 0.68].reduce((m, s0) => m + smooth((s0 - at) / 0.035 + 0.5), 0); a += 0.16 * inc; b += 0.11 * inc; }   // trois marches de chaque côté
      const w = follow ? smooth(1 - at / 1.2) : 0;
      const zS = at <= Math.PI / 2 ? bendS * Math.sin(2 * th) : 0;
      const p = { a, b, dx: G.off.x * w, dy: G.off.y * w, z: G.off.z * w + zS, r: G.rin + b };
      if (style === 'vague') p.z += 0.9 * Math.sin(6 * th) * (1 - smooth(1 - at / 0.6));
      if (style === 'cathedrale') p.r += smooth(1 - at / 0.75) * (G.railY - G.rin - b);
      if (style === 'fendu') { const k = 1 - smooth(at / 1.25); p.r += smooth(1 - at / 0.6) * (G.railY - G.rin - b); p.z += sgn * k * G.outline.reduce((m, q) => Math.max(m, Math.abs(q.z)), 0) * 0.82; }
      if (style === 'torsade') { const A = 0.5, ph = 7 * th; p.z += sgn * A * Math.cos(ph); p.r += sgn * A * 0.7 * Math.sin(ph); }
      if (style === 'double') p.z += sgn * Math.min(1.3, G.lowR * 0.9);
      if (tens) { const k = smooth(1 - (at - tens.th) / 0.8); p.r += k * (tens.rEnd - G.rin - b); }
      return p;
    };
    const geo = tens ? sweep(f, cfg.profile, { th0: tens.th, th1: 2 * Math.PI - tens.th, closed: false }) : sweep(f, cfg.profile);
    add(new THREE.Mesh(geo, metal), 2, 'metal', branches.length > 1 ? 'Branche du corps' : 'Corps', 'shank');
    shank.push(f);
  }
  const surf = (f, th) => { const p = f(th), n = new THREE.Vector3(Math.sin(th), Math.cos(th), 0); return { p, n, top: n.clone().multiplyScalar(p.r + p.b).add(new THREE.Vector3(p.dx, p.dy, p.z)) }; };

  // ---------- Chatons ajoutés sur le corps (posés sur le corps simple) ----------
  // toi et moi : deux chatons sur les extrémités croisées du corps
  const sides = style === 'toi-et-moi' && !(cfg.sides || []).length
    ? [{ th: -0.3, d: cfg.center * 0.8, cut: cfg.cut, gem: cfg.gem, label: 'Chaton 1' }, { th: 0.3, d: cfg.center * 0.8, cut: cfg.cut2 || cfg.cut, gem: cfg.gem2 || cfg.gem, label: 'Chaton 2' }]
    : (cfg.sides || []);
  sides.forEach((Sd, k) => {
    // sur un corps à deux branches, le chaton se pose à cheval sur les deux
    const tops = shank.map(f => surf(f, Sd.th)), n = tops[0].n, top = tops.reduce((m, q) => m.add(q.top), new THREE.Vector3()).multiplyScalar(1 / tops.length);
    const span = tops.length > 1 ? tops[0].top.distanceTo(tops[1].top) / 2 + 0.25 : 0;
    const S = stoneInfo(Sd.cut || 'rond', Sd.d), pd = S.pav;
    const g = new THREE.Group(); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    g.position.copy(top).add(new THREE.Vector3(...(Sd.off || [0, 0, 0]))); group.add(g); target = g;
    const girdleY = pd + 0.35 + t, outline = byAngle(S.poly, 64).map(p => new THREE.Vector3(p[0] * S.w / 2, 0, p[1] * S.L / 2));
    chaton({ id: 'side' + (k + 1), label: Sd.label || `Chaton ${k + 2}`, S, gem: Sd.gem || cfg.gem, setting: Sd.setting || 'griffes', prongs: Sd.prongs || 4, girdleY,
      lowY: -0.2, lowR: Math.max(span, Math.min(S.w, S.L) * 0.22 * (Sd.bottom || 1)), railY: girdleY - 0.45 * pd, outline, t, H: Sd, top: 0, e: Math.max(0.4, 0.06 * S.w) }, mats, add);
    stones.push(Sd.d); target = group;
  });

  // ---------- 3. Pierres de décoration ----------
  const acCut = cutById(cfg.accentCut || 'rond');
  const accentGeo = d => { const k = acCut.id + d; if (!geoCache.has(k)) geoCache.set(k, gemGeometry(acCut, d)); return geoCache.get(k); };
  const accentObj = d => mats.stone(accentGeo(d), accent, d);
  for (const h of G.halos) {
    const d = cfg.haloStone, pts = along(h.ring, d + 0.14);
    target = head;
    pts.forEach((p, i) => {
      const hs = accentObj(d); hs.position.copy(p);
      const q0 = pts[(i + 1) % pts.length]; hs.rotation.y = -Math.atan2(q0.z - p.z, q0.x - p.x);   // princesses / baguettes alignées sur le halo
      add(hs, 3, 'gem', 'Pierre de halo', `halostone:${i}`); stones.push(d);
      const q = pts[(i + 1) % pts.length];
      add(ball(p.clone().lerp(q, 0.5).setY(h.stoneY + 0.1), 0.22, metal), 3, 'metal', 'Grain de halo', 'halograin');
    });
    target = group;
  }
  const full = style === 'eternite';                  // alliance : tout le tour
  if (cfg.pave || full) {
    const micro = cfg.accent === 'micro', star = cfg.accent === 'etoile', d = micro ? 0.8 : acCut.id === 'baguette' ? cfg.paveStone * 0.6 : cfg.paveStone;
    const step = d + (acCut.id === 'rond' ? 0.1 : 0.02), arc = step / (G.rin + cfg.topT + t);
    const rows = micro ? [-0.42, 0.42] : [0];
    for (const f of shank.slice(0, style === 'torsade' ? 1 : shank.length)) for (const side of full ? [1] : [-1, 1]) {
      let th = full ? -Math.PI + 0.001 : 0.05;
      if (tens) th = Math.max(th, tens.th + 0.12);
      if (!full) while (th < 1.2) { const q = surf(f, side * th).top; if (Math.hypot(q.x - G.off.x, q.z - G.off.z) - d / 2 > G.outerR + 0.25) break; th += 0.01; }
      const end = full ? Math.PI - arc / 2 : 1.05;
      const free = x => sides.every(Sd => Math.abs(x - Sd.th) * (G.rin + cfg.topT) > Sd.d / 2 + d / 2 + 0.6);
      const list = []; for (; th < end; th += arc) if (free(side * th)) list.push(side * th);
      list.forEach((th, i) => {
        const { n, top } = surf(f, th);
        for (const zr of rows) {
          const s = accentObj(d);
          // serti étoilé : pierre affleurante, table au niveau du métal
          s.position.copy(top).add(new THREE.Vector3(0, 0, zr)).addScaledVector(n, star ? -accentGeo(d).userData.crown - 0.02 : -0.12 * d); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
          add(s, 3, 'gem', 'Pierre d’accompagnement', 'pavestone'); stones.push(d);
          if (star) {                                     // métal rabattu autour de la pierre + 6 rayons gravés
            const ringM = new THREE.Mesh(new THREE.TorusGeometry(d / 2 + 0.02, 0.07, 8, 32), metal); ringM.position.copy(top); ringM.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
            add(ringM, 3, 'metal', 'Serti étoilé', 'grain');
            const t1 = new THREE.Vector3(Math.cos(th), -Math.sin(th), 0), t2 = new THREE.Vector3(0, 0, 1);
            for (let k = 0; k < 6; k++) {
              const a = k * Math.PI / 3, dr = t1.clone().multiplyScalar(Math.cos(a)).addScaledVector(t2, Math.sin(a)), ray = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.07), mats.facetMetal);
              ray.position.copy(top).addScaledVector(dr, d / 2 + 0.3); ray.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dr, n, dr.clone().cross(n)));
              add(ray, 3, 'metal', 'Serti étoilé', 'grain');
            }
          }
        }
        const mids = [th - side * arc / 2]; if (i === list.length - 1 && !full) mids.push(th + side * arc / 2);
        for (const mth of mids) {
          const q = surf(f, mth).top;
          if (cfg.accent === 'barrette') add(rod(q.clone().add(new THREE.Vector3(0, 0, -d / 2 - 0.1)), q.clone().add(new THREE.Vector3(0, 0, d / 2 + 0.1)), 0.16, metal), 3, 'metal', 'Barrette', 'grain');
          else if (cfg.accent !== 'rail' && !star) for (const zz of micro ? [-0.84, 0, 0.84] : [-0.38, 0.38]) add(ball(q.clone().add(new THREE.Vector3(0, 0, zz)), micro ? 0.2 : 0.25, metal), 3, 'metal', 'Grain', 'grain');
        }
      });
      if (cfg.accent === 'rail' && list.length) {     // deux murets le long des pierres
        const a0 = Math.min(list[0], list[list.length - 1]) - arc / 2, a1 = Math.max(list[0], list[list.length - 1]) + arc / 2;
        for (const zz of [-1, 1]) {
          const fr = th => { const p = f(th); return { ...p, a: 0.16 + t / 4, b: 0.3, r: p.r + p.b + 0.05, z: p.z + zz * (d / 2 + 0.12) }; };
          add(new THREE.Mesh(sweep(fr, 'confort', full ? {} : { th0: a0, th1: a1, closed: false, N: 80, M: 16 }), metal), 3, 'metal', 'Rail', 'grain');
        }
      }
    }
  }
  group.updateMatrixWorld(true);
  return { group, parts, stones, G, head, splitGap: style === 'fendu' ? 2 * G.outline.reduce((m, q) => Math.max(m, Math.abs(q.z)), 0) * 0.82 : 0 };
}
// ---------- Contrôle des liaisons (sur les maillages réels) ----------
function worldBVH(mesh) {
  mesh.updateWorldMatrix(true, false);
  const g = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
  if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); }
  g.computeBoundingBox();
  return { g, bvh: new MeshBVH(g), box: g.boundingBox };
}
const RAY_DIR = new THREE.Vector3(0.317, 0.837, 0.446).normalize();
function inside(bvh, p) {
  const hits = bvh.raycast(new THREE.Ray(p, RAY_DIR), THREE.DoubleSide);
  return hits.length % 2 === 1;
}
function touches(A, B, eps) {
  const pa = A.g.attributes.position, step = Math.max(1, Math.floor(pa.count / 600)), v = new THREE.Vector3(), hit = {};
  for (let i = 0; i < pa.count; i += step) {
    v.fromBufferAttribute(pa, i);
    if (!B.box.containsPoint(v) && B.box.distanceToPoint(v) > eps) continue;
    if (B.bvh.closestPointToPoint(v, hit) && hit.distance <= eps) return true;
    if (inside(B.bvh, v)) return true;
  }
  return false;
}
export function checkLinks(parts, eps = 0.02) {
  const W = parts.map(p => worldBVH(p.mesh));
  const parent = parts.map((_, i) => i), find = i => parent[i] === i ? i : (parent[i] = find(parent[i]));
  for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
    if (find(i) === find(j)) continue;
    const bi = W[i].box.clone().expandByScalar(eps);
    if (!bi.intersectsBox(W[j].box)) continue;
    if (touches(W[i], W[j], eps) || touches(W[j], W[i], eps)) parent[find(i)] = find(j);
  }
  const sizes = {}; parts.forEach((_, i) => { const r = find(i); sizes[r] = (sizes[r] || 0) + 1; });
  const main = Object.entries(sizes).sort((a, b) => b[1] - a[1])[0][0];
  const floating = parts.map((p, i) => ({ ...p, i })).filter(p => String(find(p.i)) !== main);
  return { total: parts.length, blocks: Object.keys(sizes).length, floating, W };
}

// Volume du métal par échantillonnage : un point compte s'il est dans au moins une pièce de métal
// (les chevauchements ne sont donc comptés qu'une fois).
export function metalVolume(parts, W, n = 160000) {
  const idx = parts.map((p, i) => i).filter(i => parts[i].kind === 'metal');
  const box = new THREE.Box3(); idx.forEach(i => box.union(W[i].box));
  const size = box.getSize(new THREE.Vector3()), v = new THREE.Vector3();
  let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  let hit = 0;
  for (let k = 0; k < n; k++) {
    v.set(box.min.x + rnd() * size.x, box.min.y + rnd() * size.y, box.min.z + rnd() * size.z);
    for (const i of idx) if (W[i].box.containsPoint(v) && inside(W[i].bvh, v)) { hit++; break; }
  }
  const boxV = size.x * size.y * size.z, p = hit / n;
  return { volume: boxV * p, err: boxV * Math.sqrt(p * (1 - p) / n) };
}


// ---------- Rendu : un seul moteur WebGL partagé, studio photo (boîtes à lumière) ----------
function studioEnvironment() {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.BoxGeometry(60, 60, 60), new THREE.MeshBasicMaterial({ color: 0x3a3a3e, side: THREE.BackSide })));
  const panel = (w, h, x, y, z, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  };
  // couronne de boîtes à lumière autour du zénith, zénith sombre (reflet de l'appareil photo) : contraste des tables
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; panel(3.5, 3.5, 13 * Math.cos(a), 25, 13 * Math.sin(a), i % 3 ? 2.2 : 5); }
  panel(6, 26, -28, 6, 10, 3.5); panel(6, 26, 28, 6, -6, 2.8);
  panel(20, 4, 0, 2, 29, 2); panel(5, 5, 18, 18, 18, 8); panel(4, 4, -16, 20, -16, 7);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 140; i++) {                     // petites lampes : étincelles dans les pierres
    const th = rnd() * Math.PI * 2, ph = 0.15 + rnd() * 1.25, r = 27, k = rnd() < 0.5 ? 0.05 : 2 + rnd() * 9, sz = 2 + rnd() * 4;
    panel(sz, sz, r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th), k);
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: 0x9a9a9a }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -29; env.add(floor);
  return env;
}
let shared = null;
function renderer() {
  if (shared) return shared;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(2); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.outputColorSpace = THREE.SRGBColorSpace;
  const studio = studioEnvironment();
  const pm = new THREE.PMREMGenerator(r), env = pm.fromScene(studio, 0.02, 0.1, 100, { size: 512 }).texture; pm.dispose();
  const cubeRT = new THREE.WebGLCubeRenderTarget(512, { type: THREE.HalfFloatType }); new THREE.CubeCamera(0.1, 100, cubeRT).update(r, studio);
  return (shared = { r, env, cube: cubeRT.texture });
}
// canvas : <canvas> 2D visible ; draw(camera) rend dans le moteur partagé puis recopie l'image.
export function makeView(canvas, w, h, { metal = 'jaune', bg = null } = {}) {
  const { r, env, cube } = renderer();
  canvas.width = w * 2; canvas.height = h * 2;
  const scene = new THREE.Scene(); scene.environment = env;
  if (bg) scene.background = new THREE.Color(bg);
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-6, 14, 10); scene.add(key);
  const fill = new THREE.DirectionalLight(0xfff4e6, 0.5); fill.position.set(8, 4, -6); scene.add(fill);
  const M = METALS[metal] || METALS.jaune;
  const mats = {
    metal: new THREE.MeshPhysicalMaterial({ color: M.color, metalness: 1, roughness: M.rough, clearcoat: 0.35, clearcoatRoughness: 0.06, envMapIntensity: 1.15 }),
    gem: gemMaterial(gemById('diamant'), 1.3),
    stone: (geo, gem, size) => gemObject(geo, gem, size, cube),
    facetMetal: null,
    float: new THREE.MeshStandardMaterial({ color: 0xff3b3b, emissive: 0x801010, roughness: 0.4 }),
    sel: new THREE.MeshPhysicalMaterial({ color: 0x8cc4ff, emissive: 0x16406e, metalness: 0.7, roughness: 0.25, envMapIntensity: 1 }),
    selGem: new THREE.MeshPhysicalMaterial({ color: 0xa9d2ff, emissive: 0x1d4f85, metalness: 0.8, roughness: 0.05, flatShading: true }),
  };
  mats.facetMetal = mats.metal.clone(); mats.facetMetal.flatShading = true;   // plaque miroir, rayons gravés
  const draw = camera => {
    r.setSize(w, h, false); r.setClearColor(0x000000, 0); r.render(scene, camera);
    const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(r.domElement, 0, 0, canvas.width, canvas.height);
  };
  return { r, scene, mats, w, h, draw };
}
