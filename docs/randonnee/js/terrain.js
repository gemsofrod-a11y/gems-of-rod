// Altitudes lues dans les mêmes tuiles de relief que la carte.
import { climb, destination, resample, smooth, tileAt, lineLength, walkingHours } from "./geo.js";
export const DEM = "https://tiles.mapterhorn.com/{z}/{x}/{y}.webp";
const Z = 12, SIZE = 512, tiles = new Map();

function load(x, y) {
  const key = `${x}/${y}`;
  if (!tiles.has(key)) {
    const job = (async () => {
      const r = await fetch(DEM.replace("{z}", Z).replace("{x}", x).replace("{y}", y));
      if (!r.ok) throw new Error(`Relief ${r.status}`);
      const image = await createImageBitmap(await r.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
      const c = document.createElement("canvas"); c.width = c.height = SIZE;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(image, 0, 0);
      return g.getImageData(0, 0, SIZE, SIZE).data;
    })();
    job.catch(() => tiles.delete(key));
    tiles.set(key, job);
    if (tiles.size > 40) tiles.delete(tiles.keys().next().value);
  }
  return tiles.get(key);
}
async function elevation(point) {
  const t = tileAt(point, Z), x = Math.floor(t.x), y = Math.floor(t.y), d = await load(x, y);
  const i = (Math.floor((t.y - y) * SIZE) * SIZE + Math.floor((t.x - x) * SIZE)) * 4;
  return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768;
}

/** Cap qui place la caméra du côté le plus bas du terrain, pour que rien ne cache le lieu. */
export async function clearView(point, reach, current) {
  const ground = await elevation(point);
  const sides = await Promise.all(Array.from({ length: 12 }, async (_, i) => {
    const cap = i * 30, e = await Promise.all([0.2, 0.4, 0.7, 1, 1.3].map(k => elevation(destination(point, cap + 180, reach * k))));
    // Pente à franchir du regard ; à égalité, on tourne le moins possible.
    const slope = Math.max(...e.map((v, j) => (v - ground) / (reach * [0.2, 0.4, 0.7, 1, 1.3][j])));
    return { cap, cost: Math.max(-0.1, slope) + Math.abs(((cap - current + 540) % 360) - 180) / 180 * 0.12 };
  }));
  return sides.reduce((a, b) => b.cost < a.cost ? b : a).cap;
}

/** Profil, dénivelé et durée d'un parcours (une ou plusieurs lignes). */
export async function profileOf(lines) {
  const total = lines.reduce((s, l) => s + lineLength(l), 0), step = Math.max(25, total / 3000);
  const points = [], sum = { up: 0, down: 0 };
  let offset = 0;
  for (const [index, line] of lines.entries()) {
    const samples = resample(line, step);
    const e = smooth(await Promise.all(samples.map(s => elevation(s.point))));
    const c = climb(e); sum.up += c.up; sum.down += c.down;
    samples.forEach((s, i) => points.push({ point: s.point, d: offset + s.d, e: e[i], line: index }));
    offset += lineLength(line);
  }
  const e = points.map(p => p.e);
  return { points, total, ...sum, min: e.reduce((a, b) => Math.min(a, b)), max: e.reduce((a, b) => Math.max(a, b)), hours: walkingHours(total, sum.up, sum.down) };
}
