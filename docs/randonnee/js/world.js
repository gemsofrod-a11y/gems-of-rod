// Données d'une scène hors de France : relief et photos Mapterhorn, eau, bois et bâtiments OpenStreetMap.
import { readTile } from "./mvt.js";
const TILES = "https://tiles.mapterhorn.com/", OSM = "https://tiles.openfreemap.org/planet", USGS = "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/";
const EDGE = 20037508.342789244;

/** Tuiles qui couvrent une emprise en mètres Mercator [ouest, sud, est, nord]. */
export function cover([w, s, e, n], z) {
  const k = 2 ** z / (2 * EDGE), out = [];
  for (let y = Math.floor((EDGE - n) * k); y <= Math.floor((EDGE - s) * k); y++) for (let x = Math.floor((w + EDGE) * k); x <= Math.floor((e + EDGE) * k); x++) out.push([x, y]);
  return out;
}
async function bitmap(url, signal, options) {
  const r = await fetch(url, { signal });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Tuile ${r.status}`);
  return createImageBitmap(await r.blob(), options);
}
/** Assemble la plus fine série de tuiles complète parmi les zooms proposés. */
async function mosaic(url, zooms, box, size, signal, options) {
  const middle = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2], spot = [...middle, ...middle];
  for (const z of zooms) {
    const [cx, cy] = cover(spot, z)[0], first = await bitmap(url(z, cx, cy), signal, options);
    if (!first) continue;
    const list = cover(box, z), images = await Promise.all(list.map(([x, y]) => x === cx && y === cy ? first : bitmap(url(z, x, y), signal, options)));
    if (images.includes(null)) { images.forEach(i => i?.close()); continue; }
    const x0 = list[0][0], y0 = list[0][1], [x1, y1] = list.at(-1), c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    c.width = (x1 - x0 + 1) * size; c.height = (y1 - y0 + 1) * size;
    list.forEach(([x, y], i) => { g.drawImage(images[i], (x - x0) * size, (y - y0) * size); images[i].close(); });
    const k = 2 ** z * size / (2 * EDGE);
    return { canvas: c, g, z, left: (box[0] + EDGE) * k - x0 * size, top: (EDGE - box[3]) * k - y0 * size, span: (box[2] - box[0]) * k };
  }
  throw new Error("Aucune tuile ici");
}
async function heights(box, n, zooms, signal) {
  const m = await mosaic((z, x, y) => `${TILES}${z}/${x}/${y}.webp`, zooms, box, 512, signal, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const w = m.canvas.width, h = m.canvas.height, d = m.g.getImageData(0, 0, w, h).data, out = new Float32Array(n * n);
  const at = (i, j) => { const q = (Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4; return d[q] * 256 + d[q + 1] + d[q + 2] / 256 - 32768; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const u = m.left + (i + 0.5) / n * m.span - 0.5, v = m.top + (j + 0.5) / n * m.span - 0.5, a = Math.floor(u), b = Math.floor(v), s = u - a, t = v - b;
    out[j * n + i] = (at(a, b) * (1 - s) + at(a + 1, b) * s) * (1 - t) + (at(a, b + 1) * (1 - s) + at(a + 1, b + 1) * s) * t;
  }
  m.canvas.width = 0;
  return { data: out, z: m.z };
}
const crop = (m, n) => { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(m.canvas, m.left, m.top, m.span, m.span, 0, 0, n, n); m.canvas.width = 0; return c; };
/** Couleur de la roche au soleil (0 à 1) : les ombres bleutées de la photo ne comptent pas. */
export function rockColor(pixels, steep) {
  const sum = [0, 0, 0]; let n = 0;
  for (let i = 0; i < pixels.length; i += 4 * 37) { const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]], l = r * 0.3 + g * 0.6 + b * 0.1; if (l < 85 || b > r || g > r * 1.03 || !steep(i / 4)) continue; sum[0] += r; sum[1] += g; sum[2] += b; n++; }
  return n < 40 ? null : sum.map(v => v / n / 255);
}
/** Une image presque unie n'est pas une photo : c'est un bord de couverture. */
export function plain(pixels) { let lo = 255, hi = 0; for (let i = 0; i < pixels.length; i += 404) { lo = Math.min(lo, pixels[i]); hi = Math.max(hi, pixels[i]); } return hi - lo < 25; }
async function photo(center, box, n, zooms, signal) {
  const [lon, lat] = center;
  if (n > 1024 && lon > -125 && lon < -66 && lat > 24 && lat < 49.5) {
    // États-Unis : photos aériennes publiques de l'USGS, plus nettes que le satellite.
    try {
      const m = await mosaic((z, x, y) => `${USGS}${z}/${y}/${x}`, [16], box, 256, signal), c = crop(m, n);
      if (!plain(c.getContext("2d").getImageData(0, 0, n, n).data)) return { canvas: c, z: 15, source: "USGS" };
    } catch (e) { if (signal.aborted) throw e; }
  }
  const m = await mosaic((z, x, y) => `${TILES}imagery/${z}/${x}/${y}.webp`, zooms, box, 512, signal);
  return { canvas: crop(m, n), z: m.z };
}

async function osm(box, signal) {
  const r = await fetch(OSM, { signal }); if (!r.ok) throw new Error(`OSM ${r.status}`);
  const url = (await r.json()).tiles[0], Z = 14, out = { buildings: [], woods: [], surfaces: [], streams: [] };
  const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
  await Promise.all(cover(box, Z).map(async ([x, y]) => {
    const t = await fetch(url.replace("{z}", Z).replace("{x}", x).replace("{y}", y), { signal }); if (!t.ok) return;
    const layers = readTile(await t.arrayBuffer(), ["landcover", "water", "waterway", "building"]), n = 2 ** Z;
    const place = ([u, v]) => [(x + u) / n * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + v) / n))) * 180 / Math.PI];
    const add = (list, type, coordinates, properties) => list.push({ geometry: { type, coordinates }, properties });
    for (const f of layers.building || []) for (const ring of f.rings) {
      // Contours extérieurs seulement, et une seule fois quand le bâtiment touche deux tuiles.
      const u = ring.reduce((s, p) => s + p[0], 0) / ring.length, v = ring.reduce((s, p) => s + p[1], 0) / ring.length;
      if (f.type === 3 && area(ring) > 0 && u >= 0 && v >= 0 && u < 1 && v < 1 && !f.properties.render_min_height) add(out.buildings, "Polygon", [ring.map(place)], { hauteur: f.properties.render_height || 5 });
    }
    for (const f of layers.landcover || []) if (f.type === 3 && f.properties.class === "wood") add(out.woods, "Polygon", f.rings.map(q => q.map(place)), { nature: "" });
    for (const f of layers.water || []) if (f.type === 3 && !f.properties.intermittent && f.properties.brunnel !== "tunnel") add(out.surfaces, "Polygon", f.rings.map(q => q.map(place)), {});
    for (const f of layers.waterway || []) if (f.type === 2 && !f.properties.intermittent && f.properties.brunnel !== "tunnel") add(out.streams, "MultiLineString", f.rings.map(q => q.map(place)), { persistance: "Permanent", classe_de_largeur: f.properties.class === "river" ? "Entre 5 et 15 m" : "" });
  }));
  return out;
}

const noise = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/**
 * Arbres estimés : répartis dans les bois connus, sur les points les plus sombres de la photo.
 * `colorAt` rend [r, v, b] ; un sol clair au milieu d'un bois reste une clairière.
 */
export function scatterTrees(half, woodAt, colorAt, skip, max) {
  let brown = 0, seen = 0;
  for (let i = 0; i < 4000; i++) { const x = (noise(i, 1) - 0.5) * 2 * half, z = (noise(i, 2) - 0.5) * 2 * half; if (woodAt(x, z)) { const [r, g, b] = colorAt(x, z); if (r + g + b > 170) { brown += r - g; seen++; } } }
  // Bois sec, où le sol brun domine : arbres petits et espacés.
  const dry = seen > 0 && brown / seen > 6, step = dry ? 7.5 : 5.6, trees = [];
  for (let j = -half + 4; j < half - 4; j += step) for (let i = -half + 4; i < half - 4; i += step) {
    if (!woodAt(i, j)) continue;
    let best = null;
    for (let k = 0; k < 5; k++) { const x = i + (noise(i + k, j) - 0.5) * step, z = j + (noise(j, i + k) - 0.5) * step, c = colorAt(x, z), l = c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1; if (!best || l < best.l) best = { x, z, l }; }
    const { x, z, l } = best;
    if (l > (dry ? 125 : 105) || !woodAt(x, z) || skip(x, z) || noise(x, z) < 0.08) continue;
    const wide = 0.5 + 0.5 * Math.sin(x * 0.013 + Math.sin(z * 0.017) * 2);
    trees.push({ x, z, h: dry ? 2.9 + noise(z, x) * 4.5 : 8 + wide * 7 + noise(z, x) * 7, seed: noise(x * 3, z) });
  }
  return trees.length <= max ? trees : trees.sort((a, b) => a.seed - b.seed).slice(0, max);
}

export async function loadWorld({ center, f, half, far, n, photoSize, signal, step }) {
  const box = f.bbox(half).split(",").map(Number), wide = f.bbox(far / 2).split(",").map(Number);
  const [g, p, fg, fp, o] = await Promise.all([
    step(heights(box, n, [15, 14, 13, 12], signal)), step(photo(center, box, photoSize, [16, 15, 14, 13, 12], signal)),
    step(heights(wide, 256, [12, 11], signal).catch(() => null)), step(photo(center, wide, 1024, [13, 12, 11], signal).catch(() => null)),
    step(osm(box, signal).catch(e => { if (signal.aborted) throw e; return { buildings: [], woods: [], surfaces: [], streams: [] }; }))
  ]);
  return { g: g.data, image: p.canvas, farGround: fg?.data, farImage: fp?.canvas, ...o, coarse: p.z < 15, credit: `© Mapterhorn, ${p.source ? p.source + ", " : ""}OpenStreetMap · Arbres estimés`, rough: g.z < 13 };
}
