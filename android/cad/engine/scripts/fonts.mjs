// Polices de gravure (chevalière) : sous-ensemble des polices fournies avec three.js (licences dans
// node_modules/three/examples/fonts/LICENSE), réduit aux lettres, chiffres et signes utiles
// pour un monogramme. Écrit src/fonts.json, versionné (le moteur reste sans réseau).
import { readFileSync, writeFileSync } from 'node:fs';
const keep = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&.-\'+? ÉÈÊËÀÂÇÎÏÔÙÛÜŒéèêëàâçîïôùûüœ']);
const src = { serif: 'gentilis_bold', classique: 'optimer_bold', baton: 'helvetiker_bold' }, out = {};
for (const [id, file] of Object.entries(src)) {
  const f = JSON.parse(readFileSync(new URL(`../node_modules/three/examples/fonts/${file}.typeface.json`, import.meta.url)));
  f.glyphs = Object.fromEntries(Object.entries(f.glyphs).filter(([c]) => keep.has(c)));
  delete f.original_font_information; out[id] = f;
}
writeFileSync(new URL('../src/fonts.json', import.meta.url), JSON.stringify(out));
console.log('fonts.json :', Object.entries(out).map(([k, f]) => `${k} ${Object.keys(f.glyphs).length} glyphes`).join(', '));
