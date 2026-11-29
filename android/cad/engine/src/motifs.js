// Motifs décoratifs (création libre, chevalière) et plateau de chevalière.
// Un motif est dessiné à plat dans un repère local (x le long du corps, y vers l'extérieur,
// z le long du doigt, base en y = 0), puis « épouse » le corps : chaque point du métal est
// enroulé sur le cylindre du dessus du corps, comme un motif ciselé à même la bague.
// Les pierres restent rigides (leurs facettes ne se déforment pas). Unités mm.
import * as THREE from 'three';
import { Font } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cutById, gemGeometry, byAngle } from './cuts.js';
import { gemById } from './gems.js';
import { ball, tube, wall, solidify, loft, offsetRing } from './geom.js';
import FONTS from './fonts.json' with { type: 'json' };

export const MOTIFS = [
  ['feuille', 'Feuille'], ['branche', 'Branche feuillue'], ['laurier', 'Laurier'], ['fleur', 'Fleur sertie'], ['marguerite', 'Marguerite'], ['rose', 'Rose'],
  ['volute', 'Volute'], ['coeur', 'Cœur'], ['etoile', 'Étoile'], ['goutte', 'Goutte'], ['boule', 'Boule'],
];
// Réglages par défaut : taille (dimension principale, mm), épaisseur du métal (mm).
export const MOTIF_DEFAULTS = {
  feuille: { size: 6, thick: 0.7 }, branche: { size: 10, thick: 0.6 }, laurier: { size: 10, thick: 0.55 },
  fleur: { size: 6.5, thick: 0.6, petals: 5, stoneD: 2 }, marguerite: { size: 6.5, thick: 0.5, petals: 12 }, rose: { size: 6, thick: 0.55 },
  volute: { size: 5, thick: 0.8 }, coeur: { size: 5, thick: 0.9 }, etoile: { size: 5, thick: 0.8 }, goutte: { size: 5, thick: 0.9 }, boule: { size: 1.6 },
};

export const PLATEAUX = [['ovale', 'Ovale'], ['rond', 'Rond'], ['coussin', 'Coussin'], ['carre', 'Carré'], ['rectangle', 'Rectangle'], ['octogone', 'Octogone'], ['ecusson', 'Écusson']];
export const FONT_STYLES = [['serif', 'Romaine'], ['classique', 'Classique'], ['baton', 'Bâton']];
export const SIGNET_DEFAULT = { shape: 'ovale', w: 11, l: 13, h: 2.4, bevel: 0.7, face: 'gravure', text: 'GR', font: 'serif', textMode: 'creux', mirror: false, textSize: 0.85, depth: 0.45, gem: 'onyx', cut: 'cabochon-ovale', stoneD: 7 };

// ---------- Briques 2D → 3D ----------
// Contour [x, z] posé à plat, épaisseur vers le haut (y de 0 à thick), bords arrondis.
function flat(pts, thick, bevel = 0.15) {
  const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  const b = Math.min(bevel, thick * 0.35);
  const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(0.05, thick - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, b, 0);
  return solidify(g);
}
function deform(g, fn) {
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); fn(v); p.setXYZ(i, v.x, v.y, v.z); }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}
// Feuille : pointue, base effilée, bords relevés, pointe qui se cambre, nervure centrale.
function leafPts(L, W) {
  const N = 24, up = [], dn = [];
  for (let i = 1; i < N; i++) { const t = i / N, w = W / 2 * Math.sin(Math.PI * t) ** 0.85 * (1 - 0.25 * t); up.push([t * L, w]); dn.push([t * L, -w]); }
  return [[0, 0], ...up, [L, 0], ...dn.reverse()];
}
function leaf(L, W, thick, mat, curl = 0.25) {
  const yAt = (x, z) => curl * (x / L) ** 2 * L * 0.22 + 0.16 * W * (z / (W / 2)) ** 2;
  const g = deform(flat(leafPts(L, W), thick), v => { v.y += yAt(v.x, v.z); });
  const out = [new THREE.Mesh(g, mat)];
  const vein = []; for (let i = 0; i <= 8; i++) { const x = (0.06 + 0.8 * i / 8) * L; vein.push(new THREE.Vector3(x, thick + yAt(x, 0) - 0.04, 0)); }
  out.push(tube(vein, Math.max(0.09, thick * 0.16), mat));
  return out;
}
// Pétale : ellipse allongée qui part du cœur de la fleur.
function petalPts(P, W) {
  const N = 28, out = [];
  for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI; out.push([P / 2 + Math.cos(a) * P * 0.55, Math.sin(a) * W / 2]); }
  return out;
}
function petals(n, P, W, thick, tiltDeg, mat, phase = 0, lift = 0) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const g = flat(petalPts(P, W), thick, 0.12);
    deform(g, v => { v.y += 0.12 * W * (v.z / (W / 2)) ** 2; });             // pétale légèrement creusé
    g.rotateZ(tiltDeg * Math.PI / 180); g.rotateY(phase + k / n * 2 * Math.PI); g.translate(0, lift, 0);
    out.push(new THREE.Mesh(g, mat));
  }
  return out;
}
const shapeOf = (fn, s) => fn().map(([x, z]) => [x * s, z * s]);
function star(n = 5, k = 0.45) { const o = []; for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? k : 1; o.push([Math.cos(a) * r, Math.sin(a) * r]); } return o; }
const pillow = (g, R, h) => deform(g, v => { const r = Math.hypot(v.x, v.z) / R; if (v.y > 0.05) v.y += h * Math.max(0, 1 - r * r); });

/**
 * Pièces d'un motif en coordonnées locales : [{ obj, kind, name, stone? }].
 * E : { type, size, thick, petals, stoneD, gem, cut }.
 */
export function motifParts(E, mats) {
  const D = { ...(MOTIF_DEFAULTS[E.type] || {}), ...E }, m = mats.metal, s = D.size, t = D.thick, out = [];
  const metal = (obj, name) => out.push({ obj, kind: 'metal', name });
  const label = (MOTIFS.find(x => x[0] === D.type) || [0, 'Motif'])[1];
  const setStone = (d, y0) => {                         // pierre au cœur, dans une petite collerette (serti clos)
    const cut = cutById(D.cut || 'rond'), geo = gemGeometry(cut, d), { crown, pav } = geo.userData;
    const yG = y0 + pav * 0.55, st = mats.stone(geo, gemById(D.gem || 'diamant'), d); st.position.set(0, yG, 0);
    out.push({ obj: st, kind: 'gem', name: label + ' · pierre', stone: d });
    const ring = byAngle(cut.outline(), 48).map(([x, z]) => new THREE.Vector3(x * d / 2, 0, z * d / 2 * cut.ratio));
    metal(wall(ring, 0.35, y0 - 0.1, yG + crown * 0.3, m, 0, 1, 0.25), label + ' · serti');
  };
  switch (D.type) {
    case 'feuille': leaf(s, s * 0.45, t, m, 0.3).forEach(o => { o.geometry.translate(-s / 2, 0, 0); metal(o, label); }); break;   // centrée sur son point de pose
    case 'branche': case 'laurier': {
      const lau = D.type === 'laurier', stem = [], N = 10, r = t * 0.5;
      for (let i = 0; i <= N; i++) { const u = i / N; stem.push(new THREE.Vector3((u - 0.5) * s, r - 0.05, lau ? 0 : 0.45 * Math.sin(u * Math.PI * 1.6))); }   // centrée
      metal(tube(stem, r, m), label + ' · tige');
      const at = u => stem[Math.round(u * N)];
      const spots = lau ? [0.12, 0.32, 0.52, 0.72].flatMap(u => [[u, 1], [u, -1]]) : [[0.22, 1], [0.42, -1], [0.62, 1], [0.8, -1]];
      for (const [u, side] of spots) {
        const L = s * (lau ? 0.3 : 0.34), p = at(u);
        leaf(L, L * (lau ? 0.38 : 0.48), t * 0.8, m, 0.15).forEach(o => {
          o.geometry.rotateY(-side * (lau ? 0.75 : 0.9)); o.geometry.translate(p.x, 0, p.z); metal(o, label + ' · feuille');
        });
      }
      leaf(s * 0.3, s * 0.13, t * 0.8, m, 0.15).forEach(o => { o.geometry.translate(stem[N].x - 0.2, 0, stem[N].z); metal(o, label + ' · feuille'); });
      break;
    }
    case 'fleur': {
      const P = s / 2, n = D.petals || 5;
      petals(n, P, P * (n <= 5 ? 0.85 : 0.62), t, 16, m).forEach(o => metal(o, label + ' · pétale'));
      const R = Math.max(0.6, (D.stoneD || 0) / 2 + 0.35);
      metal(new THREE.Mesh(new THREE.CylinderGeometry(R, R, t + 0.3, 32).translate(0, (t + 0.3) / 2, 0), m), label + ' · cœur');
      if (D.stoneD > 0) setStone(D.stoneD, t + 0.3); else metal(ball(new THREE.Vector3(0, t + 0.3, 0), R * 0.9, m), label + ' · bouton');
      break;
    }
    case 'marguerite': {
      const P = s / 2;
      petals(D.petals || 12, P, P * 0.3, t, 8, m).forEach(o => metal(o, label + ' · pétale'));
      const R = P * 0.32;
      metal(new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16).scale(1, 0.7, 1).translate(0, t * 0.6, 0), m), label + ' · cœur');
      metal(new THREE.Mesh(new THREE.CylinderGeometry(R, R, t * 0.6 + 0.05, 24).translate(0, (t * 0.6) / 2, 0), m), label + ' · cœur');
      for (let k = 0; k < 8; k++) { const a = k / 8 * 2 * Math.PI; metal(ball(new THREE.Vector3(Math.cos(a) * R * 0.95, t * 0.6 + 0.05, Math.sin(a) * R * 0.95), 0.2, m), label + ' · grain'); }
      break;
    }
    case 'rose': {
      const P = s / 2;
      petals(5, P, P * 0.9, t, 22, m).forEach(o => metal(o, label + ' · pétale'));
      petals(5, P * 0.68, P * 0.75, t, 42, m, Math.PI / 5, 0.25).forEach(o => metal(o, label + ' · pétale'));
      metal(new THREE.Mesh(new THREE.CylinderGeometry(P * 0.3, P * 0.3, 0.6, 24).translate(0, 0.3, 0), m), label + ' · cœur');
      metal(ball(new THREE.Vector3(0, 0.75, 0), P * 0.26, m), label + ' · bouton');
      break;
    }
    case 'volute': {
      const R = s / 2, r = t / 2, pts = [], turns = 1.75;
      for (let i = 0; i <= 90; i++) { const u = i / 90, a = u * turns * 2 * Math.PI, rr = R * (1 - 0.8 * u); pts.push(new THREE.Vector3(Math.cos(a) * rr, r - 0.1, Math.sin(a) * rr)); }
      metal(tube(pts, r, m), label);
      break;
    }
    case 'coeur': { const g = pillow(flat(shapeOf(() => cutById('coeur').outline(), s / 2), t, 0.25), s / 2, t * 0.35); metal(new THREE.Mesh(g, m), label); break; }
    case 'goutte': { const g = pillow(flat(shapeOf(() => cutById('poire').outline(), s / 2).map(([x, z]) => [x * 0.66, z]), t, 0.25), s / 2, t * 0.35); metal(new THREE.Mesh(g, m), label); break; }
    case 'etoile': { const g = pillow(flat(shapeOf(star, s / 2), t, 0.2), s / 2, t * 0.4); metal(new THREE.Mesh(g, m), label); break; }
    default: metal(ball(new THREE.Vector3(0, s / 2 - 0.25 * s / 2, 0), s / 2, m), label);      // boule
  }
  return out;
}

/**
 * Pose un motif sur le corps. at : { R, phi, dx, dy, z0 } (rayon du dessus du corps, angle, décalages).
 * Le métal s'enroule sur le cylindre ; les pierres sont posées rigidement au point enroulé.
 */
export function placeMotif(parts, E, at) {
  const local = new THREE.Matrix4().compose(new THREE.Vector3(0, (E.h || 0) - 0.15, E.z || 0),   // 0,15 mm noyé dans le corps : soudure franche
    new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (E.rot || 0) * Math.PI / 180, (E.tilt || 0) * Math.PI / 180, 'YZX')), new THREE.Vector3(1, 1, 1));
  const wrap = v => { const phi = at.phi + v.x / at.R, rr = at.R + v.y; return v.set(Math.sin(phi) * rr + at.dx, Math.cos(phi) * rr + at.dy, v.z + at.z0); };
  for (const p of parts) {
    const o = p.obj; o.updateMatrixWorld(true);
    if (p.kind === 'gem') {                          // pierre rigide : repère du corps au point enroulé
      const c = new THREE.Vector3().setFromMatrixPosition(o.matrix).applyMatrix4(local), phi = at.phi + c.x / at.R;
      const n = new THREE.Vector3(Math.sin(phi), Math.cos(phi), 0), tg = new THREE.Vector3(Math.cos(phi), -Math.sin(phi), 0);
      const M = new THREE.Matrix4().makeTranslation(...wrap(c.clone()).toArray()).multiply(new THREE.Matrix4().makeBasis(tg, n, new THREE.Vector3(0, 0, 1)))
        .multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)).multiply(local).multiply(o.matrix);
      M.decompose(o.position, o.quaternion, o.scale); o.updateMatrix();
      continue;
    }
    const meshes = []; o.traverse(mesh => { if (mesh.isMesh) meshes.push([mesh, mesh.matrixWorld.clone()]); });
    for (const [mesh, mw] of meshes) {
      const g = mesh.geometry.clone().applyMatrix4(mw).applyMatrix4(local);
      deform(g, wrap); mesh.geometry = g;
    }
    o.traverse(x => { x.position.set(0, 0, 0); x.quaternion.identity(); x.scale.set(1, 1, 1); x.updateMatrix(); });
  }
  return parts;
}

// ---------- Chevalière ----------
const superE = e => () => Array.from({ length: 96 }, (_, i) => { const a = -Math.PI / 2 + i / 96 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** (2 / e), Math.sign(s) * Math.abs(s) ** (2 / e)]; });
const PLATEAU_OUTLINE = {
  ovale: () => cutById('ovale').outline(), rond: () => cutById('rond').outline(), coussin: superE(3.2), carre: superE(7), rectangle: superE(7),
  octogone: () => cutById('asscher').outline(), ecusson: () => cutById('bouclier').outline(),
};
export const signetOf = cfg => {
  const S = { ...SIGNET_DEFAULT, ...(cfg.signet || {}) };
  if (S.shape === 'rond' || S.shape === 'carre') S.l = S.w;
  return S;
};
// Moteur de géométrie booléenne (manifold) : branché par l'app ou les tests ; sans lui, la gravure
// en creux est montrée comme un émail sombre affleurant (la fonte, elle, passe toujours par manifold).
let CSG = null;
export function setCSG(wasm) { CSG = wasm; }
const toSolid = geo => {
  const g = geo.index ? geo : solidify(geo), p = g.attributes.position;
  const m = new CSG.Mesh({ numProp: 3, vertProperties: new Float32Array(p.array), triVerts: new Uint32Array(g.index.array) }); m.merge(); return new CSG.Manifold(m);
};
const fromSolid = man => {
  const mesh = man.getMesh(), np = mesh.numProp, vp = mesh.vertProperties, pos = new Float32Array(mesh.numVert * 3);
  for (let i = 0; i < mesh.numVert; i++) { pos[3 * i] = vp[i * np]; pos[3 * i + 1] = vp[i * np + 1]; pos[3 * i + 2] = vp[i * np + 2]; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(mesh.triVerts), 1));
  return toCreasedNormals(g, Math.PI / 6);
};
function textGeometry(S, maxW, maxL) {
  const font = new Font(FONTS[S.font] || FONTS.serif), glyphs = FONTS[S.font]?.glyphs || FONTS.serif.glyphs;
  const txt = [...String(S.text || '')].map(c => glyphs[c] ? c : (glyphs[c.normalize('NFD')[0]] ? c.normalize('NFD')[0] : (glyphs[c.toUpperCase()] ? c.toUpperCase() : ''))).join('').slice(0, 6);
  if (!txt.trim()) return null;
  const g = new TextGeometry(txt, { font, size: 1, depth: 1, curveSegments: 6, bevelEnabled: false });
  g.computeBoundingBox(); const bb = g.boundingBox, bw = bb.max.x - bb.min.x, bh = bb.max.y - bb.min.y;
  g.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, 0);
  const k = Math.min(maxW / bw, maxL / bh) * Math.min(1, Math.max(0.3, S.textSize));
  g.rotateX(-Math.PI / 2);                           // à plat, haut des lettres vers −z, épaisseur vers +y
  g.scale(S.mirror ? -k : k, 1, k);
  const s = solidify(g);
  if (S.mirror) { const ix = s.index.array; for (let i = 0; i < ix.length; i += 3) { const a = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = a; } s.computeVertexNormals(); }   // miroir : on remet les faces à l'endroit
  return { geo: s, w: bw * k, l: bh * k };
}
/**
 * Plateau de chevalière posé sur le dessus du corps. Retourne { outerR, stones }.
 * add(obj, stage, kind, name, tag) ; ST : étapes d'affichage ; G : géométrie générale (rin, t).
 */
export function signet(cfg, G, mats, add, ST) {
  const S = signetOf(cfg), m = mats.metal, t = G.t || 0, W2 = S.w / 2, L2 = S.l / 2, stones = [];
  const P = byAngle(PLATEAU_OUTLINE[S.shape] ? PLATEAU_OUTLINE[S.shape]() : PLATEAU_OUTLINE.ovale(), 128);
  const R0 = G.rin + 0.5, topT = cfg.shankStyle === 'chevaliere' ? 2.4 : cfg.topT;
  const yTop = G.rin + topT + t + S.h, bev = Math.min(S.bevel, S.h * 0.8, Math.min(W2, L2) * 0.4), yEdge = yTop - bev;
  const bx = 0.6, bz = Math.min(0.85, ((cfg.chevA || 0.42 * S.l) * 0.95) / L2);
  const base = P.map(([x, z]) => { const X = x * W2 * bx; return new THREE.Vector3(X, Math.sqrt(R0 * R0 - X * X), z * L2 * bz); });
  const rings = [base];
  for (let k = 1; k <= 6; k++) {                     // flancs creusés, comme une chevalière tournée
    const u = k / 6, e = 1 - (1 - u) ** 2.4;
    rings.push(P.map(([x, z], i) => new THREE.Vector3(base[i].x + (x * W2 - base[i].x) * e, base[i].y + (yEdge - base[i].y) * u, base[i].z + (z * L2 - base[i].z) * e)));
  }
  for (let j = 1; j <= 6; j++) {                     // bord du plateau arrondi (quart de cercle)
    const a = j / 6 * Math.PI / 2, ins = bev * (1 - Math.cos(a));
    rings.push(P.map(([x, z]) => new THREE.Vector3(x * (W2 - ins), yEdge + bev * Math.sin(a), z * (L2 - ins))));
  }
  let plate = loft(rings), engraved = false;
  const flatW = 2 * (W2 - bev) * 0.82, flatL = 2 * (L2 - bev) * 0.82;
  const engrave = cfg.stage >= ST.decor && S.face === 'gravure' && S.text;
  const txt = engrave ? textGeometry(S, flatW * (S.shape === 'ecusson' ? 0.8 : 1), flatL * (S.shape === 'ecusson' ? 0.8 : 1)) : null;
  if (txt && S.textMode === 'creux' && CSG) {
    try {
      const cutter = txt.geo.clone().scale(1, S.depth + 0.6, 1).translate(0, yTop - S.depth, 0);
      plate = fromSolid(toSolid(plate).subtract(toSolid(cutter))); engraved = true;
    } catch (e) { engraved = false; }
  }
  add(new THREE.Mesh(plate, m), ST.head, 'metal', 'Plateau', 'plateau');
  if (txt && S.textMode === 'relief') {
    add(new THREE.Mesh(txt.geo.clone().scale(1, 0.5, 1).translate(0, yTop - 0.08, 0), m), ST.decor, 'metal', 'Monogramme en relief', 'gravure');
  } else if (txt && !engraved) {                     // aperçu sans moteur booléen : émail sombre affleurant
    add(new THREE.Mesh(txt.geo.clone().scale(1, 0.04, 1).translate(0, yTop - 0.02, 0), mats.engrave || mats.sel), ST.decor, 'mark', 'Gravure', 'gravure');
  }
  if (cfg.stage >= ST.decor && S.face === 'pierre') {
    const cut = cutById(S.cut), d = Math.min(S.stoneD, 2 * (W2 - bev) - 1.2), geo = gemGeometry(cut, d), { crown, pav } = geo.userData;
    const L = d * cut.ratio > 2 * (L2 - bev) - 1.2 ? (2 * (L2 - bev) - 1.2) / cut.ratio : d;
    const g2 = L === d ? geo : gemGeometry(cut, L), yG = yTop + 0.15;
    const st = mats.stone(g2, gemById(S.gem), L); st.position.set(0, yG, 0);
    add(st, ST.decor, 'gem', 'Pierre du plateau', 'stone:signet'); stones.push(L);
    const ring = byAngle(cut.outline(), 64).map(([x, z]) => new THREE.Vector3(x * L / 2, 0, z * L / 2 * cut.ratio));
    add(wall(ring, 0.45, yTop - 0.3, yG + (g2.userData.crown || crown) * 0.3, m, 0, 1, 0.3), ST.decor, 'metal', 'Serti clos du plateau', 'top:signet');
  }
  return { outerR: W2 + 0.3, stones, yTop, engraved };
}
