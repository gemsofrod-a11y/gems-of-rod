// Construit docs/randonnee/data/pierres.json : zones d'extraction de pierres (pierres.txt) et mines de gemmes de Wikidata.
// Chaque zone de pierres.txt n'est gardée que si Wikidata connaît un lieu de ce nom à moins de 60 km de la position attendue.
// Usage : node tools/randonnee/pierres.mjs
import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { distance } from "../../docs/randonnee/js/geo.js";
const run = promisify(execFile), here = new URL(".", import.meta.url), wait = ms => new Promise(ok => setTimeout(ok, ms));
async function ask(query) {
  for (let i = 0; ; i++) {
    const { stdout } = await run("curl", ["-s", "-m", "55", "--compressed", "-A", "sentiers-insolites-build/1.0 AI-Scraper (84ade25)", "-H", "Accept: application/sparql-results+json", "-G", "https://query.wikidata.org/sparql", "--data-urlencode", `query=${query}`], { maxBuffer: 5e7 });
    try { return JSON.parse(stdout).results.bindings.map(b => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value]))); }
    catch (e) { if (i > 1) throw new Error(stdout.slice(0, 200)); await wait(4000); }
  }
}
const at = s => s.match(/-?[\d.]+(?:E-?\d+)?/g).slice(0, 2).map(Number), id = s => s.split("/").at(-1);
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const wanted = (await readFile(new URL("pierres.txt", here), "utf8")).split("\n").filter(l => l && l[0] !== "#").map(l => { const [name, query, country, lat, lon, stones] = l.split("|").map(s => s.trim()); return { name, query, country, point: [+lon, +lat], stones: stones.split(", ") }; });
const out = [], refused = [];
for (const w of wanted.filter(w => w.query === "Mindat")) out.push({ id: `gemme-${plain(w.name).replace(/\W+/g, "-")}`, name: w.name, country: w.country, stones: w.stones, point: w.point, area: true, source: "Mindat" });
const coded = wanted.filter(w => /^Q\d+$/.test(w.query));
const places = await ask(`SELECT ?i ?c ?fr ?en WHERE { VALUES ?i {${coded.map(w => "wd:" + w.query).join(" ")}} ?i wdt:P625 ?c. OPTIONAL { ?a schema:about ?i; schema:isPartOf <https://fr.wikipedia.org/>; schema:name ?fr. } OPTIONAL { ?b schema:about ?i; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?en. } }`);
for (const w of coded) {
  const p = places.find(p => id(p.i) === w.query && distance(at(p.c), w.point) < 60000);
  if (!p) { refused.push(w.name); continue; }
  out.push({ id: `gemme-${w.query}`, name: w.name, country: w.country, stones: w.stones, point: at(p.c).map(v => +v.toFixed(4)), area: true, ...(p.fr ? { fr: p.fr } : p.en ? { en: p.en } : {}) });
}
const named = wanted.filter(w => w.query !== "Mindat" && !coded.includes(w));
for (let i = 0; i < named.length; i += 12) {
  const part = named.slice(i, i + 12);
  const rows = await ask(`SELECT ?t ?i ?n ?c ?fr ?en WHERE { VALUES ?t {${part.map(w => JSON.stringify(w.query)).join(" ")}} SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org"; wikibase:api "EntitySearch"; mwapi:search ?t; mwapi:language "en"; mwapi:limit "40". ?i wikibase:apiOutputItem mwapi:item. ?n wikibase:apiOrdinal true. } ?i wdt:P625 ?c. OPTIONAL { ?a schema:about ?i; schema:isPartOf <https://fr.wikipedia.org/>; schema:name ?fr. } OPTIONAL { ?b schema:about ?i; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?en. } }`);
  for (const w of part) {
    const hit = rows.filter(r => r.t === w.query && distance(at(r.c), w.point) < 60000).sort((a, b) => !(a.fr || a.en) - !(b.fr || b.en) || a.n - b.n)[0];
    if (!hit) { refused.push(w.name); continue; }
    out.push({ id: `gemme-${id(hit.i)}`, name: w.name, country: w.country, stones: w.stones, point: at(hit.c).map(v => +v.toFixed(4)), area: true, ...(hit.fr ? { fr: hit.fr } : hit.en ? { en: hit.en } : {}) });
  }
}
// Mines que Wikidata relie elle-même à une pierre gemme.
const STONES = { Q5283: "diamant", Q43513: "émeraude", Q43088: "rubis", Q127583: "saphir" };
const labels = await ask(`SELECT ?i ?l WHERE { VALUES ?i {${Object.keys(STONES).map(q => "wd:" + q).join(" ")}} ?i rdfs:label ?l. FILTER(lang(?l)="fr") }`);
for (const [q, s] of Object.entries(STONES)) { const l = labels.find(x => id(x.i) === q)?.l; if (!l || plain(l) !== plain(s)) { console.log(`Écarté : ${q} est « ${l} », pas « ${s} »`); delete STONES[q]; } }
const mines = await ask(`SELECT ?i ?iLabel ?c ?p ?countryLabel ?fr ?en WHERE { VALUES ?p {${Object.keys(STONES).map(q => "wd:" + q).join(" ")}} ?i wdt:P1056 ?p; wdt:P625 ?c; wdt:P31/wdt:P279* wd:Q820477. OPTIONAL { ?i wdt:P17 ?country } OPTIONAL { ?a schema:about ?i; schema:isPartOf <https://fr.wikipedia.org/>; schema:name ?fr. } OPTIONAL { ?b schema:about ?i; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?en. } SERVICE wikibase:label { bd:serviceParam wikibase:language "fr,en,de,es,pt". } }`);
const seen = new Map();
for (const m of mines) {
  const key = id(m.i), stone = STONES[id(m.p)];
  if (/^Q\d+$/.test(m.iLabel)) continue;
  const old = seen.get(key); if (old) { if (!old.stones.includes(stone)) old.stones.push(stone); continue; }
  seen.set(key, { id: `gemme-${key}`, name: m.iLabel[0].toUpperCase() + m.iLabel.slice(1), country: m.countryLabel || "", stones: [stone], point: at(m.c).map(v => +v.toFixed(4)), ...(m.fr ? { fr: m.fr } : m.en ? { en: m.en } : {}) });
}
// Noms anglais remis en français ; un cratère à diamants d'impact n'est pas une mine.
seen.delete("Q594483");
const RENAME = { Q131404649: "Mine de diamant du XXIIIe Congrès du PCUS", Q5516909: "Mine de diamant Gahcho Kué", Q28163791: "Mine de La Pita", Q28163783: "Mine de Las Pavas", Q10330200: "Mine de diamant Luó", Q895377: "Mine de diamant Bow River" };
for (const [key, m] of seen) m.name = RENAME[key] || m.name.replace(/^(.+?) diamond mine$/i, "Mine de diamant $1").replace("diamants d'", "diamant d'").replace("diamants ", "diamant ");
// Un même gisement n'apparaît qu'une fois : la mine précise l'emporte sur la zone, et la fiche avec article sur l'autre.
const mined = [...seen.values()].sort((a, b) => !(a.fr || a.en) - !(b.fr || b.en) || a.id.localeCompare(b.id)).filter((m, i, l) => !l.slice(0, i).some(o => distance(o.point, m.point) < 3000 && o.stones[0] === m.stones[0]));
const zones = out.filter(o => !mined.some(m => m.id === o.id || (distance(m.point, o.point) < 12000 && o.stones.every(s => m.stones.includes(s)))));
const all = [...zones, ...mined].sort((a, b) => a.name.localeCompare(b.name, "fr"));
await writeFile(new URL("../../docs/randonnee/data/pierres.json", here), "[\n" + all.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
console.log(`${zones.length} zones, ${mined.length} mines Wikidata, ${all.length} au total. Écartées : ${refused.join(", ") || "aucune"}`);
