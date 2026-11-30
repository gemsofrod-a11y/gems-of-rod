// Fabrication (demande de Sébastien, 30/11/2026, d'après les outils de Drakon) :
//  - sièges et trous de dégagement sous chaque pierre (le métal est creusé pour recevoir la pierre et
//    laisser passer la lumière et le nettoyage), dans le poids et dans le STL de fonte ;
//  - écart entre pierres (pierres qui se touchent ou se chevauchent signalées) ;
//  - carte des épaisseurs du métal fusionné (rouge sous le minimum de fonte).
// Unités mm.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';

/** Pierres posées : repère du monde, largeur w, longueur L, couronne et pavillon (rondiste en y = 0 du repère local). */
export function gemSeats(parts) {
  const out = [];
  for (const p of parts) {
    if (p.kind !== 'gem') continue;
    const u = p.mesh.geometry.userData || {}; if (!u.w) continue;
    p.mesh.updateWorldMatrix(true, false);
    const M = p.mesh.matrixWorld.clone(), c = new THREE.Vector3().setFromMatrixPosition(M);
    const ax = new THREE.Vector3().setFromMatrixColumn(M, 0).normalize(), az = new THREE.Vector3().setFromMatrixColumn(M, 2).normalize();
    out.push({ part: p, M, c, ax, az, w: u.w, L: u.L || u.w, crown: u.crown || 0, pav: u.pav || u.w * 0.43, poly: u.poly });
  }
  return out;
}
// rayon du rondiste dans une direction : sur le vrai contour de la pierre quand il est connu (une poire est étroite
// côté pointe), sinon ellipse w × L
const radiusToward = (s, dir) => {
  const x = dir.dot(s.ax), z = dir.dot(s.az), n = Math.hypot(x, z) || 1, dx = x / n, dz = z / n;
  if (s.poly && s.poly.length > 2) {
    let best = 0;
    for (let i = 0; i < s.poly.length; i++) {
      const p = s.poly[i], q = s.poly[(i + 1) % s.poly.length], px = p[0] * s.w / 2, pz = p[1] * s.L / 2, ex = q[0] * s.w / 2 - px, ez = q[1] * s.L / 2 - pz;
      const den = dx * ez - dz * ex; if (Math.abs(den) < 1e-12) continue;
      const t = (px * ez - pz * ex) / den, u = (px * dz - pz * dx) / den;
      if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.max(best, t);
    }
    if (best > 0) return best;
  }
  return 1 / Math.sqrt((dx / (s.w / 2)) ** 2 + (dz / (s.L / 2)) ** 2);
};
/** Écarts entre pierres voisines : { min, pairs: [[i, j, écart]] } (écart < limite) ; une valeur négative = chevauchement. */
export function gemGaps(seats, limit = 0.08) {
  let min = Infinity; const pairs = [];
  for (let i = 0; i < seats.length; i++) for (let j = i + 1; j < seats.length; j++) {
    const a = seats[i], b = seats[j], d = b.c.clone().sub(a.c), D = d.length(); if (D > (Math.max(a.w, a.L) + Math.max(b.w, b.L))) continue;
    const dir = d.clone().normalize(), gap = D - radiusToward(a, dir) - radiusToward(b, dir.clone().negate());
    if (gap < min) min = gap;
    if (gap < limit) pairs.push([i, j, gap]);
  }
  return { min: min === Infinity ? null : min, pairs };
}

/**
 * Outil qui creuse sous une pierre, dans le repère du monde : siège au diamètre du rondiste (+0,03 mm) sur
 * le haut du pavillon, cône qui suit le pavillon, puis trou de dégagement (Ø 55 % de la pierre) sur 4 mm.
 */
export function seatCutter(CSG, s) {
  const { CrossSection, Manifold } = CSG, poly = (s.poly && s.poly.length > 2 ? s.poly : Array.from({ length: 32 }, (_, i) => [Math.cos(i / 32 * 2 * Math.PI), Math.sin(i / 32 * 2 * Math.PI)]));
  const outline = k => new CrossSection([poly.map(([x, z]) => [x * (s.w / 2 + 0.03) * k, -z * (s.L / 2 + 0.03) * k])], 'EvenOdd');
  const seatH = Math.max(0.12, s.pav * 0.22), coneH = s.pav * 0.85, pilotR = Math.min(s.w, s.L) * 0.275;
  // pièces extrudées le long de z (manifold), z = 0 au rondiste, vers le bas
  // chaque étape crée un nouvel objet WASM : on garde le dernier, on libère les autres
  const tmp = [], keep = x => (tmp.push(x), x);
  const o1 = keep(outline(1)), o2 = keep(outline(1)), circle = keep(CrossSection.circle(pilotR, 24));
  const seat = keep(o1.extrude(seatH + 0.03)).translate([0, 0, -seatH]);
  const cone = keep(keep(o2.extrude(coneH, 0, 0, [0.25, 0.25])).mirror([0, 0, 1])).translate([0, 0, -seatH + 0.001]);
  const pilot = keep(keep(circle.extrude(4)).mirror([0, 0, 1])).translate([0, 0, -seatH - s.pav * 0.3]);
  for (const x of tmp) try { x.delete(); } catch (e) { /* mémoire WASM */ }
  const B = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0));
  const u = Manifold.union([seat, cone, pilot]), out = u.transform(s.M.clone().multiply(B).elements);
  for (const x of [seat, cone, pilot, u]) try { x.delete(); } catch (e) { /* mémoire WASM */ }
  return out;
}
export function seatCutters(CSG, seats) {
  const list = seats.map(s => { try { return seatCutter(CSG, s); } catch (e) { return null; } }).filter(Boolean);
  if (!list.length) return null;
  const u = CSG.Manifold.union(list); for (const x of list) try { x.delete(); } catch (e) { /* mémoire WASM */ }
  return u;
}

/**
 * Épaisseur du métal en chaque sommet d'un solide fermé (géométrie indexée, normales vers l'extérieur) :
 * distance jusqu'à la paroi opposée, le long de la normale rentrante. Renvoie un Float32Array.
 */
export function thicknessOf(geo) {
  const bvh = new MeshBVH(geo), p = geo.attributes.position, n = geo.attributes.normal, out = new Float32Array(p.count);
  const ray = new THREE.Ray(), o = new THREE.Vector3(), d = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(n, i).negate(); o.fromBufferAttribute(p, i).addScaledVector(d, 0.004);
    ray.set(o, d); const hit = bvh.raycastFirst(ray, THREE.DoubleSide);
    out[i] = hit ? hit.distance + 0.004 : 9;
  }
  return out;
}
// couleur d'une épaisseur : rouge sous le minimum, orange jusqu'au confort, puis vert
export function thicknessColor(t, min = 0.6, ok = 0.8) {
  // couleurs données en sRGB (sinon le rendu les éclaircit : l'orange devenait jaune pâle)
  const S = THREE.SRGBColorSpace, c = new THREE.Color();
  if (t < min) return c.setRGB(0.86, 0.12, 0.1, S);
  if (t < ok) return c.setRGB(0.95, 0.5, 0.05, S);
  return c.setRGB(0.18, 0.66, 0.3, S).lerp(new THREE.Color().setRGB(0.15, 0.35, 0.85, S), Math.min(1, (t - ok) / 2.5));   // vert → bleu : métal massif
}
