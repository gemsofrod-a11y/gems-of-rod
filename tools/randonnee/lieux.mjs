// Construit docs/randonnee/data/france.json et monde.json : tous les lieux insolites, pour les montrer sur la carte dézoomée.
// France : mêmes couches et mêmes filtres que la recherche de l'application (IGN et inventaire géologique). Monde : lieux de Wikidata qui ont un article Wikipédia en français ou en anglais.
// Format : { "catégorie|type": [[longitude, latitude, nom, suite], …] } ; suite = code de la fiche géologique (France) ou article "fr:Titre" / "en:Titre" (monde) ; puis, en France, la photo Wikimedia Commons que Wikidata relie au lieu de même nom.
// Usage : node tools/randonnee/lieux.mjs france, puis node tools/randonnee/lieux.mjs monde (qui retire ce que la France a déjà).
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { LAYERS, mergePlaces, toPlaces } from "../../docs/randonnee/js/sources.js";
import { distance, plain } from "../../docs/randonnee/js/geo.js";
import { TYPES, toAtlas, toWorldPlaces } from "../../docs/randonnee/js/planet.js";
const run = promisify(execFile), wait = ms => new Promise(ok => setTimeout(ok, ms));
async function curl(url, data, tries = 3) {
  const { stdout } = await run("curl", ["-s", "-m", "58", "--compressed", "-A", "sentiers-insolites-build/1.0", "-H", "Accept: application/json", "-G", url, ...Object.entries(data).flatMap(([k, v]) => ["--data-urlencode", `${k}=${v}`])], { maxBuffer: 3e8 }).catch(e => ({ stdout: String(e.message).slice(-200) }));
  try { return JSON.parse(stdout); } catch { if (tries > 1) { await wait(4000); return curl(url, data, tries - 1); } throw new Error(`${data.TYPENAMES || data.query} : ${stdout.slice(0, 200) || "pas de réponse"}`); }
}
/** Quatre demandes à la fois, pas plus. */
async function pool(jobs, size = 4) { const out = []; let n = 0; await Promise.all(Array.from({ length: size }, async () => { while (n < jobs.length) { const i = n++; out[i] = await jobs[i](); } })); return out; }
/** Compare chaque lieu à ses seuls voisins : par cases d'un demi-degré. */
function byCell(items, at) { const m = new Map(); for (const x of items) { const [lon, lat] = at(x), k = `${Math.floor(lon * 2)},${Math.floor(lat * 2)}`; m.has(k) ? m.get(k).push(x) : m.set(k, [x]); } return m; }
const row = r => { while (r.length > 3 && !r.at(-1)) r.pop(); return r; };
async function save(file, places, more) {
  const groups = {};
  for (const p of places) (groups[`${p.category}|${p.kind}`] ||= []).push(row([+p.point[0].toFixed(4), +p.point[1].toFixed(4), p.name, more(p) || "", p.file || ""]));
  await writeFile(new URL(`../../docs/randonnee/data/${file}.json`, import.meta.url), "{\n" + Object.entries(groups).map(([k, rows]) => `${JSON.stringify(k)}:[\n${rows.map(r => JSON.stringify(r)).join(",\n")}\n]`).join(",\n") + "\n}\n");
  console.log(file, places.length, Object.entries(groups).map(([k, r]) => `${k} ${r.length}`).join(", "));
}

/** Wikimedia range chaque image dans un dossier tiré de son nom : on le calcule ici, « ab/Nom.jpg ». */
const withFolder = f => `${createHash("md5").update(f.replaceAll(" ", "_")).digest("hex").slice(0, 2)}/${f}`;
/** Les lieux de France que Wikidata illustre. Aux types de l'application s'ajoutent châteaux, moulins, menhirs, dolmens et cratères : l'IGN les range avec les ruines et les vestiges. */
async function withPhoto() {
  const types = [...Object.keys(TYPES), "Q17715832", "Q38720", "Q23413", "Q124714", "Q188040", "Q1440476"];
  const rows = (await pool(types.map(t => async () => (await curl("https://query.wikidata.org/sparql", { format: "json", query: `SELECT ?i (SAMPLE(?c) AS ?p) (SAMPLE(?f) AS ?img) (SAMPLE(?l) AS ?n) WHERE { hint:Query hint:optimizer "None".
    ?k wdt:P279* wd:${t}. ?i wdt:P31 ?k; wdt:P17 wd:Q142; wdt:P18 ?f; wdt:P625 ?c; rdfs:label ?l. FILTER(lang(?l)="fr") } GROUP BY ?i` })).results.bindings), 3)).flat();
  return [...new Map(rows.map(b => [b.i.value, { name: b.n.value, point: b.p.value.match(/-?\d+(?:\.\d+)?/g).slice(0, 2).map(Number), file: withFolder(decodeURIComponent(b.img.value.split("/").at(-1))) }])).values()];
}
const VAGUE = new Set("le la les l de du des d dit dite et en a au aux sur saint st grotte grottes cascade cascades chute saut ruines ruine chateau dolmen dolmens menhir menhirs moulin vent mine arbre gouffre aven source fort tour oppidum site sud nord est ouest grand grande petit petite haut bas ancien ancienne".split(" "));
const own = s => plain(s).split(" ").filter(w => !VAGUE.has(w));
/** Même nom à moins de 500 m ; un nom contenu dans l'autre, à moins de 150 m. */
function photoFor(p, near) {
  const a = own(p.name); if (!a.length) return "";
  return near.map(x => { const b = own(x.name), d = distance(p.point, x.point), inside = b.length && (a.every(w => b.includes(w)) || b.every(w => a.includes(w))); return { x, d, ok: inside && d < (a.length === b.length ? 500 : 150) }; })
    .filter(c => c.ok).sort((c, e) => c.d - e.d)[0]?.x.file || "";
}

if (process.argv[2] === "france") {
  const PAGE = 5000, layers = [...Object.entries(LAYERS).map(([l, f]) => [`BDTOPO_V3:${l}`, { CQL_FILTER: f, SORTBY: "cleabs", PROPERTYNAME: (l === "lieu_dit_non_habite" ? ["nature"] : ["nature", "nature_detaillee"]).concat("toponyme", "geometrie").join() }]),
    ["patrinat_inpg:inpg", { PROPERTYNAME: "nom_site,url_fiche,geom" }]];
  const ask = (name, more) => curl("https://data.geopf.fr/wfs/ows", { SERVICE: "WFS", VERSION: "2.0.0", REQUEST: "GetFeature", OUTPUTFORMAT: "application/json", SRSNAME: "EPSG:4326", TYPENAMES: name, ...more });
  const jobs = [];
  await Promise.all(layers.map(async ([name, more]) => {
    const hits = await ask(name, { ...more, COUNT: 1 }), total = hits.totalFeatures;
    console.log(name, total);
    for (let i = 0; i < total; i += PAGE) jobs.push(async () => { const f = (await ask(name, { ...more, COUNT: PAGE, STARTINDEX: i })).features; if (f.length !== Math.min(PAGE, total - i)) throw new Error(`${name} : page ${i} incomplète`); return f; });
  }));
  const features = (await pool(jobs)).flat().filter(f => f.geometry);
  const first = f => { let c = f.geometry.coordinates; while (Array.isArray(c[0])) c = c[0]; return c; };
  const places = [...byCell(features, first).values()].flatMap(toPlaces), photos = byCell(await withPhoto(), x => x.point);
  for (const p of places) p.file = photoFor(p, photos.get(`${Math.floor(p.point[0] * 2)},${Math.floor(p.point[1] * 2)}`) || []);
  console.log("avec photo", places.filter(p => p.file).length);
  await save("france", places, p => p.link.split("/").at(-1));
} else {
  const ask = (type, lang) => curl("https://query.wikidata.org/sparql", { format: "json", query: `SELECT ?i (SAMPLE(?c) AS ?p) (SAMPLE(?n) AS ?t) (SAMPLE(?l) AS ?f) WHERE { hint:Query hint:optimizer "None".
    ?k wdt:P279* wd:${type}. ?i wdt:P31 ?k. ?a schema:about ?i; schema:isPartOf <https://${lang}.wikipedia.org/>; schema:name ?n. ?i wdt:P625 ?c. OPTIONAL { ?i rdfs:label ?l. FILTER(lang(?l)="fr") } } GROUP BY ?i` });
  // Les sites archéologiques sont trop nombreux en anglais : on garde ceux qui ont un article en français.
  const jobs = Object.keys(TYPES).flatMap(t => ["fr", "en"].filter(l => l === "fr" || t !== "Q839954").map(lang => async () => {
    const rows = (await ask(t, lang)).results.bindings; console.log(t, lang, rows.length);
    return rows.map(b => ({ i: b.i.value, iLabel: b.f?.value || b.t.value.replace(/ \([^)]*\)$/, ""), p: b.p.value, ks: `x/${t}`, [lang]: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(b.t.value)}` }));
  }));
  const found = new Map();
  for (const r of (await pool(jobs, 3)).flat()) { const o = found.get(r.i); found.set(r.i, o ? { ...o, ...r, iLabel: o.iLabel, ks: `${o.ks} ${r.ks}` } : r); }
  const earth = [...found.values()].filter(r => /^Point\(/.test(r.p));
  const world = [...byCell(earth, r => r.p.match(/-?\d[\d.]*(?:E-?\d+)?/gi).map(Number)).values()].flatMap(toWorldPlaces);
  const france = byCell(toAtlas(JSON.parse(await readFile(new URL("../../docs/randonnee/data/france.json", import.meta.url)))), p => p.point);
  const fresh = [...byCell(world, p => p.point)].flatMap(([cell, places]) => { const known = france.get(cell) || []; return mergePlaces(known, places).slice(known.length); });
  await save("monde", fresh, p => p.wiki && `${p.wiki.lang}:${p.wiki.title}`);
}
