import { loadWorld, rockColor, scatterTrees } from "./world.js";
// Données d'une scène 3D : terrain, hauteur de la végétation, eau et bâtiments mesurés par l'IGN.
export const SIZE = 1200, HALF = SIZE / 2, FAR = 9000;
const rad = Math.PI / 180, R = 6378137;
const mercY = lat => R * Math.log(Math.tan(Math.PI / 4 + lat * rad / 2));

/** Repère local en mètres : x vers l'est, z vers le sud, origine au centre de la scène. */
export function frame([lon, lat]) {
  const k = Math.cos(lat * rad), x0 = lon * rad * R, y0 = mercY(lat);
  return {
    toLocal: p => [(p[0] * rad * R - x0) * k, -(mercY(p[1]) - y0) * k],
    toLonLat: (x, z) => [(x / k + x0) / R / rad, (2 * Math.atan(Math.exp((y0 - z / k) / R)) - Math.PI / 2) / rad],
    bbox: half => [x0 - half / k, y0 - half / k, x0 + half / k, y0 + half / k].map(v => v.toFixed(1)).join()
  };
}

/** Lecture lissée d'une grille carrée couvrant [-half, half]. */
export function sampler(data, n, half) {
  return (x, z) => {
    const u = Math.min(n - 1, Math.max(0, (x + half) / (2 * half) * n - 0.5)), v = Math.min(n - 1, Math.max(0, (z + half) / (2 * half) * n - 0.5));
    const i = Math.min(n - 2, Math.floor(u)), j = Math.min(n - 2, Math.floor(v)), a = u - i, b = v - j, q = j * n + i;
    return (data[q] * (1 - a) + data[q + 1] * a) * (1 - b) + (data[q + n] * (1 - a) + data[q + n + 1] * a) * b;
  };
}

/** Remplace les valeurs absentes par la dernière valeur connue ; null si presque tout manque. */
export function clean(data, lo, hi) {
  let bad = 0, last = NaN;
  for (const v of data) if (v >= lo && v <= hi) { last = v; break; }
  for (let i = 0; i < data.length; i++) if (data[i] >= lo && data[i] <= hi) last = data[i]; else { bad++; data[i] = last; }
  return bad > data.length * 0.5 ? null : data;
}

/** Là où l'IGN n'a que des mesures espacées, la grille arrive en marches d'escalier : on les lisse. */
export function unstep(data, n) {
  let same = 0, seen = 0;
  for (let j = 0; j < n; j += 3) for (let i = 0; i + 1 < n; i += 3) { const q = j * n + i; seen++; if (data[q] === data[q + 1]) same++; }
  if (same < seen * 0.3) return data;
  let a = data, b = new Float32Array(data.length);
  for (let pass = 0; pass < 4; pass++) {
    const step = pass % 2 ? n : 1;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const at = pass % 2 ? j : i, q = j * n + i; let s = 0, k = 0;
      for (let t = -3; t <= 3; t++) if (at + t >= 0 && at + t < n) { s += a[q + t * step]; k++; }
      b[q] = s / k;
    }
    [a, b] = [b, pass ? a : new Float32Array(data.length)];
  }
  return a;
}

const noise = i => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
/** Un arbre par sommet du couvert végétal. `skip(x, z)` écarte bâtiments, eau et parois. */
export function findTrees(height, n, half, skip, max) {
  const cell = 2 * half / n, h = new Float32Array(n * n), found = [];
  for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
    let s = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) s += height[(j + b) * n + i + a];
    h[j * n + i] = s / 9;
  }
  for (let j = 5; j < n - 5; j++) for (let i = 5; i < n - 5; i++) {
    const q = j * n + i, v = h[q];
    if (v < 1.6 || v > 48) continue;
    const r = Math.max(1, Math.min(5, Math.round((0.9 + v * 0.085) / cell)));
    let top = true;
    for (let b = -r; b <= r && top; b++) for (let a = -r; a <= r; a++) {
      const w = h[q + b * n + a];
      if (w > v || (w === v && b * n + a < 0)) { top = false; break; }
    }
    if (!top) continue;
    const x = (i + 0.5) * cell - half, z = (j + 0.5) * cell - half;
    if (!skip(x, z)) found.push({ x, z, h: Math.max(v, height[q]), seed: noise(q) });
  }
  if (found.length <= max) return found;
  // Trop d'arbres pour le téléphone : on éclaircit partout de la même façon, en gardant plutôt les grands.
  return found.sort((a, b) => (b.seed + b.h / 40) - (a.seed + a.h / 40)).slice(0, max);
}

/** Rectangle orienté le plus petit autour d'un contour : sert à poser un toit à deux pans. */
export function orientedRect(points) {
  let best = null;
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 0.5) continue;
    const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const p of points) { const s = p[0] * u[0] + p[1] * u[1], t = -p[0] * u[1] + p[1] * u[0]; u0 = Math.min(u0, s); u1 = Math.max(u1, s); v0 = Math.min(v0, t); v1 = Math.max(v1, t); }
    const area = (u1 - u0) * (v1 - v0);
    if (!best || area < best.area) best = { area, u, u0, u1, v0, v1 };
  }
  if (!best) return null;
  if (best.u1 - best.u0 < best.v1 - best.v0) { const { u, u0, u1, v0, v1 } = best; Object.assign(best, { u: [-u[1], u[0]], u0: v0, u1: v1, v0: -u1, v1: -u0 }); }
  best.at = (s, t) => [s * best.u[0] - t * best.u[1], s * best.u[1] + t * best.u[0]];
  return best;
}
export const polygonArea = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;

/* ---------- Téléchargement ---------- */
const limited = (signal, ms) => AbortSignal.any ? AbortSignal.any([signal, AbortSignal.timeout(ms)]) : signal;
const WMS = "https://data.geopf.fr/wms-r/wms";
const wms = (layer, format, box, n) => `${WMS}?` + new URLSearchParams({ SERVICE: "WMS", VERSION: "1.3.0", REQUEST: "GetMap", LAYERS: layer, STYLES: "", CRS: "EPSG:3857", BBOX: box, WIDTH: n, HEIGHT: n, FORMAT: format });
async function grid(layer, box, n, lo, hi, signal) {
  const r = await fetch(wms(layer, "image/x-bil;bits=32", box, n), { signal });
  const b = r.ok && await r.arrayBuffer();
  if (!b || b.byteLength !== n * n * 4) throw new Error(`Relief ${r.status}`);
  return clean(new Float32Array(b), lo, hi);
}
async function picture(box, n, signal) {
  const r = await fetch(wms("HR.ORTHOIMAGERY.ORTHOPHOTOS", "image/jpeg", box, n), { signal });
  if (!r.ok || !/image/.test(r.headers.get("content-type"))) throw new Error(`Photo ${r.status}`);
  const image = await createImageBitmap(await r.blob()), c = document.createElement("canvas");
  c.width = c.height = n; c.getContext("2d", { willReadFrequently: true }).drawImage(image, 0, 0, n, n); image.close();
  return c;
}
async function features(layer, f, props, signal) {
  const a = f.toLonLat(-HALF, HALF), b = f.toLonLat(HALF, -HALF);
  const r = await fetch("https://data.geopf.fr/wfs/ows?" + new URLSearchParams({
    SERVICE: "WFS", VERSION: "2.0.0", REQUEST: "GetFeature", OUTPUTFORMAT: "application/json", SRSNAME: "EPSG:4326", COUNT: 4000, TYPENAMES: `BDTOPO_V3:${layer}`, PROPERTYNAME: props + ",geometrie",
    CQL_FILTER: `BBOX(geometrie,${[a[1], a[0], b[1], b[0]].map(v => v.toFixed(5))})`
  }), { signal });
  if (!r.ok) throw new Error(`${layer} ${r.status}`);
  return (await r.json()).features.filter(x => x.geometry);
}
const polygons = (x, f) => (x.geometry.type === "Polygon" ? [x.geometry.coordinates] : x.geometry.type === "MultiPolygon" ? x.geometry.coordinates : []).map(rings => rings.map(ring => ring.map(f.toLocal)));
const lines = (x, f) => (x.geometry.type === "LineString" ? [x.geometry.coordinates] : x.geometry.type === "MultiLineString" ? x.geometry.coordinates : []).map(l => l.map(f.toLocal));

/** Emprises larges où l'IGN peut avoir des données ; le relief reçu tranche près des frontières. */
export const IGN_AREAS = [[-5.3, 41.2, 9.7, 51.2], [-63.2, 14.3, -60.7, 18.2], [-54.7, 2, -51.5, 5.9], [55.1, -21.5, 55.9, -20.8], [44.9, -13.1, 45.4, -12.6]];
export const maybeFrance = ([lon, lat]) => IGN_AREAS.some(([w, s, e, n]) => lon > w && lon < e && lat > s && lat < n);

async function loadFrance(f, box, H, photo, signal, step) {
  const optional = p => step(p.catch(e => { if (signal.aborted) throw e; return []; }));
  const ground = step(grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", box, H, -100, 4900, signal));
  // Hauteur du couvert : scan laser, sinon différence entre surface et sol.
  const canopy = step((async () => {
    const laser = grid("IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93", box, H, -60, 200, limited(signal, 20000)).catch(() => null);
    const early = await Promise.race([laser, new Promise(ok => setTimeout(ok, 6000, undefined))]);
    if (early) return early;
    const surface = grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", box, H, -100, 4900, limited(signal, 25000))
      .then(async s => { const g = await ground; return s && g ? s.map((v, i) => v - g[i]) : null; }).catch(() => null);
    return await Promise.race([laser, surface].map(p => p.then(v => v || new Promise(() => {}))).concat(Promise.all([laser, surface]).then(([a, b]) => a || b)));
  })());
  // Sans relief IGN, on est hors de France : inutile d'attendre le reste.
  if (!await ground) return null;
  const [g, tall, image, farGround, farImage, buildings, woods, surfaces, streams] = await Promise.all([
    ground, canopy, step(picture(box, photo, signal)),
    step(grid("ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES", f.bbox(FAR / 2), 256, -100, 4900, signal).catch(() => null)), step(picture(f.bbox(FAR / 2), 1024, signal).catch(() => null)),
    optional(features("batiment", f, "nature,hauteur,altitude_minimale_sol,altitude_maximale_toit", signal)), optional(features("zone_de_vegetation", f, "nature", signal)),
    optional(features("surface_hydrographique", f, "nature,persistance,position_par_rapport_au_sol", signal)), optional(features("troncon_hydrographique", f, "nature,fictif,persistance,position_par_rapport_au_sol,classe_de_largeur", signal))
  ]);
  return { g, tall, image, farGround, farImage, buildings, woods, surfaces, streams };
}
export async function loadScene(center, { cells, photo, trees: maxTrees }, signal, progress) {
  const f = frame(center), box = f.bbox(HALF), H = 1024;
  let done = 0, total = 9; const step = p => p.then(v => { progress(Math.min(1, ++done / total)); return v; });
  let data = maybeFrance(center) ? await loadFrance(f, box, H, photo, signal, step) : null;
  if (!data?.g) { done = 0; total = 5; data = await loadWorld({ center, f, half: HALF, far: FAR, n: H, photoSize: photo, signal, step }); }
  const { g, tall, image, farGround, farImage, buildings, woods, surfaces, streams, coarse = false, credit = "© IGN" } = data;
  if (signal.aborted) throw new DOMException("", "AbortError");

  const heightAt = sampler(unstep(g, H), H, HALF);
  const slopeAt = (x, z) => Math.hypot(heightAt(x + 2, z) - heightAt(x - 2, z), heightAt(x, z + 2) - heightAt(x, z - 2)) / 4;
  const homes = buildings.flatMap(b => polygons(b, f).map(rings => ({ ring: rings[0], ...b.properties }))).filter(b => b.ring.some(p => Math.abs(p[0]) < HALF && Math.abs(p[1]) < HALF));

  // Masques dessinés comme des images : bâtiments, essences, eau.
  const mask = (n, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = n;
    const x = c.getContext("2d", { willReadFrequently: true }); x.setTransform(n / SIZE, 0, 0, n / SIZE, n / 2, n / 2); x.lineJoin = x.lineCap = "round"; draw(x);
    const d = x.getImageData(0, 0, n, n).data;
    return { canvas: c, at: (px, pz) => { const i = Math.floor((px + HALF) / SIZE * n), j = Math.floor((pz + HALF) / SIZE * n); return i < 0 || j < 0 || i >= n || j >= n ? [0, 0, 0, 0] : d.subarray((j * n + i) * 4, (j * n + i) * 4 + 4); } };
  };
  const fill = (x, rings) => { x.beginPath(); for (const r of rings) { r.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); } x.fill("evenodd"); };
  const built = mask(1024, x => { x.fillStyle = x.strokeStyle = "#f00"; x.lineWidth = 4; for (const b of homes) { fill(x, [b.ring]); x.stroke(); } });
  const kinds = mask(1024, x => { for (const w of woods) { const n = w.properties.nature || ""; x.fillStyle = /conif/i.test(n) ? "#f00" : /mixte/i.test(n) ? "#0f0" : /feuillus|Peupl|Verger|Haie/i.test(n) ? "#00f" : "#ff0"; for (const p of polygons(w, f)) fill(x, p); } });
  const aboveGround = x => !(parseInt(x.properties.position_par_rapport_au_sol, 10) < 0) && x.properties.persistance !== "Sec";
  const water = mask(2048, x => {
    x.fillStyle = x.strokeStyle = "#fff";
    for (const s of surfaces.filter(aboveGround)) for (const p of polygons(s, f)) fill(x, p);
    for (const s of streams.filter(aboveGround)) {
      if (s.properties.fictif || /forc|buse/i.test(s.properties.nature || "")) continue;
      const w = parseFloat((s.properties.classe_de_largeur || "").match(/et (\d+)/)?.[1]);
      x.lineWidth = w > 5 ? Math.min(w * 0.6, 12) : s.properties.persistance === "Permanent" ? 3 : 1.5;
      for (const l of lines(s, f)) { x.beginPath(); l.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); }
    }
  });
  const skip = (x, z) => built.at(x, z)[3] > 0 || water.at(x, z)[3] > 0 || slopeAt(x, z) > 1.8;
  const world = credit !== "© IGN", size = image.width, pixels = world && image.getContext("2d").getImageData(0, 0, size, size).data;
  const colorAt = (x, z) => { const q = (Math.min(size - 1, Math.max(0, Math.floor((z + HALF) / SIZE * size))) * size + Math.min(size - 1, Math.max(0, Math.floor((x + HALF) / SIZE * size)))) * 4; return [pixels[q], pixels[q + 1], pixels[q + 2]]; };
  const trees = world ? scatterTrees(HALF, (x, z) => kinds.at(x, z)[3] > 128, colorAt, (x, z) => skip(x, z) || slopeAt(x, z) > 0.95, maxTrees) : tall ? findTrees(tall, H, HALF, skip, maxTrees) : [];
  const rock = world && rockColor(pixels, q => slopeAt((q % size + 0.5) / size * SIZE - HALF, (Math.floor(q / size) + 0.5) / size * SIZE - HALF) > 0.7);
  let crowns = tall, cn = H;
  if (world) { cn = 300; crowns = new Float32Array(cn * cn); for (const t of trees) { const q = Math.floor((t.z + HALF) / SIZE * cn) * cn + Math.floor((t.x + HALF) / SIZE * cn); crowns[q] = Math.max(crowns[q], t.h); } }
  const alt = heightAt(0, 0);
  for (const t of trees) {
    const [r, green, b, a] = kinds.at(t.x, t.z);
    // Essence : zone IGN ; à défaut, l'altitude donne la plus probable.
    const share = Math.abs(center[1]) < 24 && alt < 2500 ? 0.02 : a < 128 || (r && green) ? (alt > 1300 ? 0.85 : alt > 800 ? 0.45 : 0.12) : r ? 0.96 : b ? 0.03 : 0.5;
    t.conifer = t.h > 3 && noise(t.x * 7.3 + t.z) < share;
  }
  return { frame: f, center, cells, heightAt, slopeAt, coarse, credit: world && coarse && trees.length < 300 ? credit.replace("Arbres estimés", "Paysage peu détaillé ici") : credit, world, rock, tallAt: crowns ? sampler(crowns, cn, HALF) : () => 0, image, farAt: farGround && sampler(farGround, 256, FAR / 2), farImage, homes, water, trees, blocked: (x, z) => built.at(x, z)[3] > 0 || water.at(x, z)[3] > 0 };
}
