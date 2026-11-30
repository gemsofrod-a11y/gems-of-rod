// Polices de gravure (chevalière, textes gravés). Deux sources, toutes libres :
//  - polices fournies avec three.js (licences dans node_modules/three/examples/fonts/LICENSE) ;
//  - polices Google Fonts (licence SIL Open Font License) des paquets @fontsource, converties ici
//    du WOFF au format « typeface » de three.js par opentype.js.
// Réduites aux lettres, chiffres, accents et signes utiles à une gravure. Écrit src/fonts.json,
// versionné (le moteur reste sans réseau) : relancer `node scripts/fonts.mjs` après un changement.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';
const keep = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&.,;:!?-\'’+()/« »"°♥ ÉÈÊËÀÂÄÇÎÏÔÖÙÛÜŸŒÆéèêëàâäçîïôöùûüÿœæ']);
const THREE_FONTS = { serif: 'gentilis_bold', classique: 'optimer_bold', baton: 'helvetiker_bold' };
// id : [paquet @fontsource, graisse, style]
const OFL = {
  anglaise: ['pinyon-script', 400], calligraphie: ['great-vibes', 400], parisienne: ['parisienne', 400], fleurie: ['monsieur-la-doulaise', 400],
  gothique: ['unifrakturcook', 700], capitales: ['cinzel', 700], decorative: ['cinzel-decorative', 700], didot: ['playfair-display', 700],
  garamond: ['cormorant-garamond', 700], 'art-deco': ['limelight', 400], onciale: ['uncial-antiqua', 400], moderne: ['josefin-sans', 700],
};
const out = {};
for (const [id, file] of Object.entries(THREE_FONTS)) {
  const f = JSON.parse(readFileSync(new URL(`../node_modules/three/examples/fonts/${file}.typeface.json`, import.meta.url)));
  f.glyphs = Object.fromEntries(Object.entries(f.glyphs).filter(([c]) => keep.has(c)));
  delete f.original_font_information; out[id] = f;
}
const r = v => Math.round(v);
for (const [id, [pkg, weight]] of Object.entries(OFL)) {
  const buf = readFileSync(new URL(`../node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff`, import.meta.url));
  const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)), k = 1000 / font.unitsPerEm, glyphs = {};
  for (const c of keep) {
    const g = font.charToGlyph(c); if (!g || (g.index === 0 && c !== ' ')) continue;
    const o = [];
    for (const cmd of g.path.commands) {            // format three.js : point d'arrivée d'abord, puis les points de contrôle
      if (cmd.type === 'M') o.push('m', r(cmd.x * k), r(cmd.y * k));
      else if (cmd.type === 'L') o.push('l', r(cmd.x * k), r(cmd.y * k));
      else if (cmd.type === 'Q') o.push('q', r(cmd.x * k), r(cmd.y * k), r(cmd.x1 * k), r(cmd.y1 * k));
      else if (cmd.type === 'C') o.push('b', r(cmd.x * k), r(cmd.y * k), r(cmd.x1 * k), r(cmd.y1 * k), r(cmd.x2 * k), r(cmd.y2 * k));
    }
    const bb = g.getBoundingBox();
    glyphs[c] = { ha: r(g.advanceWidth * k), x_min: r(bb.x1 * k), x_max: r(bb.x2 * k), o: o.join(' ') };
  }
  out[id] = { glyphs, familyName: font.names.fontFamily?.en || pkg, ascender: r(font.ascender * k), descender: r(font.descender * k),
    underlinePosition: r((font.tables.post?.underlinePosition || -100) * k), underlineThickness: r((font.tables.post?.underlineThickness || 50) * k),
    boundingBox: { xMin: r(font.tables.head.xMin * k), yMin: r(font.tables.head.yMin * k), xMax: r(font.tables.head.xMax * k), yMax: r(font.tables.head.yMax * k) }, resolution: 1000 };
}
writeFileSync(new URL('../src/fonts.json', import.meta.url), JSON.stringify(out));
console.log('fonts.json :', Object.entries(out).map(([k, f]) => `${k} ${Object.keys(f.glyphs).length}`).join(', '));
