// Bélières de pendentif (demande de Sébastien, 30/11/2026 : « ce qui se fait de mieux sur le marché »).
// Gamme inspirée des catalogues d'apprêts joaillerie (bélière effilée soudée, cannelée, pavée, en V, goutte, cœur,
// coulissante…) et des « bail builders » des logiciels de CAO : largeur, effilement, hauteur, pierres serties.
// Toutes les formes sont des solides fermés soudés au cadre du chaton : le métal sort en un seul morceau.
// Repère : pendentif face vers +Y, haut du pendentif vers −Z ; la chaîne passe selon X.
import * as THREE from 'three';

/**
 * Boucle fermée (dans le plan YZ) balayée par une section plate arrondie, d'épaisseur `thick`, de largeur
 * width(t) le long de X (t ∈ [0, 1[, t = 0 à la pointe soudée sur le pendentif). flutes : cannelures sur la face
 * extérieure ; dome : bombé de la face extérieure. Maillage étanche (grille fermée dans les deux sens).
 */
export function bandLoop(pts, { width, thick, flutes = 0, dome = 0.3, N = 140, M = 28 }) {
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal'), X = new THREE.Vector3(1, 0, 0);
  const cen = pts.reduce((m, p) => m.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
  const pos = [], idx = [], frames = [];
  for (let i = 0; i < N; i++) {
    const t = i / N, P = curve.getPointAt(t), T = curve.getTangentAt(t), n = new THREE.Vector3().crossVectors(X, T).normalize();
    if (n.dot(P.clone().sub(cen)) < 0) n.negate();
    frames.push({ t, P, n });
    const w = width(t) / 2, h = thick / 2;
    for (let j = 0; j < M; j++) {
      const a = j / M * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const u = w * Math.sign(c) * Math.abs(c) ** 0.5;          // rectangle aux angles adoucis (superellipse d'exposant 4)
      let v = h * Math.sign(s) * Math.abs(s) ** 0.5;
      if (v > 0) {
        const k = Math.min(1, Math.abs(u) / (w || 1));
        v += dome * h * (1 - k * k);                            // face extérieure bombée
        if (flutes) v -= 0.5 * h * (0.5 + 0.5 * Math.cos(flutes * Math.PI * 2 * (u / (2 * w) + 0.5))) * (1 - k ** 6);   // cannelures
      }
      pos.push(P.x + X.x * u + n.x * v, P.y + X.y * u + n.y * v, P.z + X.z * u + n.z * v);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * M + j, b = ((i + 1) % N) * M + j, c = ((i + 1) % N) * M + (j + 1) % M, d = i * M + (j + 1) % M;
    idx.push(a, b, c, a, c, d);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  if (signedVolume(g) < 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; } }
  g.computeVertexNormals();
  g.userData.frames = frames;                                   // pour poser les pierres d'une bélière pavée
  return g;
}
function signedVolume(g) {
  const p = g.attributes.position.array, ix = g.index.array; let v = 0;
  for (let i = 0; i < ix.length; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
  }
  return v / 6;
}

/** Contours de boucle (plan YZ, pointe en (0,0,0) d'abord, la boucle monte vers −Z). */
export function dropLoop(R, H, sharp = 1.4, n = 72) {           // goutte (sharp grand) à ovale (sharp petit)
  const pts = [];
  for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; pts.push(new THREE.Vector3(0, R * Math.sin(t) * Math.abs(Math.sin(t / 2)) ** sharp, -H * (1 - Math.cos(t)) / 2)); }
  return pts;
}
export function heartLoop(R, n = 96) {                         // cœur, pointe vers le pendentif
  const pts = [], s = R / 16;
  for (let i = 0; i < n; i++) {
    const t = Math.PI + i / n * Math.PI * 2, x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push(new THREE.Vector3(0, x * s, -(y + 17) * s));
  }
  return pts;
}

/** Modèles proposés (identifiant, libellé, famille) — l'app en tire sa liste. */
export const BAILS = [
  ['anneau', 'Anneau', 'Fil'], ['double', 'Double anneau', 'Fil'], ['perlee', 'Perlée', 'Fil'], ['goutte', 'Goutte', 'Fil'], ['coeur', 'Cœur', 'Fil'], ['v', 'En V (pointe)', 'Fil'],
  ['effilee', 'Effilée', 'Bande'], ['cannelee', 'Cannelée', 'Bande'], ['pavee', 'Pavée de diamants', 'Bande'], ['ruban', 'Ruban', 'Bande'], ['coulissante', 'Coulissante', 'Bande'],
];
