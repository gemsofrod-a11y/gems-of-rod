// Construit docs/randonnee/data/metiers.json : centres de taille (taille.txt) et laboratoires de gemmologie (laboratoires.txt).
// Les villes sont placées par Wikidata (moins de 30 km de la position attendue), les adresses par l'IGN en France et par OpenStreetMap ailleurs (moins de 300 m de la position vérifiée, 2,5 km pour un repère approximatif).
// Usage : node tools/randonnee/metiers.mjs
import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { distance } from "../../docs/randonnee/js/geo.js";
const run = promisify(execFile), wait = ms => new Promise(ok => setTimeout(ok, ms));
const curl = async (url, data = {}) => {
  const { stdout } = await run("curl", ["-s", "-m", "40", "--compressed", "-A", "sentiers-insolites-build/1.0 AI-Scraper (84ade25)", "-H", "Accept: application/json", "-G", url, ...Object.entries(data).flatMap(([k, v]) => ["--data-urlencode", `${k}=${v}`])], { maxBuffer: 5e7 });
  try { return JSON.parse(stdout); } catch { throw new Error(`${url} : ${stdout.slice(0, 150) || "pas de réponse"}`); }
};
const rows = async file => (await readFile(new URL(file, import.meta.url), "utf8")).split("\n").filter(l => l && l[0] !== "#").map(l => l.split("|").map(s => s.trim()));
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\W+/g, "-").replace(/^-|-$/g, "");
const out = [], refused = [];

const towns = (await rows("taille.txt")).map(([name, query, country, lat, lon, stones, note]) => ({ name, query, country, near: [+lon, +lat], stones: stones.split(", "), note }));
const ask = part => curl("https://query.wikidata.org/sparql", { format: "json", query: `SELECT ?t ?i ?n ?c ?fr WHERE { VALUES ?t {${part.map(t => JSON.stringify(t.query)).join(" ")}} SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org"; wikibase:api "EntitySearch"; mwapi:search ?t; mwapi:language "en"; mwapi:limit "40". ?i wikibase:apiOutputItem mwapi:item. ?n wikibase:apiOrdinal true. } ?i wdt:P625 ?c. ?a schema:about ?i; schema:isPartOf <https://fr.wikipedia.org/>; schema:name ?fr. }` });
for (let i = 0; i < towns.length; i += 8) {
  const part = towns.slice(i, i + 8), found = (await ask(part)).results.bindings.map(b => ({ t: b.t.value, id: b.i.value.split("/").at(-1), n: +b.n.value, fr: b.fr.value, point: b.c.value.match(/-?[\d.]+/g).slice(0, 2).map(Number) }));
  for (const t of part) {
    const hit = found.filter(f => f.t === t.query && distance(f.point, t.near) < 30000).sort((a, b) => a.n - b.n)[0];
    if (!hit) { refused.push(t.name); continue; }
    out.push({ id: `taille-${hit.id}`, category: "taille", name: t.name, country: t.country, stones: t.stones, note: t.note, point: hit.point.map(v => +v.toFixed(4)), fr: hit.fr });
  }
}
for (const [name, address, country, lat, lon, site, query, about] of await rows("laboratoires.txt")) {
  let point, source;
  if (country === "France") { point = (await curl("https://data.geopf.fr/geocodage/search", { q: query || address, limit: 1 })).features[0]?.geometry.coordinates; source = "IGN"; }
  else {
    // Le service gratuit répond parfois par une page d'erreur : un seul nouvel essai, après une pause.
    const search = () => curl("https://nominatim.openstreetmap.org/search", { q: query || address, format: "json", limit: 1 }), r = (await search().catch(() => wait(8000).then(search)))[0]; point = r && [+r.lon, +r.lat]; source = "OpenStreetMap"; await wait(1500);
  }
  const gap = point && Math.round(distance(point, [+lon, +lat]));
  if (!point || gap > (about ? 2500 : 300)) { refused.push(`${name}${point ? ` (${gap} m)` : ""}`); continue; }
  out.push({ id: `labo-${slug(name)}`, category: "labo", name, country, stones: [], note: address, point: point.map(v => +v.toFixed(5)), source, ...(about ? { about } : {}), ...(site ? { site } : {}) });
}
out.sort((a, b) => a.name.localeCompare(b.name, "fr"));
await writeFile(new URL("../../docs/randonnee/data/metiers.json", import.meta.url), "[\n" + out.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
console.log(`${out.filter(x => x.category === "taille").length} centres de taille, ${out.filter(x => x.category === "labo").length} laboratoires. Écartés : ${refused.join(", ") || "aucun"}`);
