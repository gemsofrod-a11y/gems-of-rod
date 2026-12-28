// Calculs purs (sans navigateur) : distances, dénivelé, GPX, tuiles.
// Un point est toujours [lon, lat] ou [lon, lat, altitude].
const R = 6371008.8, rad = Math.PI / 180;

export function distance(a, b) {
  const dLat = (b[1] - a[1]) * rad, dLon = (b[0] - a[0]) * rad;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

export function bearing(a, b) {
  const y = Math.sin((b[0] - a[0]) * rad) * Math.cos(b[1] * rad);
  const x = Math.cos(a[1] * rad) * Math.sin(b[1] * rad) - Math.sin(a[1] * rad) * Math.cos(b[1] * rad) * Math.cos((b[0] - a[0]) * rad);
  return (Math.atan2(y, x) / rad + 360) % 360;
}

/** Point atteint en partant de `p` selon un cap, sur une courte distance. */
export const destination = (p, cap, meters) => [p[0] + Math.sin(cap * rad) * meters / (111320 * Math.cos(p[1] * rad)), p[1] + Math.cos(cap * rad) * meters / 111320];

export const lineLength = line => line.reduce((s, p, i) => i ? s + distance(line[i - 1], p) : 0, 0);
export const totalLength = lines => lines.reduce((s, l) => s + lineLength(l), 0);

/** Points régulièrement espacés le long d'une ligne, avec leur distance cumulée. */
export function resample(line, step) {
  if (line.length < 2) return line.map(p => ({ point: p.slice(0, 2), d: 0 }));
  const total = lineLength(line), n = Math.max(1, Math.round(total / step)), out = [];
  let i = 1, acc = 0, seg = distance(line[0], line[1]);
  for (let k = 0; k <= n; k++) {
    const target = total * k / n;
    while (i < line.length - 1 && acc + seg < target) { acc += seg; i++; seg = distance(line[i - 1], line[i]); }
    const t = seg ? Math.min(1, (target - acc) / seg) : 0, a = line[i - 1], b = line[i];
    out.push({ point: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d: target });
  }
  return out;
}

/** Montée et descente cumulées ; les variations sous `threshold` mètres sont du bruit. */
export function climb(elevations, threshold = 5) {
  const e = elevations.filter(Number.isFinite);
  let up = 0, down = 0, ref = e[0];
  for (const v of e) {
    if (v - ref >= threshold) { up += v - ref; ref = v; }
    else if (ref - v >= threshold) { down += ref - v; ref = v; }
  }
  return { up, down };
}

export function smooth(values, radius = 2) {
  return values.map((_, i) => {
    const w = values.slice(Math.max(0, i - radius), i + radius + 1).filter(Number.isFinite);
    return w.length ? w.reduce((a, b) => a + b, 0) / w.length : NaN;
  });
}

/** Durée de marche en heures (DIN 33466), pauses non comprises. */
export function walkingHours(meters, up, down) {
  const flat = meters / 4000, vertical = up / 300 + down / 500;
  return Math.max(flat, vertical) + Math.min(flat, vertical) / 2;
}

/** Met bout à bout les tronçons d'un itinéraire, même en désordre ; coupe quand il y a un vrai trou. */
export function chain(ways, gap = 30) {
  const rest = ways.filter(w => w.length > 1), lines = [];
  // Prolonge la ligne par son dernier point avec le tronçon le plus proche.
  const extend = line => {
    for (;;) {
      const end = line[line.length - 1];
      let best = null;
      rest.forEach((w, i) => {
        const d0 = distance(end, w[0]), d1 = distance(end, w[w.length - 1]), d = Math.min(d0, d1);
        if (d <= gap && (!best || d < best.d)) best = { i, d, flip: d1 < d0 };
      });
      if (!best) return;
      const [way] = rest.splice(best.i, 1), next = best.flip ? way.slice().reverse() : way;
      line.push(...(best.d < 0.5 ? next.slice(1) : next));
    }
  };
  while (rest.length) {
    const line = rest.shift().slice();
    extend(line); line.reverse(); extend(line); line.reverse();
    lines.push(line);
  }
  return lines;
}

const unxml = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim();

export function parseGpx(xml) {
  const points = (block, tag) => [...block.matchAll(new RegExp(`<(?:\\w+:)?${tag}\\b([^>]*?)(?:/>|>([\\s\\S]*?)</(?:\\w+:)?${tag}>)`, "g"))].map(m => {
    const attr = n => parseFloat((m[1].match(new RegExp(`\\b${n}\\s*=\\s*["']([^"']+)["']`)) || [])[1]);
    const ele = parseFloat(((m[2] || "").match(/<(?:\w+:)?ele>([^<]+)</) || [])[1]);
    const p = [attr("lon"), attr("lat")];
    if (Number.isFinite(ele)) p.push(ele);
    return p;
  }).filter(p => Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90);
  let lines = [...xml.matchAll(/<(?:\w+:)?trkseg\b[^>]*>([\s\S]*?)<\/(?:\w+:)?trkseg>/g)].map(m => points(m[1], "trkpt"));
  if (!lines.some(l => l.length > 1)) lines = [points(xml, "rtept")];
  lines = lines.filter(l => l.length > 1);
  if (!lines.length) throw new Error("Ce fichier GPX ne contient aucun tracé.");
  const body = xml.replace(/<(?:\w+:)?wpt\b[\s\S]*?<\/(?:\w+:)?wpt>/g, "").replace(/<(?:\w+:)?author>[\s\S]*?<\/(?:\w+:)?author>/g, "");
  const name = body.match(/<(?:\w+:)?name>([\s\S]*?)<\/(?:\w+:)?name>/);
  return { name: name ? unxml(name[1]) : "", lines };
}

export function tileAt([lon, lat], z) {
  const n = 2 ** z, s = Math.sin(lat * rad);
  return { z, x: (lon + 180) / 360 * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n };
}

/** Tuiles qui couvrent un parcours et ses abords. */
export function tilesAlong(lines, zooms) {
  const seen = new Map();
  for (const z of zooms) {
    const size = 40075016 * Math.cos(lines[0][0][1] * rad) / 2 ** z;
    for (const line of lines) for (const { point } of resample(line, size / 3)) {
      const t = tileAt(point, z);
      for (const dx of [-0.5, 0, 0.5]) for (const dy of [-0.5, 0, 0.5]) {
        const x = Math.floor(t.x + dx), y = Math.floor(t.y + dy);
        seen.set(`${z}/${x}/${y}`, { z, x, y });
      }
    }
  }
  return [...seen.values()];
}

export function bboxAround([lon, lat], meters) {
  const dLat = meters / 111320, dLon = dLat / Math.cos(lat * rad);
  return [lat - dLat, lon - dLon, lat + dLat, lon + dLon];
}

export const formatDistance = m => m < 950 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toLocaleString("fr-FR", { maximumFractionDigits: m < 1e5 ? 1 : 0 })} km`;
export function formatHours(h) {
  const min = Math.round(h * 12) * 5;
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? " " + String(min % 60).padStart(2, "0") : ""}`;
}
/** Texte réduit à ses lettres et chiffres, pour comparer deux noms. */
export const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
/** Délai maximal d'une requête, y compris sur un téléphone dont le moteur web ne connaît pas AbortSignal.timeout. */
export const within = ms => { if (AbortSignal.timeout) return AbortSignal.timeout(ms); const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
