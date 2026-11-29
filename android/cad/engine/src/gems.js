// Pierres de joaillerie et de haute joaillerie.
// ri / sg / disp : mêmes constantes que FacetMaterial (app encyclopédie, FacetDesign.kt) quand elles y figurent.
// mohs : dureté ; look : facet (transparente), opaque, opal, pearl, moon (adulaire), star (astérie), cat (œil-de-chat).
import * as THREE from 'three';

const G = (id, name, group, ri, sg, disp, mohs, color, look = 'facet', cut = 'rond', extra = {}) => ({ id, name, group, ri, sg, disp, mohs, color, look, cut, ...extra });

export const GEMS = [
  // ---- Précieuses ----
  G('diamant', 'Diamant', 'Précieuses', 2.417, 3.52, 0.044, 10, 0xffffff),
  G('diamant-jaune', 'Diamant jaune (fancy)', 'Précieuses', 2.417, 3.52, 0.044, 10, 0xffd84a, 'facet', 'coussin'),
  G('diamant-rose', 'Diamant rose', 'Précieuses', 2.417, 3.52, 0.044, 10, 0xffb3c8, 'facet', 'radiant'),
  G('diamant-bleu', 'Diamant bleu', 'Précieuses', 2.417, 3.52, 0.044, 10, 0x8fc3ff, 'facet', 'poire'),
  G('diamant-noir', 'Diamant noir', 'Précieuses', 2.417, 3.52, 0.044, 10, 0x1a1a1c, 'opaque'),
  G('rubis', 'Rubis', 'Précieuses', 1.762, 4.00, 0.018, 9, 0xd0102e, 'facet', 'ovale'),
  G('saphir', 'Saphir bleu', 'Précieuses', 1.762, 4.00, 0.018, 9, 0x1f45c8, 'facet', 'coussin'),
  G('saphir-rose', 'Saphir rose', 'Précieuses', 1.762, 4.00, 0.018, 9, 0xff5fa2, 'facet', 'ovale'),
  G('saphir-jaune', 'Saphir jaune', 'Précieuses', 1.762, 4.00, 0.018, 9, 0xffc21a, 'facet', 'coussin'),
  G('padparadscha', 'Saphir padparadscha', 'Précieuses', 1.762, 4.00, 0.018, 9, 0xff9a7a, 'facet', 'ovale'),
  G('saphir-blanc', 'Saphir blanc', 'Précieuses', 1.762, 4.00, 0.018, 9, 0xf4f6ff),
  G('emeraude', 'Émeraude', 'Précieuses', 1.577, 2.72, 0.014, 7.75, 0x0f9a52, 'facet', 'emeraude'),
  // ---- Fines de haute joaillerie ----
  G('alexandrite', 'Alexandrite', 'Fines', 1.75, 3.73, 0.015, 8.5, 0x2f8a6a, 'facet', 'coussin', { shift: 0xa0306a }),
  G('spinelle-rouge', 'Spinelle rouge', 'Fines', 1.718, 3.60, 0.020, 8, 0xd8143c, 'facet', 'coussin'),
  G('spinelle-rose', 'Spinelle rose', 'Fines', 1.718, 3.60, 0.020, 8, 0xff5c94),
  G('spinelle-cobalt', 'Spinelle bleu cobalt', 'Fines', 1.718, 3.60, 0.020, 8, 0x2a4dff, 'facet', 'ovale'),
  G('tanzanite', 'Tanzanite', 'Fines', 1.70, 3.35, 0.021, 6.5, 0x5a4fd8, 'facet', 'coussin'),
  G('paraiba', 'Tourmaline Paraíba', 'Fines', 1.624, 3.06, 0.017, 7.25, 0x14d6d0, 'facet', 'poire'),
  G('rubellite', 'Rubellite', 'Fines', 1.624, 3.06, 0.017, 7.25, 0xd81f6a, 'facet', 'ovale'),
  G('tourmaline-verte', 'Tourmaline verte', 'Fines', 1.624, 3.06, 0.017, 7.25, 0x2f8f4a, 'facet', 'emeraude'),
  G('indicolite', 'Indicolite', 'Fines', 1.624, 3.06, 0.017, 7.25, 0x1f7fa8, 'facet', 'emeraude'),
  G('tourmaline-melon', 'Tourmaline melon d’eau', 'Fines', 1.624, 3.06, 0.017, 7.25, 0xf06a8a, 'facet', 'baguette'),
  G('demantoide', 'Grenat démantoïde', 'Fines', 1.888, 3.84, 0.057, 6.75, 0x6ac81a),
  G('tsavorite', 'Grenat tsavorite', 'Fines', 1.74, 3.61, 0.028, 7.25, 0x12b04a, 'facet', 'coussin'),
  G('spessartite', 'Grenat spessartite', 'Fines', 1.80, 4.15, 0.027, 7.25, 0xff6a12),
  G('rhodolite', 'Grenat rhodolite', 'Fines', 1.76, 3.84, 0.026, 7.25, 0xb01f5a, 'facet', 'ovale'),
  G('pyrope', 'Grenat pyrope', 'Fines', 1.746, 3.78, 0.022, 7.25, 0x8a0a1a),
  G('almandin', 'Grenat almandin', 'Fines', 1.79, 4.05, 0.024, 7.5, 0x7a0f22, 'facet', 'cabochon'),
  G('topaze-imperiale', 'Topaze impériale', 'Fines', 1.630, 3.53, 0.014, 8, 0xff9a3a, 'facet', 'poire'),
  G('topaze-bleue', 'Topaze bleue', 'Fines', 1.619, 3.53, 0.014, 8, 0x5ac8ff, 'facet', 'emeraude'),
  G('aigue-marine', 'Aigue-marine', 'Fines', 1.577, 2.72, 0.014, 7.75, 0x8fd6f0, 'facet', 'emeraude'),
  G('morganite', 'Morganite', 'Fines', 1.585, 2.80, 0.014, 7.75, 0xf7b8b0, 'facet', 'coussin'),
  G('heliodore', 'Héliodore', 'Fines', 1.577, 2.72, 0.014, 7.75, 0xf4d23a, 'facet', 'emeraude'),
  G('kunzite', 'Kunzite', 'Fines', 1.666, 3.18, 0.017, 6.75, 0xf0a8e0, 'facet', 'coussin'),
  G('peridot', 'Péridot', 'Fines', 1.67, 3.34, 0.020, 6.75, 0x9ad11e, 'facet', 'ovale'),
  G('zircon', 'Zircon bleu', 'Fines', 1.95, 4.65, 0.039, 7.25, 0x3ad0e8),
  G('chrysoberyl', 'Chrysobéryl', 'Fines', 1.75, 3.72, 0.015, 8.5, 0xd8c23a, 'facet', 'coussin'),
  G('sphene', 'Sphène', 'Fines', 1.93, 3.52, 0.051, 5.25, 0xa8c23a),
  G('benitoite', 'Bénitoïte', 'Fines', 1.77, 3.68, 0.044, 6.25, 0x3a5aff, 'facet', 'trillion'),
  G('amethyste', 'Améthyste', 'Fines', 1.544, 2.65, 0.013, 7, 0x8a3ad8, 'facet', 'ovale'),
  G('citrine', 'Citrine', 'Fines', 1.544, 2.65, 0.013, 7, 0xf2a21a, 'facet', 'coussin'),
  G('quartz-fume', 'Quartz fumé', 'Fines', 1.544, 2.65, 0.013, 7, 0x7a5a3a, 'facet', 'emeraude'),
  G('cristal', 'Cristal de roche', 'Fines', 1.544, 2.65, 0.013, 7, 0xffffff, 'facet', 'briolette'),
  G('prasiolite', 'Prasiolite', 'Fines', 1.544, 2.65, 0.013, 7, 0xb8e6a0, 'facet', 'emeraude'),
  G('iolite', 'Iolite', 'Fines', 1.542, 2.61, 0.017, 7.25, 0x5a5ac8, 'facet', 'ovale'),
  G('apatite', 'Apatite', 'Fines', 1.638, 3.18, 0.013, 5, 0x1ad0c8),
  G('opale-de-feu', 'Opale de feu', 'Fines', 1.45, 2.00, 0.010, 6, 0xff6a1a, 'facet', 'ovale'),
  G('kyanite', 'Kyanite', 'Fines', 1.72, 3.68, 0.020, 5.5, 0x2a5ad8, 'facet', 'emeraude'),
  G('andalousite', 'Andalousite', 'Fines', 1.64, 3.17, 0.016, 7.25, 0x8a6a2a, 'facet', 'coussin'),
  G('diopside', 'Diopside de chrome', 'Fines', 1.68, 3.29, 0.016, 5.5, 0x1a7a2a),
  G('sinhalite', 'Sinhalite', 'Fines', 1.69, 3.48, 0.018, 6.5, 0xa87a2a, 'facet', 'ovale'),
  G('euclase', 'Euclase', 'Fines', 1.655, 3.10, 0.016, 7.5, 0x9ad8f0),
  G('scapolite', 'Scapolite', 'Fines', 1.55, 2.68, 0.017, 6, 0xf2d26a),
  G('fluorite', 'Fluorite', 'Fines', 1.434, 3.18, 0.007, 4, 0x8a6ad8, 'facet', 'octogone'),
  // ---- Phénomènes, opaques et ornementales (cabochons) ----
  G('saphir-etoile', 'Saphir étoilé', 'Cabochons & opaques', 1.762, 4.00, 0.018, 9, 0x2a4aa8, 'star', 'cabochon-ovale'),
  G('rubis-etoile', 'Rubis étoilé', 'Cabochons & opaques', 1.762, 4.00, 0.018, 9, 0xa8183a, 'star', 'cabochon'),
  G('oeil-de-chat', 'Chrysobéryl œil-de-chat', 'Cabochons & opaques', 1.75, 3.72, 0.015, 8.5, 0xb89a2a, 'cat', 'cabochon-ovale'),
  G('opale', 'Opale noble', 'Cabochons & opaques', 1.45, 2.10, 0.010, 6, 0xe8eef2, 'opal', 'cabochon-ovale'),
  G('opale-noire', 'Opale noire', 'Cabochons & opaques', 1.45, 2.10, 0.010, 6, 0x101a2a, 'opal', 'cabochon-ovale'),
  G('jade', 'Jade jadéite', 'Cabochons & opaques', 1.66, 3.34, 0, 7, 0x2fa85a, 'opaque', 'cabochon'),
  G('turquoise', 'Turquoise', 'Cabochons & opaques', 1.62, 2.70, 0, 6, 0x3ac8c0, 'opaque', 'cabochon-ovale'),
  G('lapis', 'Lapis-lazuli', 'Cabochons & opaques', 1.50, 2.80, 0, 5.5, 0x1a2f9a, 'opaque', 'cabochon'),
  G('onyx', 'Onyx', 'Cabochons & opaques', 1.54, 2.60, 0, 7, 0x0c0c0e, 'opaque', 'cabochon-ovale'),
  G('cornaline', 'Cornaline', 'Cabochons & opaques', 1.54, 2.60, 0, 7, 0xc8441a, 'opaque', 'cabochon-ovale'),
  G('chrysoprase', 'Chrysoprase', 'Cabochons & opaques', 1.54, 2.60, 0, 7, 0x6ad89a, 'opaque', 'cabochon'),
  G('calcedoine', 'Calcédoine bleue', 'Cabochons & opaques', 1.54, 2.60, 0, 7, 0xa8b8d8, 'opaque', 'cabochon-ovale'),
  G('pierre-de-lune', 'Pierre de lune', 'Cabochons & opaques', 1.52, 2.57, 0.012, 6, 0xeef2f8, 'moon', 'cabochon-ovale'),
  G('labradorite', 'Labradorite', 'Cabochons & opaques', 1.56, 2.70, 0, 6.25, 0x3a4a52, 'opal', 'cabochon-ovale'),
  G('malachite', 'Malachite', 'Cabochons & opaques', 1.80, 3.80, 0, 3.75, 0x0f7a4a, 'opaque', 'cabochon'),
  G('oeil-de-tigre', 'Œil-de-tigre', 'Cabochons & opaques', 1.54, 2.65, 0, 7, 0x9a6a1a, 'cat', 'cabochon-ovale'),
  G('corail', 'Corail rouge', 'Cabochons & opaques', 1.49, 2.65, 0, 3.5, 0xe8442a, 'opaque', 'cabochon'),
  // ---- Perles ----
  G('perle-akoya', 'Perle Akoya', 'Perles', 1.53, 2.70, 0, 3, 0xf6f0ea, 'pearl', 'perle'),
  G('perle-tahiti', 'Perle de Tahiti', 'Perles', 1.53, 2.70, 0, 3, 0x2a2f34, 'pearl', 'perle'),
  G('perle-sud', 'Perle des mers du Sud dorée', 'Perles', 1.53, 2.70, 0, 3, 0xe8c88a, 'pearl', 'perle'),
  G('perle-douce', 'Perle d’eau douce', 'Perles', 1.53, 2.70, 0, 3, 0xf4e8f0, 'pearl', 'perle'),
  // ---- Synthétiques et substituts (déclarés comme tels) ----
  G('moissanite', 'Moissanite', 'Synthétiques', 2.65, 3.22, 0.104, 9.25, 0xfafaf2),
  G('zircone', 'Zircone cubique', 'Synthétiques', 2.15, 5.80, 0.060, 8.25, 0xffffff),
  G('diamant-labo', 'Diamant de laboratoire', 'Synthétiques', 2.417, 3.52, 0.044, 10, 0xffffff),
];
export const GROUPS = ['Précieuses', 'Fines', 'Cabochons & opaques', 'Perles', 'Synthétiques'];
export const gemById = id => GEMS.find(g => g.id === id) || GEMS[0];

// Astérie (étoile à 6 branches) et chatoyance (œil-de-chat) : des fibres d'inclusions alignées renvoient la lumière
// en lignes fines centrées sur le reflet de la lampe ; les lignes suivent la pierre quand elle tourne.
// hLocal (direction du reflet, repère de la pierre) est mis à jour avant chaque rendu par gemObject.
function phenomenon(m, rays) {
  m.userData.rays = rays;
  m.onBeforeCompile = sh => {
    sh.uniforms.hLocal = { value: new THREE.Vector3(0, 1, 0) }; m.userData.shader = sh;
    sh.vertexShader = 'varying vec3 vNLocal;\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvNLocal = normal;');
    sh.fragmentShader = 'varying vec3 vNLocal;\nuniform vec3 hLocal;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      vec3 dl = normalize(vNLocal) - hLocal; float glow = exp(-dot(dl, dl) / 0.45), line = 0.0;
      for (int k = 0; k < ${rays}; k++) { float a = 3.14159265 * float(k) / ${rays}.0; float x = dot(dl, vec3(cos(a), 0.0, sin(a))); line += exp(-x * x / 0.0015); }
      totalEmissiveRadiance += vec3(1.0, 0.98, 0.94) * min(line, 1.4) * glow * 0.85;`);
  };
  m.customProgramCacheKey = () => 'phen' + rays;
  return m;
}

// Matériau physique d'une pierre : réfraction (indice réel), dispersion (feu), absorption de couleur
// selon l'épaisseur traversée (Beer-Lambert), ou surface opaque / nacrée selon `look`.
export function gemMaterial(gem, size = 6) {
  const col = new THREE.Color(gem.color), hsl = {}; col.getHSL(hsl);
  const colorless = hsl.s < 0.12 && hsl.l > 0.85;
  switch (gem.look) {
    case 'pearl': return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15,
      iridescence: 0.75, iridescenceIOR: 1.5, iridescenceThicknessRange: [250, 600], sheen: 0.6, sheenColor: new THREE.Color(0xffe8f0), envMapIntensity: 1.1 });
    case 'opal': return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.22, iridescence: 1, iridescenceIOR: 2.2,
      iridescenceThicknessRange: [200, 900], envMapIntensity: 1.3 });
    case 'moon': return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoatRoughness: 0.2, transmission: 0.55, thickness: size * 0.4, ior: gem.ri,
      sheen: 1, sheenColor: new THREE.Color(0x9ec8ff), sheenRoughness: 0.4, clearcoat: 1, envMapIntensity: 1.2 });
    case 'star': case 'cat': return phenomenon(new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2,
      sheen: 1, sheenColor: new THREE.Color(0xffffff).lerp(col, 0.4), sheenRoughness: 0.25, envMapIntensity: 1.2 }), gem.look === 'star' ? 3 : 1);
    case 'opaque': return new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.2, envMapIntensity: 1.0,
      flatShading: gem.cut === 'rond' });
  }
  // pierre transparente facettée
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, ior: gem.ri, thickness: size * 0.7,
    dispersion: gem.disp * 25, attenuationColor: colorless ? new THREE.Color(0xffffff) : col,
    attenuationDistance: colorless ? 1e6 : size * (0.35 + hsl.l * 0.6), specularIntensity: 1, specularColor: 0xffffff,
    envMapIntensity: 1.6, flatShading: true, side: THREE.DoubleSide,
  });
}

// Plans des facettes (normale sortante n, distance d : n·p = d) tirés de la géométrie, facettes coplanaires fusionnées.
export function facetPlanes(geo) {
  if (geo.userData.planes) return geo.userData.planes;
  const p = geo.attributes.position, idx = geo.index, planes = [];
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), n = new THREE.Vector3();
  const count = idx ? idx.count : p.count;
  for (let i = 0; i < count; i += 3) {
    const ia = idx ? idx.getX(i) : i, ib = idx ? idx.getX(i + 1) : i + 1, ic = idx ? idx.getX(i + 2) : i + 2;
    A.fromBufferAttribute(p, ia); B.fromBufferAttribute(p, ib); C.fromBufferAttribute(p, ic);
    n.subVectors(B, A).cross(C.clone().sub(A)); if (n.lengthSq() < 1e-12) continue; n.normalize();
    const d = n.dot(A);
    if (!planes.some(q => q[0] * n.x + q[1] * n.y + q[2] * n.z > 0.9995 && Math.abs(q[3] - d) < 1e-3)) planes.push([n.x, n.y, n.z, d]);
  }
  return (geo.userData.planes = planes);
}

const MAXP = 160;
const VERT = `varying vec3 vLocal; varying vec3 vWorld;
void main() { vLocal = position; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
// Lancer de rayons dans la pierre (polyèdre convexe des facettes ; pour le cœur, l'échancrure est tracée
// comme son enveloppe convexe — écart limité à l'intérieur de la pierre, la silhouette reste exacte) : réfraction (Snell), Fresnel, réflexion totale,
// jusqu'à 7 rebonds, absorption (Beer-Lambert), un passage par couleur (dispersion).
const FRAG = `#define MAXP ${MAXP}
uniform vec4 planes[MAXP]; uniform int nPlanes; uniform samplerCube env; uniform vec3 camLocal; uniform vec3 ior3; uniform vec3 sigma; uniform float envGain; uniform mat3 rotW;
varying vec3 vLocal; varying vec3 vWorld;
vec3 toWorld(vec3 d) { return normalize(rotW * d); }
float fresnel(float ci, float ct, float n1, float n2) {
  float rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct), rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci); return 0.5 * (rs * rs + rp * rp);
}
float trace(vec3 p, vec3 d, vec3 nIn, float n, float sig, int ch) {
  float ci = -dot(d, nIn), st2 = (1.0 - ci * ci) / (n * n), ct = sqrt(max(0.0, 1.0 - st2));
  float F = fresnel(ci, ct, 1.0, n), acc = 0.0, thr = 1.0 - F;
  d = normalize(d / n + nIn * (ci / n - ct));
  for (int b = 0; b < 7; b++) {
    float tMin = 1e9; vec3 nOut = vec3(0.0);
    for (int i = 0; i < MAXP; i++) { if (i >= nPlanes) break; vec4 q = planes[i]; float den = dot(q.xyz, d);
      if (den > 1e-5) { float t = (q.w - dot(q.xyz, p)) / den; if (t > 1e-4 && t < tMin) { tMin = t; nOut = q.xyz; } } }
    if (tMin > 1e8) break;
    p += d * tMin; thr *= exp(-sig * tMin);
    float c1 = dot(d, nOut), s2 = n * n * (1.0 - c1 * c1);
    if (s2 >= 1.0) { d = reflect(d, nOut); continue; }                // réflexion totale interne
    float c2 = sqrt(1.0 - s2), Fo = fresnel(c1, c2, n, 1.0);
    vec3 dOut = normalize(n * d + nOut * (c2 - n * c1));
    vec3 e = textureCube(env, toWorld(dOut)).rgb;
    acc += thr * (1.0 - Fo) * (ch == 0 ? e.r : ch == 1 ? e.g : e.b);
    thr *= Fo; d = reflect(d, nOut);
  }
  return acc;
}
void main() {
  vec3 nIn = normalize(cross(dFdx(vLocal), dFdy(vLocal))), d = normalize(vLocal - camLocal);
  if (dot(nIn, d) > 0.0) nIn = -nIn;
  float ci = -dot(d, nIn), F = fresnel(ci, sqrt(max(0.0, 1.0 - (1.0 - ci * ci) / (ior3.g * ior3.g))), 1.0, ior3.g);
  vec3 refl = textureCube(env, toWorld(reflect(d, nIn))).rgb * F;
  vec3 col = vec3(trace(vLocal, d, nIn, ior3.r, sigma.r, 0), trace(vLocal, d, nIn, ior3.g, sigma.g, 1), trace(vLocal, d, nIn, ior3.b, sigma.b, 2));
  gl_FragColor = vec4((col + refl) * envGain, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Pierre transparente : vraie optique dans la pierre (shader ci-dessus). Les autres aspects gardent gemMaterial.
export function gemObject(geo, gem, size, envCube) {
  if (gem.look !== 'facet') {
    const mesh = new THREE.Mesh(geo, gemMaterial(gem, size));
    if (mesh.material.userData.rays) mesh.onBeforeRender = (r, scene, camera) => {
      const sh = mesh.material.userData.shader; if (!sh) return;
      mesh.updateMatrixWorld();
      const pos = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld), q = mesh.getWorldQuaternion(new THREE.Quaternion()).invert();
      const L = new THREE.Vector3(-6, 14, 10).normalize(), V = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld).sub(pos).normalize();
      sh.uniforms.hLocal.value.copy(L.add(V).normalize().applyQuaternion(q));
    };
    return mesh;
  }
  const pl = facetPlanes(geo).slice(0, MAXP), arr = Array.from({ length: MAXP }, (_, i) => new THREE.Vector4(...(pl[i] || [0, 1, 0, -1e3])));
  const col = new THREE.Color(gem.color), hsl = {}; col.getHSL(hsl);
  const colorless = hsl.s < 0.12 && hsl.l > 0.85;
  // absorption par mm, réglée pour que la couleur typique apparaisse après ~1,5 diamètre de trajet
  const sig = c => colorless ? 0.004 : -Math.log(Math.max(0.03, c)) / (size * 0.85);
  const spread = gem.disp / 2;                       // dispersion B–G : ior(rouge) = n − disp/2, ior(bleu) = n + disp/2
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG,
    uniforms: { planes: { value: arr }, nPlanes: { value: pl.length }, env: { value: envCube }, camLocal: { value: new THREE.Vector3() },
      ior3: { value: new THREE.Vector3(gem.ri - spread, gem.ri, gem.ri + spread) }, sigma: { value: new THREE.Vector3(sig(col.r), sig(col.g), sig(col.b)) }, envGain: { value: 1.0 }, rotW: { value: new THREE.Matrix3() } },
  });
  m.toneMapped = true;
  const mesh = new THREE.Mesh(geo, m);
  mesh.onBeforeRender = (r, scene, camera) => {
    mesh.updateMatrixWorld(); m.uniforms.rotW.value.setFromMatrix4(mesh.matrixWorld); m.uniforms.camLocal.value.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(mesh.matrixWorld.clone().invert());
  };
  return mesh;
}
