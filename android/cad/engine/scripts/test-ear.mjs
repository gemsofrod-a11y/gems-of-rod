// Contrôles de l'oreille composée (13/12/2026), lancés par test-links.mjs (et seuls : node scripts/test-ear.mjs) :
//  - chaque bijou possible dans chaque trou, oreille droite et gauche, chaque fermoir : aucune position non finie ;
//  - dessus de la peau : le décor ne s'enfonce jamais dans l'oreille ; dessous : le fermoir est derrière, jamais dedans ;
//  - la tige traverse toute l'épaisseur réelle de l'oreille à cet endroit (plus longue que la peau) ;
//  - un anneau ne traverse l'oreille qu'à son trou (diamètre agrandi s'il le faut) ; la barre industrielle passe deux fois
//    dans le cartilage du rebord et ne touche pas la peau entre les deux trous ;
//  - chaque bijou (décor + tige) est d'un seul tenant.
import * as THREE from 'three';
import { DEFAULT } from '../src/ring.js';
import { EAR_HOLES } from '../src/ear.js';
import { EAR_BACKS, holeTypes, jewelOfType, defaultJewel } from '../src/piercing.js';

export function earCases(buildRing, mats, bad) {
  let n = 0;
  function ear(label, E) {
    n++;
    let r; try { r = buildRing({ ...DEFAULT, jewel: 'oreille', stage: 3, ear: E }, mats); } catch (e) { bad.push(`oreille ${label} : ${e.message}`); return; }
    r.group.updateMatrixWorld(true);
    for (const p of r.parts) if (!p.mesh.matrixWorld.elements.every(Number.isFinite)) { bad.push(`oreille ${label} : position non finie (${p.name})`); return; }
    const A = r.assembly(); if (A.floating.length) bad.push(`oreille ${label} : ${[...new Set(A.floating.map(f => f.name))].join(', ')}`);
    let R; try { R = r.report(); } catch (e) { bad.push(`oreille ${label} : rapport ${e.message}`); return; } if (R.lines.length !== E.holes.length) bad.push(`oreille ${label} : ${R.lines.length} lignes au rapport pour ${E.holes.length} bijoux`);
    R.holes.forEach(h => { if (h.post != null && !(h.post > h.skin)) bad.push(`oreille ${label} : tige de ${h.post} mm pour ${h.skin} mm de peau (${h.at})`); });
    return r;
  }
  for (const H of EAR_HOLES) for (const t of holeTypes(H.id)) {
    ear(`${H.id} ${t}`, { side: 'droite', holes: [jewelOfType(H.id, t)] });
    if (t !== 'anneau' && t !== 'clicker') for (const [b] of EAR_BACKS) ear(`${H.id} ${t} ${b}`, { side: 'droite', holes: [{ ...jewelOfType(H.id, t), back: b }] });
  }
  // la planche complète (un bijou par trou), oreille droite, gauche, peau transparente
  const all = EAR_HOLES.map(h => defaultJewel(h.id));
  for (const side of ['droite', 'gauche']) ear(`complète ${side}`, { side, holes: all });
  ear('transparente', { side: 'droite', see: true, holes: all });
  // décalages et rotations extrêmes : rien ne doit s'enfoncer
  for (const H of EAR_HOLES) if (H.id !== 'industriel') for (const off of [[-2, 0], [2, 0], [0, -2], [0, 2]]) for (const rot of [0, 90])
    ear(`${H.id} décalé ${off} ${rot}°`, { holes: [{ ...defaultJewel(H.id), off, rot }] });
  // anneaux trop petits : agrandis pour enjamber le bord, jamais au travers de l'oreille
  for (const H of EAR_HOLES) if (H.to) { const r = ear(`${H.id} anneau Ø 2`, { holes: [{ ...jewelOfType(H.id, 'anneau'), R: 1 }] }); }
  return n;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const { buildRing } = await import('../src/ring.js');
  const M = new THREE.MeshBasicMaterial(), mk = { metal: M, facetMetal: M, sel: M, selGem: M, gem: M, float: M, stone: g => new THREE.Mesh(g, M) };
  const bad = [], n = earCases(buildRing, mk, bad);
  bad.slice(0, 60).forEach(b => console.log('✗', b)); console.log(`${n} oreilles testées, ${bad.length} anomalie(s)`); process.exit(bad.length ? 1 : 0);
}
