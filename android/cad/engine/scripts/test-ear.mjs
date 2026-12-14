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
    let R; try { R = r.report(); } catch (e) { bad.push(`oreille ${label} : rapport ${e.message}`); return; } const nl = E.holes.length + (E.chains || []).length; if (R.lines.length !== nl) bad.push(`oreille ${label} : ${R.lines.length} lignes au rapport pour ${nl} bijoux et chaînes`);
    R.holes.forEach(h => { if (h.post != null && !(h.post > h.skin)) bad.push(`oreille ${label} : tige de ${h.post} mm pour ${h.skin} mm de peau (${h.at})`); });
    return r;
  }
  for (const H of EAR_HOLES) for (const t of holeTypes(H.id)) {
    ear(`${H.id} ${t}`, { side: 'droite', holes: [jewelOfType(H.id, t)] });
    if (t !== 'anneau' && t !== 'clicker') for (const [b] of EAR_BACKS) ear(`${H.id} ${t} ${b}`, { side: 'droite', holes: [{ ...jewelOfType(H.id, t), back: b }] });
  }
  // la planche complète (un bijou par trou), oreille droite, gauche, peau transparente
  const all = EAR_HOLES.filter(h => !h.cuff).map(h => defaultJewel(h.id));
  for (const side of ['droite', 'gauche']) ear(`complète ${side}`, { side, holes: all });
  ear('transparente', { side: 'droite', see: true, holes: all });
  // décalages et rotations extrêmes : rien ne doit s'enfoncer
  for (const H of EAR_HOLES) if (H.id !== 'industriel') for (const off of [[-2, 0], [2, 0], [0, -2], [0, 2]]) for (const rot of [0, 90])
    ear(`${H.id} décalé ${off} ${rot}°`, { holes: [{ ...defaultJewel(H.id), off, rot }] });
  // anneaux trop petits : agrandis pour enjamber le bord, jamais au travers de l'oreille
  for (const H of EAR_HOLES) if (H.to) { const r = ear(`${H.id} anneau Ø 2`, { holes: [{ ...jewelOfType(H.id, 'anneau'), R: 1 }] }); }
  // chaînes posées une à une (13/12/2026) : drapées d'un bijou à l'autre (1 à 3 brins), pendantes, perles et bouts ;
  // elles reposent sur la peau sans y entrer, le rapport a une ligne par chaîne ; une chaîne vers un trou vide est signalée
  const studs = ['lobe1', 'lobe2', 'lobe3', 'helix', 'tragus', 'flat', 'daith', 'conque'].map(at => jewelOfType(at, holeTypes(at)[0]));
  const ends = ['', 'perle', 'pierre', 'goutte', 'bille', 'etoile', 'lune', 'coeur'];
  for (const [a, b] of [['lobe1', 'lobe2'], ['lobe2', 'lobe3'], ['lobe1', 'helix'], ['tragus', 'lobe1'], ['flat', 'lobe3'], ['daith', 'conque']]) for (const chain of ['fine', 'forcat', 'boules', 'gourmette', 'trombone'])
    ear(`chaîne ${a}→${b} ${chain}`, { side: 'droite', holes: studs, chains: [{ a: { hole: a }, b: { hole: b }, chain, drop: 5, strands: 3, beads: 2 }] });
  ends.forEach((end, i) => ear(`chaîne pendante ${end || 'nue'}`, { side: i % 2 ? 'gauche' : 'droite', holes: studs, chains: [{ a: { hole: studs[i % studs.length].at }, chain: 'fine', len: 25, end, beads: i % 3 }] }));
  { const r = buildRing({ ...DEFAULT, jewel: 'oreille', stage: 3, ear: { holes: [studs[0]], chains: [{ a: { hole: 'lobe1' }, b: { hole: 'helix' } }] } }, mats); n++;
    if (!r.assembly().floating.length) bad.push('oreille chaîne vers un trou vide : non signalée'); }
  // pendants multi-chaînes : chaque style, motif et bout, dans plusieurs trous
  for (const at of ['lobe1', 'lobe2', 'lobe3', 'tragus', 'helix', 'helix-bas', 'anti-tragus']) for (const style of ['barre', 'gland', 'eventail']) for (const pattern of ['degrade', 'v', 'egal'])
    ear(`cascade ${at} ${style} ${pattern}`, { side: 'droite', holes: [{ ...jewelOfType(at, 'cascade'), style, pattern, n: style === 'gland' ? 12 : 5, end: ends[(at.length + style.length) % ends.length], beads: 1 }] });
  // scène de démonstration de l'app (« oreille-chaines », App.kt) : pendant multi-chaînes, puces, manchette et trois chaînes
  ear('démo chaînes', { holes: [
    { at: 'lobe1', type: 'cascade', size: 3, gem: 'diamant', cut: 'rond', style: 'barre', n: 5, len: 12, step: 6, pattern: 'v', spread: 4, chain: 'fine', end: 'goutte', endGem: 'saphir', endSize: 3, beads: 1 },
    { at: 'lobe2', type: 'puce', gem: 'diamant', cut: 'rond', size: 2.6, set: 'griffes', back: 'papillon' },
    { at: 'helix', type: 'puce', gem: 'saphir', cut: 'rond', size: 2.2, set: 'clos', back: 'papillon' },
    { at: 'manchette-milieu', type: 'manchette', bands: 2, wire: 1.1, style: 'pave', gem: 'diamant', size: 1.3, off: [0, 0], rot: 0 }],
  chains: [{ a: { hole: 'lobe2' }, b: { hole: 'helix' }, chain: 'fine', drop: 6, strands: 2, gap: 3, beads: 2, beadGem: 'perle' },
    { a: { hole: 'manchette-milieu' }, b: { hole: 'lobe2' }, chain: 'forcat', drop: 4 }, { a: { hole: 'helix' }, chain: 'fine', len: 18, end: 'etoile' }] });
  // manchettes : chaque emplacement, style, 1 à 4 bandes, avec une chaîne vers le lobe
  for (const H of EAR_HOLES.filter(h => h.cuff)) for (const style of ['lisse', 'perle', 'pave', 'pierre', 'torsade']) for (const bands of [1, 2, 3])
    ear(`manchette ${H.id} ${style} ${bands}`, { side: bands % 2 ? 'droite' : 'gauche', holes: [{ ...jewelOfType(H.id, 'manchette'), style, bands }, studs[0]],
      chains: [{ a: { hole: H.id }, b: { hole: 'lobe1' }, drop: 4 }, { a: { hole: H.id }, len: 12, end: 'pierre' }] });
  return n;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const { buildRing } = await import('../src/ring.js');
  const M = new THREE.MeshBasicMaterial(), mk = { metal: M, facetMetal: M, sel: M, selGem: M, gem: M, float: M, stone: g => new THREE.Mesh(g, M) };
  const bad = [], n = earCases(buildRing, mk, bad);
  bad.slice(0, 60).forEach(b => console.log('✗', b)); console.log(`${n} oreilles testées, ${bad.length} anomalie(s)`); process.exit(bad.length ? 1 : 0);
}
