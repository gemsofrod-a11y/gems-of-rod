// Hors de France : lieux et recherche par Wikidata, sentiers balisés par Waymarked Trails (OpenStreetMap), zones de pierres du fichier data/pierres.json.
import { chain, distance, plain, totalLength, within } from "./geo.js";

const get = async url => {
  const r = await fetch(url, { signal: within(30000), headers: { Accept: "application/json" } });
  if (!r.ok) throw new Error(`${new URL(url, location.href).host} : ${r.status}`);
  return r.json();
};
const sparql = async query => (await get("https://query.wikidata.org/sparql?" + new URLSearchParams({ format: "json", query: query.replace(/\s+/g, " ") }))).results.bindings
  .map(b => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value])));
export const pointOf = wkt => wkt.match(/-?\d[\d.]*(?:E-?\d+)?/gi).slice(0, 2).map(Number);
const lastPart = url => url.split("/").at(-1);
const articleOf = r => { const url = r.fr || r.en; return url ? { lang: r.fr ? "fr" : "en", title: decodeURIComponent(url.split("/wiki/")[1]).replaceAll("_", " ") } : null; };
const LANGS = "fr,en,mul,de,it,es,pt,nl,pl,cs,sv,no";

// Du plus précis au plus général : un lieu qui a plusieurs types prend le premier de la liste.
export const TYPES = {
  Q34038: ["eau", "Cascade"], Q83471: ["eau", "Geyser"], Q177380: ["eau", "Source chaude"],
  Q35509: ["grotte", "Grotte"], Q188734: ["grotte", "Doline"],
  Q954501: ["geologie", "Arche naturelle"], Q854550: ["geologie", "Cheminée de fée"], Q55818: ["geologie", "Cratère d'impact"], Q8072: ["geologie", "Volcan"],
  Q9096832: ["geologie", "Site à fossiles"], Q631305: ["geologie", "Formation rocheuse"], Q150784: ["geologie", "Canyon"],
  Q820477: ["mine", "Mine"], Q74047: ["ruine", "Ville fantôme"], Q42195: ["vestige", "Gravures rupestres"], Q164240: ["vestige", "Mégalithe"],
  Q811534: ["arbre", "Arbre remarquable"], Q6017969: ["vue", "Point de vue"], Q839954: ["vestige", "Site archéologique"], Q109607: ["ruine", "Ruines"]
};
export function toWorldPlaces(rows) {
  const out = [];
  for (const r of rows) {
    const kinds = r.ks.split(" ").map(lastPart), type = Object.keys(TYPES).find(t => kinds.includes(t)), name = (r.iLabel || "").replace(/,? ND_\S*$|,? ND_[^,]+(?=,)/, "");
    if (!type || !name || /^Q\d+$|^unklare |^Lesestein/.test(name)) continue;
    const [category, kind] = TYPES[type], point = pointOf(r.p);
    if (out.some(o => o.category === category && plain(o.name) === plain(name) && distance(o.point, point) < 2000)) continue;
    out.push({ id: lastPart(r.i), category, kind, name: name[0].toUpperCase() + name.slice(1), point, link: "", source: "Wikidata", wiki: articleOf(r) });
  }
  return out;
}
const around = ([lon, lat], km) => sparql(`SELECT ?i ?iLabel (SAMPLE(?c) AS ?p) (GROUP_CONCAT(DISTINCT ?k) AS ?ks) (SAMPLE(?a) AS ?fr) (SAMPLE(?b) AS ?en) WHERE {
  hint:Query hint:optimizer "None".
  SERVICE wikibase:around { ?i wdt:P625 ?c. bd:serviceParam wikibase:center "Point(${lon.toFixed(2)} ${lat.toFixed(2)})"^^geo:wktLiteral; wikibase:radius "${km}". }
  ?i wdt:P31 ?t. ?t wdt:P279* ?k. FILTER(?k IN (${Object.keys(TYPES).map(t => "wd:" + t).join()}))
  OPTIONAL { ?a schema:about ?i; schema:isPartOf <https://fr.wikipedia.org/> } OPTIONAL { ?b schema:about ?i; schema:isPartOf <https://en.wikipedia.org/> }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "${LANGS}". } } GROUP BY ?i ?iLabel LIMIT 400`);
/** Une ville dense répond lentement : on n'élargit à 20 km que là où les 8 premiers kilomètres sont peu fournis. */
export async function worldPlaces(center, wide = true) {
  const near = toWorldPlaces(await around(center, 8));
  if (!wide || near.length >= 25) return { places: near, radius: 8000 };
  try { return { places: toWorldPlaces(await around(center, 20)), radius: 20000 }; } catch { return { places: near, radius: 8000 }; }
}

const R = 6378137, RAD = Math.PI / 180;
export const toMercator = ([lon, lat]) => [R * lon * RAD, R * Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2))];
export const fromMercator = ([x, y]) => [x / R / RAD, (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) / RAD];
const TRAILS = "https://hiking.waymarkedtrails.org/api/v1";
const NETWORK = { INT: "Itinéraire international", NAT: "Itinéraire national", REG: "Itinéraire régional", LOC: "Sentier local" };
export const FERRATA = /ferrata|klettersteig|attrezzat/i;
export const toWorldHikes = results => results.filter(r => r.name || r.ref).map(r => ({
  id: `osm-${r.id}`, name: r.name || `Sentier ${r.ref}`, named: !!r.name, lines: null, meters: null, source: "osm",
  theme: FERRATA.test(r.name || "") ? "Via ferrata ou passage équipé" : NETWORK[r.group] || "Sentier balisé"
})).sort((a, b) => b.named - a.named);
export async function worldHikes(center, radius) {
  const [x, y] = toMercator(center.map(v => Math.round(v * 100) / 100)), d = radius / Math.cos(center[1] * RAD);
  const bbox = [x - d, y - d, x + d, y + d].map(Math.round).join();
  const hikes = toWorldHikes((await get(`${TRAILS}/list/by_area?bbox=${bbox}&limit=100`)).results || []);
  if (!hikes.length) return hikes;
  // Aperçu sur la carte : les tronçons proches seulement. Le tracé entier est chargé à l'ouverture.
  try {
    const { features } = await get(`${TRAILS}/list/segments?bbox=${bbox}&relations=${hikes.map(h => h.id.slice(4)).join()}`);
    const byId = new Map(features.map(f => [`osm-${f.id}`, f.geometry]));
    for (const h of hikes) { const g = byId.get(h.id); if (g) h.preview = (g.type === "LineString" ? [g.coordinates] : g.coordinates).map(l => l.map(fromMercator)); }
  } catch { /* sans aperçu, la liste reste utile */ }
  return hikes;
}
/** Assemble les tronçons d'un itinéraire ; quand l'aller et le retour diffèrent, on garde l'aller. */
export function routeLines(route) {
  const out = [];
  (function visit(n) {
    if (Array.isArray(n)) return n.forEach(visit);
    if (!n) return;
    if (n.geometry?.coordinates) { const g = n.geometry; (g.type === "LineString" ? [g.coordinates] : g.coordinates).forEach(l => out.push(l.map(fromMercator))); return; }
    visit(n.main); visit(n.ways); visit(n.forward);
  })(route);
  return chain(out.filter(l => l.length > 1));
}
export async function worldHikeLines(id) {
  const lines = routeLines((await get(`${TRAILS}/details/relation/${id.replace(/\D/g, "")}`)).route);
  if (!totalLength(lines)) throw new Error("Tracé introuvable.");
  return lines;
}

export function toWorldResults(rows) {
  const out = [];
  for (const r of rows.sort((a, b) => a.n - b.n)) {
    const point = pointOf(r.c), name = r.iLabel || "";
    if (!name || /^Q\d+$/.test(name) || out.some(o => plain(o.name) === plain(name) && distance(o.point, point) < 5000)) continue;
    const about = r.iDescription || "";
    out.push({ name, point, known: +r.links || 0, detail: about ? about[0].toUpperCase() + about.slice(1) : r.countryLabel || "" });
  }
  return out;
}
export const worldSearch = async text => toWorldResults(await sparql(`SELECT ?i ?iLabel ?iDescription (SAMPLE(?p) AS ?c) (MIN(?o) AS ?n) (SAMPLE(?s) AS ?links) WHERE {
  SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org"; wikibase:api "EntitySearch"; mwapi:search ${JSON.stringify(text.replace(/[\u0000-\u001f\\"]/g, " "))}; mwapi:language "fr"; mwapi:limit "20". ?i wikibase:apiOutputItem mwapi:item. ?o wikibase:apiOrdinal true. }
  ?i wdt:P625 ?p; wikibase:sitelinks ?s. SERVICE wikibase:label { bd:serviceParam wikibase:language "${LANGS}". } } GROUP BY ?i ?iLabel ?iDescription`));

export async function loadGems() {
  const load = f => get(new URL(`../data/${f}.json`, import.meta.url).href);
  // Sans le fichier des métiers, les lieux d'extraction restent affichés.
  const [mined, trades] = await Promise.all([load("pierres"), load("metiers").catch(() => [])]);
  return [...mined, ...trades].map(g => ({
    ...g, category: g.category || "pierre", kind: `${g.stones.length ? g.stones[0][0].toUpperCase() + g.stones.join(", ").slice(1) : "Laboratoire"} · ${g.country}`, link: "", source: g.source || "Wikidata", wiki: g.fr ? { lang: "fr", title: g.fr } : g.en ? { lang: "en", title: g.en } : null
  }));
}
/** L'atlas embarqué : tous les lieux de France et ceux du monde qui ont un article, visibles à toutes les échelles, même sans réseau. Construit par tools/randonnee/lieux.mjs. */
export const toAtlas = groups => Object.entries(groups).flatMap(([key, rows]) => {
  const [category, kind] = key.split("|");
  return rows.map(([lon, lat, name, more, file]) => {
    const wiki = more?.[2] === ":" ? { lang: more.slice(0, 2), title: more.slice(3) } : null;
    return { id: `${category}-${lon}-${lat}`, category, kind, name, point: [lon, lat], link: more && !wiki ? `https://inpn.mnhn.fr/site/inpg/${more}` : "", ...wiki && { source: "Wikidata", wiki }, ...file && { file } };
  });
});
export async function loadAtlas() {
  const parts = await Promise.allSettled(["france", "monde"].map(f => get(new URL(`../data/${f}.json`, import.meta.url).href)));
  return parts.flatMap(p => p.value ? toAtlas(p.value) : []);
}
/** Pour chaque type, le lieu le plus proche, au plus à 150 km. */
export function nearestByType(atlas, from) {
  const best = new Map();
  for (const p of atlas) {
    if (Math.abs(p.point[1] - from[1]) > 1.4) continue;
    const d = distance(from, p.point);
    if (d < 150000 && d < (best.get(p.category)?.away ?? Infinity)) best.set(p.category, { away: d, place: p });
  }
  return best;
}
/** Un laboratoire s'ouvre dans Google Maps par son nom et son adresse, plus sûrs que le repère ; le reste par ses coordonnées. */
export function directions(p) {
  const to = p.category === "labo" ? [p.name, p.note, p.country].join(", ").replace(/ \([^)]*\)|, [^,]*étages?/g, "") : `${p.point[1].toFixed(6)},${p.point[0].toFixed(6)}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to)}`;
}
/** « grenat démantoïde » se range avec le grenat : on filtre par famille. */
export const family = stone => ["grenat", "tourmaline", "topaze", "jade", "béryl"].find(f => stone.startsWith(f)) || stone;
export function countStones(gems) {
  const n = new Map();
  for (const g of gems) for (const f of new Set(g.stones.map(family))) n.set(f, (n.get(f) || 0) + 1);
  return [...n].sort((a, b) => a[0].localeCompare(b[0], "fr"));
}
