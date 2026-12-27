// Lecteur de tuiles vectorielles (Mapbox Vector Tile 2) : juste ce qu'il faut pour l'eau, les bois et les bâtiments.
const text = new TextDecoder();
function* fields(b, i, end) {
  const varint = () => { let v = 0, m = 1, c; do { c = b[i++]; v += (c & 127) * m; m *= 128; } while (c & 128); return v; };
  while (i < end) {
    const key = varint(), type = key & 7;
    if (type === 0) yield [key >> 3, varint()];
    else if (type === 2) { const n = varint(); yield [key >> 3, i, i += n]; }
    else if (type === 5) { yield [key >> 3, i, i += 4]; } else if (type === 1) { yield [key >> 3, i, i += 8]; }
    else throw new Error("Tuile illisible");
  }
}
const numbers = (b, i, end) => { const out = []; while (i < end) { let v = 0, m = 1, c; do { c = b[i++]; v += (c & 127) * m; m *= 128; } while (c & 128); out.push(v); } return out; };
const zig = v => v % 2 ? -(v + 1) / 2 : v / 2;
/** Renvoie { couche: [{ type, properties, rings }] }, coordonnées de 0 à 1 dans la tuile. type : 1 point, 2 ligne, 3 surface. */
export function readTile(buffer, wanted) {
  const b = new Uint8Array(buffer), view = new DataView(buffer), out = {};
  for (const [f, s, e] of fields(b, 0, b.length)) {
    if (f !== 3) continue;
    let name, extent = 4096; const keys = [], values = [], raw = [];
    for (const [g, x, y] of fields(b, s, e)) {
      if (g === 1) name = text.decode(b.subarray(x, y)); else if (g === 5) extent = x; else if (g === 2) raw.push([x, y]); else if (g === 3) keys.push(text.decode(b.subarray(x, y)));
      else if (g === 4) for (const [k, p, q] of fields(b, x, y)) values.push(k === 1 ? text.decode(b.subarray(p, q)) : k === 2 ? view.getFloat32(p, true) : k === 3 ? view.getFloat64(p, true) : k === 6 ? zig(p) : k === 7 ? !!p : p);
    }
    if (!wanted.includes(name)) continue;
    out[name] = raw.map(([x, y]) => {
      let type = 0, tags = [], geometry = [];
      for (const [k, p, q] of fields(b, x, y)) if (k === 2) tags = numbers(b, p, q); else if (k === 3) type = p; else if (k === 4) geometry = numbers(b, p, q);
      const properties = {}; for (let i = 0; i < tags.length; i += 2) properties[keys[tags[i]]] = values[tags[i + 1]];
      const rings = []; let px = 0, py = 0, ring;
      for (let i = 0; i < geometry.length;) {
        const c = geometry[i++], op = c & 7, n = c >> 3;
        if (op === 7) { ring.push(ring[0]); continue; }
        for (let j = 0; j < n; j++) { px += zig(geometry[i++]); py += zig(geometry[i++]); if (op === 1) rings.push(ring = []); ring.push([px / extent, py / extent]); }
      }
      return { type, properties, rings };
    });
  }
  return out;
}
