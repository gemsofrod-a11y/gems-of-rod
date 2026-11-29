// Contrôle de fabrication sur tout le catalogue (lancé par la CI à chaque compilation) :
//  - aucune pièce flottante (contrôle au 0,02 mm sur les maillages réels) ;
//  - métal fusionnable en un seul solide étanche (export STL pour la fonte).
import * as THREE from 'three';
import Module from 'manifold-3d';
import { buildRing, checkLinks, prongPlan, DEFAULT, SHANKS, PROFILES, SETTINGS, ACCENTS } from '../src/ring.js';
import { CUTS } from '../src/cuts.js';
const wasm = await Module(); wasm.setup();
const M = new THREE.MeshBasicMaterial(), mats = { metal: M, facetMetal: M, sel: M, selGem: M, gem: M, float: M, stone: g => new THREE.Mesh(g, M) };
const bad = []; let n = 0;
function solid(ring) {
  const list = [];
  for (const p of ring.parts) if (p.kind === 'metal') {
    p.mesh.updateWorldMatrix(true, false);
    const g = p.mesh.geometry.clone().applyMatrix4(p.mesh.matrixWorld), q = g.attributes.position;
    const m = new wasm.Mesh({ numProp: 3, vertProperties: new Float32Array(q.array), triVerts: g.index ? new Uint32Array(g.index.array) : Uint32Array.from({ length: q.count }, (_, i) => i) });
    m.merge(); list.push(new wasm.Manifold(m));
  }
  return wasm.Manifold.union(list);
}
function run(label, cfg, expectOK = true, stl = false) {
  n++;
  const ring = buildRing({ ...DEFAULT, ...cfg }, mats), L = checkLinks(ring.parts), ok = !L.floating.length;
  if (ok !== expectOK) bad.push(`${label} : ${ok ? 'relié (attendu flottant)' : [...new Set(L.floating.map(p => p.name))].join(', ')}`);
  if (stl) { try { const u = solid(ring); if (u.isEmpty() || u.genus() < 0) throw new Error('solide vide'); } catch (e) { bad.push(`${label} : métal non étanche (${e.message || e})`); } }
}
const cuts = ['rond', 'ovale', 'coussin', 'princesse', 'radiant', 'emeraude', 'asscher', 'poire', 'marquise', 'coeur', 'trillion', 'baguette', 'ancienne', 'rose', 'cabochon-ovale'];
for (const [set] of SETTINGS) for (const cut of cuts) for (const halo of set === 'tension' ? [0] : [0, 1])
  run(`serti ${set} · ${cut} · halo ${halo}`, { setting: set, cut, halo, shankStyle: set === 'tension' ? 'tension' : 'effile', pave: false }, true, cut === 'ovale');
run('perle', { cut: 'perle', gem: 'perle-akoya', center: 8, halo: 0, pave: false, shankStyle: 'effile' }, true, true);
for (const [st] of SHANKS) for (const [pr] of PROFILES)
  run(`corps ${st} · ${pr}`, { shankStyle: st, profile: pr, halo: st === 'tension' ? 0 : 1, pave: true, setting: st === 'chevaliere' ? 'clos-ras' : 'griffes', cut: st === 'chevaliere' ? 'cabochon-ovale' : 'rond', center: st === 'chevaliere' || st === 'tension' ? 5 : 6.5 }, true, pr === 'confort');
for (const [ac] of ACCENTS) for (const st of ['effile', 'fendu', 'cathedrale', 'droit', 'eternite']) run(`accent ${ac} · ${st}`, { accent: ac, shankStyle: st, pave: true }, true, st === 'fendu');
for (const ac of ['rond', 'princesse', 'baguette']) for (const accent of ['grains', 'rail', 'etoile']) run(`accent ${accent} · ${ac}`, { accentCut: ac, accent, pave: true, halo: 1 }, true, true);
for (const off of [[2, 0, 0], [0, 1.5, 0], [0, 0, 1.2]]) run(`déplacement ${off}`, { head: { off } }, true, true);
run('le corps ne suit pas', { follow: false, head: { off: [0, 1.5, 0] } }, false);
for (const thick of [-0.3, 0.5]) run(`épaisseur ${thick}`, { thick }, true, true);
run('courbure', { shankStyle: 'effile', shankBend: 2.5, head: { bend: 0.6 } }, true, true);
run('toi et moi', { shankStyle: 'toi-et-moi', gem2: 'saphir', cut: 'poire', pave: true }, true, true);
for (const st of ['effile', 'fendu', 'double']) run(`trilogie ${st}`, { shankStyle: st, halo: 0, pave: true, sides: [{ th: -0.7, d: 3 }, { th: 0.7, d: 3 }] }, true, true);
run('chaton ajouté décollé', { shankStyle: 'effile', halo: 0, pave: false, sides: [{ th: 0.5, d: 4, off: [0, 1.0, 0] }] }, false);
// Nombre de griffes : le moteur pose exactement le nombre que l'interface affiche, pour chaque taille et serti à griffes.
let nProngs = 0;
for (const cut of CUTS.filter(c => !['cabochon', 'pearl', 'briolette'].includes(c.style))) for (const set of ['griffes', 'griffes-doubles', 'griffes-v', 'griffe-aigle', 'couronne']) for (const asked of [3, 4, 6, 8]) {
  const plan = prongPlan(cut.id, set, asked), ring = buildRing({ ...DEFAULT, cut: cut.id, setting: set, prongs: asked, halo: 0, pave: false, stage: 1 }, mats);
  const made = new Set(ring.parts.filter(p => p.tag.startsWith('prong:main:')).map(p => p.tag)).size;
  nProngs++;
  if (made !== plan.count) bad.push(`griffes ${cut.id} · ${set} · demandé ${asked} : ${made} posées, ${plan.count} annoncées`);
  if (!plan.choices.includes(plan.count)) bad.push(`griffes ${cut.id} · ${set} : ${plan.count} hors des choix ${plan.choices}`);
}
n += nProngs;
console.log(`${n} cas testés (dont ${nProngs} sur le nombre de griffes), ${bad.length} anomalie(s)`);
bad.forEach(b => console.log('  ✗ ' + b));
process.exit(bad.length ? 1 : 0);
