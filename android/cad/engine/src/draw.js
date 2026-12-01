// Mode Dessin (demande de Sébastien, 01/12/2026 : « dessiner au stylet et créer le métal d'après mes tracés »).
//  - À plat : cfg.drawing = { strokes: [{ pts: [[x, y], …] (mm, y vers le bas), w (largeur du fil), fill (forme fermée remplie) }],
//    profile ('rond' | 'plat'), thick (épaisseur des fils plats et des plaques), mirror (symétrie gauche ↔ droite), use }.
//    Le bijou est posé comme un pendentif : face vers +Y, haut vers −Z (repère commun avec la bélière).
//  - Sur la bague : élément { type: 'fil', pts: [[x, y, z], …], ns: [[nx, ny, nz], …], r } tracé au doigt sur le métal ;
//    le fil est à moitié noyé dans la surface (il y est soudé).
import * as THREE from 'three';
import { tube } from './geom.js';

/** Lissage de Chaikin : un tracé au doigt devient une courbe régulière (les angles voulus restent marqués). */
export function chaikin(pts, it = 2, closed = false) {
  let p = pts;
  for (let k = 0; k < it && p.length > 2; k++) {
    const out = closed ? [] : [p[0]];
    const n = closed ? p.length : p.length - 1;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % p.length];
      out.push(a.map((v, j) => 0.75 * v + 0.25 * b[j]), a.map((v, j) => 0.25 * v + 0.75 * b[j]));
    }
    if (!closed) out.push(p[p.length - 1]);
    p = out;
  }
  return p;
}
/** Points rééchantillonnés tous les `step` mm (les doublons du doigt immobile disparaissent). */
export function resample(pts, step = 0.25) {
  if (pts.length < 2) return pts;
  const out = [pts[0]]; let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], L = Math.hypot(...b.map((v, j) => v - a[j]));
    acc += L; if (acc >= step) { out.push(b); acc = 0; }
  }
  if (out[out.length - 1] !== pts[pts.length - 1]) out.push(pts[pts.length - 1]);
  return out;
}
const closedEnough = (pts, w) => pts.length > 3 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < Math.max(1.2, w * 2);
const ccw = poly => { let a = 0; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; a += p[0] * q[1] - q[0] * p[1]; } return a < 0 ? poly.slice().reverse() : poly; };

/** Tracés du dessin à plat, symétrie appliquée et lissés : [{ pts (mm), w, fill, closed }]. */
export function drawingStrokes(D) {
  const src = (D && D.strokes) || [], out = [];
  for (const s of src) {
    if (!s.pts || s.pts.length < 2) continue;
    const w = Math.max(0.4, Math.min(4, s.w || D.w || 1));
    const closed = !!s.fill || closedEnough(s.pts, w);
    const pts = chaikin(resample(s.pts, 0.3), 2, closed);
    out.push({ pts, w, fill: !!s.fill && closed, closed });
    if (D.mirror) out.push({ pts: pts.map(([x, y]) => [-x, y]), w, fill: !!s.fill && closed, closed });
  }
  return out;
}

/**
 * Métal du dessin à plat (BufferGeometry dans le plan XZ, face vers +Y, centré en 0) — CSG : manifold-3d.
 * Fils ronds : tubes (rayon w/2) ; fils plats : contour épais extrudé sur `thick` ; formes remplies : plaques.
 * Tout est fusionné en un seul solide (union manifold) quand le moteur booléen est prêt.
 */
export function drawingMeshes(D, CSG, mat) {
  const S = drawingStrokes(D), meshes = [];
  if (!S.length) return { meshes, top: null, box: null };
  const T = Math.max(0.5, Math.min(4, D.thick || 1)), round = (D.profile || 'rond') === 'rond';
  const to3 = ([x, y], yy = 0) => new THREE.Vector3(x, yy, y);
  // fils
  if (round) {
    for (const s of S) {
      const pts = s.pts.map(p => to3(p));
      if (s.closed && !s.fill) meshes.push(tube(pts, s.w / 2, mat, true));
      else meshes.push(tube(pts, s.w / 2, mat, false));
    }
  } else if (CSG) {
    const polys = [];
    for (const s of S) {
      const r = s.w / 2, P = s.pts, n = s.closed ? P.length : P.length - 1;
      for (let i = 0; i < n; i++) {
        const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); if (L < 1e-6) continue;
        const nx = -dy / L * r, ny = dx / L * r;
        polys.push(ccw([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]));
      }
      for (const p of P) polys.push(Array.from({ length: 10 }, (_, k) => [p[0] + r * Math.cos(k / 10 * Math.PI * 2), p[1] + r * Math.sin(k / 10 * Math.PI * 2)]));
    }
    if (polys.length) meshes.push(new THREE.Mesh(extrudeXZ(CSG, new CSG.CrossSection(polys, 'Positive'), T), mat));
  }
  // plaques (formes fermées remplies) : posées derrière les fils, un peu plus fines
  const fills = S.filter(s => s.fill);
  if (fills.length && CSG) {
    const cs = new CSG.CrossSection(fills.map(s => ccw(s.pts)), 'Positive');
    const g = extrudeXZ(CSG, cs, Math.max(0.5, T * 0.8)); g.translate(0, round ? -Math.min(...S.map(s => s.w)) * 0.2 : 0, 0);
    meshes.push(new THREE.Mesh(g, mat));
  }
  const box = new THREE.Box3(); meshes.forEach(m => box.expandByObject(m));
  // point le plus haut (−Z) : là où se soude la bélière
  // dessin symétrique : la bélière va sur l'axe (point le plus haut qui touche l'axe), le bijou reste centré
  let top = null;
  const onAxis = D.mirror ? S.flatMap(s => s.pts.filter(p => Math.abs(p[0]) < Math.max(0.6, s.w))) : [];
  for (const p of onAxis.length ? onAxis : S.flatMap(s => s.pts)) if (!top || p[1] < top[1]) top = p;
  if (onAxis.length) top = [0, top[1]];
  return { meshes, top: top && to3(top), box };
}
// section 2D (x, y) → solide d'épaisseur T dans le plan XZ, centré sur y = 0 (y du dessin → z du monde)
function extrudeXZ(CSG, cs, T) {
  const man = cs.extrude(T), mesh = man.getMesh(), np = mesh.numProp, pos = new Float32Array(mesh.numVert * 3);
  for (let i = 0; i < mesh.numVert; i++) { const x = mesh.vertProperties[i * np], y = mesh.vertProperties[i * np + 1], z = mesh.vertProperties[i * np + 2]; pos[3 * i] = x; pos[3 * i + 1] = z - T / 2; pos[3 * i + 2] = y; }
  const idx = new Uint32Array(mesh.triVerts);
  for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }   // (x, y, z) → (x, z, y) retourne les faces
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  man.delete(); cs.delete();
  return g;
}

/** Fil dessiné sur la bague : tube le long des points touchés, à moitié noyé dans le métal (soudé). */
export function wireMesh(E, mat) {
  const r = Math.max(0.25, Math.min(1.5, E.r || 0.5));
  const P = (E.pts || []).map(p => new THREE.Vector3(...p)), N = (E.ns || []).map(n => new THREE.Vector3(...n));
  if (P.length < 2) return null;
  const pts = P.map((p, i) => p.clone().addScaledVector(N[i] || new THREE.Vector3(), r * 0.45));
  const sm = chaikin(resample(pts.map(p => p.toArray()), 0.2), 2).map(a => new THREE.Vector3(...a));
  return tube(sm, r, mat, false);
}
