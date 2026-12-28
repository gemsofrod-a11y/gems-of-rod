// Données ouvertes, gratuites et sans clé. En France : IGN (BD TOPO, recherche) et inventaire géologique (INPG). Ailleurs : planet.js.
import { bboxAround, chain, distance, plain, totalLength, within } from "./geo.js";
import { worldHikeLines, worldHikes, worldPlaces, worldSearch } from "./planet.js";
import { maybeFrance } from "./scene-data.js";

const MINE = "Ne pénètre jamais dans une ancienne mine : effondrement, puits et air vicié. À regarder de l'extérieur.";
export const CATEGORIES = {
  pierre: { label: "Pierres", one: "Pierres à tailler", color: "#8a6508", warning: "Mines et concessions sont souvent privées, gardées ou dangereuses : demande l'accord sur place, et renseigne-toi sur la sécurité du pays et sur ses règles d'export." },
  taille: { label: "Taille", one: "Centre de taille", color: "#1f6b5c", warning: "Les ateliers sont souvent privés : demande avant d'entrer ou de photographier, et vérifie qu'ils reçoivent du public." },
  labo: { label: "Laboratoires", one: "Laboratoire de gemmologie", color: "#33508f", warning: "Confirme l'adresse et prends rendez-vous auprès du laboratoire avant de te déplacer ou d'envoyer une pierre." },
  eau: { label: "Cascades", one: "Cascade", color: "#1c74a8", warning: "Rochers glissants. Attention aux crues et aux lâchers d'eau en aval des barrages." },
  grotte: { label: "Grottes", one: "Grotte", color: "#574887", warning: "N'entre pas sans équipement ni accompagnement. Certaines grottes sont fermées pour protéger les chauves-souris." },
  mineral: { label: "Minéraux", one: "Site minéralogique", color: "#a3246b", warning: "Observe sans prélever : la collecte demande l'accord du propriétaire, et elle est interdite sur les sites protégés." },
  geologie: { label: "Géologie", one: "Site géologique", color: "#8a5723" },
  vue: { label: "Points de vue", one: "Point de vue", color: "#bf4a1a" },
  mine: { label: "Mines", one: "Ancienne mine", color: "#3b4247", warning: MINE },
  ruine: { label: "Ruines", one: "Ruines", color: "#75664f", warning: "Murs instables possibles, et le terrain peut être privé. Vérifie l'accès sur place." },
  vestige: { label: "Vestiges", one: "Vestige", color: "#5d6b1f", warning: "Le terrain peut être privé : vérifie l'accès sur place." },
  arbre: { label: "Arbres", one: "Arbre remarquable", color: "#2b7a3a" }
};

const NATURES = {
  Cascade: "eau", "Résurgence": "eau", Perte: "eau",
  Grotte: "grotte", Gouffre: "grotte", "Habitation troglodytique": "grotte",
  Volcan: "geologie", "Cheminée de fée": "geologie",
  "Point de vue": "vue", Mine: "mine", "Ancienne carrière": "mine", Ruines: "ruine",
  "Mégalithe": "vestige", "Vestige archéologique": "vestige", Tombeau: "vestige",
  Borie: "vestige", "Four à chaux": "vestige", "Télégraphe Chappe": "vestige", "Moulin à vent": "vestige",
  Arbre: "arbre"
};
const MINERAL = /min[ée]rali|min[ée]raux|min[ée]ralog|filon|m[ée]tallif|m[ée]tallique|gisement|quartz|fluorine|barytine|am[ée]thyste|gemme|cristaux|pegmatit|g[ée]ode|agate|jaspe|grenat|tourmaline|b[ée]ryl/i;

export function categorize(p) {
  if (p.nom_site) return MINERAL.test(p.nom_site) ? "mineral" : "geologie";
  if (p.nature_detaillee === "Crématorium") return null; // l'IGN le range avec les tombeaux
  return NATURES[p.nature_detaillee] || NATURES[p.nature] || null;
}

const capital = s => s ? s[0].toUpperCase() + s.slice(1) : "";

function centerOf(g) {
  if (g.type === "Point") return g.coordinates.slice(0, 2);
  const pts = g.coordinates.flat(g.type === "MultiPolygon" ? 2 : 1);
  const mid = i => { let lo = Infinity, hi = -Infinity; for (const p of pts) { lo = Math.min(lo, p[i]); hi = Math.max(hi, p[i]); } return (lo + hi) / 2; };
  return [mid(0), mid(1)];
}

export function toPlaces(features) {
  const out = [];
  for (const f of features) {
    const p = f.properties, category = categorize(p);
    if (!category || !f.geometry) continue;
    const point = centerOf(f.geometry), name = capital(p.nom_site || p.toponyme || "");
    if (out.some(o => o.category === category && o.name === name && distance(o.point, point) < (name ? 250 : 40))) continue;
    out.push({ id: f.id, category, name, point, kind: p.nom_site ? CATEGORIES[category].one : p.nature_detaillee || p.nature, link: p.url_fiche || "" });
  }
  return out;
}

const get = async (url, params) => {
  const r = await fetch(url + "?" + new URLSearchParams(params), { signal: within(30000) });
  if (!r.ok) throw new Error(`${new URL(url).host} : ${r.status}`);
  return r.json();
};
const wfs = async params => (await get("https://data.geopf.fr/wfs/ows", {
  SERVICE: "WFS", VERSION: "2.0.0", REQUEST: "GetFeature", OUTPUTFORMAT: "application/json", SRSNAME: "EPSG:4326", COUNT: 1000, ...params
})).features;

const list = natures => natures.map(n => `'${n}'`).join(",");
export const LAYERS = {
  detail_hydrographique: `nature IN (${list(["Cascade", "Résurgence", "Perte"])})`,
  detail_orographique: `(nature IN (${list(["Grotte", "Gouffre", "Volcan"])}) OR nature_detaillee='Cheminée de fée')`,
  zone_d_activite_ou_d_interet: `(nature IN (${list(["Point de vue", "Mine", "Mégalithe", "Vestige archéologique", "Tombeau", "Habitation troglodytique"])}) OR nature_detaillee IN (${list(["Ancienne carrière", "Borie", "Four à chaux", "Télégraphe Chappe", "Moulin à vent"])}))`,
  zone_d_habitation: "nature='Ruines'",
  lieu_dit_non_habite: "nature='Arbre'"
};
// Toujours la même grille de coordonnées : deux recherches voisines donnent la même adresse, donc la même réponse hors ligne.
const box = (center, radius) => bboxAround(center.map(v => Math.round(v * 100) / 100), radius).map(v => v.toFixed(4)).join(",");

async function francePlaces(center, radius) {
  const b = box(center, radius);
  const answers = await Promise.allSettled([
    ...Object.entries(LAYERS).map(([layer, filter]) => wfs({
      TYPENAMES: `BDTOPO_V3:${layer}`, CQL_FILTER: `BBOX(geometrie,${b}) AND ${filter}`,
      PROPERTYNAME: (layer === "lieu_dit_non_habite" ? ["nature"] : ["nature", "nature_detaillee"]).concat("toponyme", "geometrie").join()
    })),
    wfs({ TYPENAMES: "patrinat_inpg:inpg", BBOX: `${b},urn:ogc:def:crs:EPSG::4326`, PROPERTYNAME: "nom_site,url_fiche,geom" })
  ]);
  const ok = answers.filter(a => a.status === "fulfilled");
  if (!ok.length) throw answers[0].reason;
  return { places: toPlaces(ok.flatMap(a => a.value)), partial: ok.length < answers.length };
}

export function toHikes(features) {
  return features.map(f => {
    const p = f.properties, lines = f.geometry ? chain((f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates).map(l => l.map(c => c.slice(0, 2)))) : null;
    const named = p.toponyme && !/_\d|^\d+$/.test(p.toponyme);
    return { id: p.cleabs, name: named ? capital(p.toponyme) : "Sentier sans nom", named, theme: p.nature_detaillee || "", lines, meters: lines ? totalLength(lines) : null };
  }).filter(h => h.meters ? h.meters >= 1000 : h.named)
    .sort((a, b) => !a.meters - !b.meters || b.named - a.named || a.meters - b.meters || a.name.localeCompare(b.name, "fr"));
}

const HIKE = "nature='Itinéraire de randonnée pédestre'";
/** Les grands itinéraires (GR…) pèsent plusieurs mégaoctets : leur tracé n'est chargé qu'à l'ouverture. */
async function franceHikes(center, radius) {
  const area = `BBOX(geometrie,${box(center, radius)}) AND ${HIKE} AND geomLength(geometrie)`;
  const [near, long] = await Promise.all([
    wfs({ TYPENAMES: "BDTOPO_V3:itineraire_autre", CQL_FILTER: `${area}<0.5`, PROPERTYNAME: "cleabs,toponyme,nature_detaillee,geometrie" }),
    wfs({ TYPENAMES: "BDTOPO_V3:itineraire_autre", CQL_FILTER: `${area}>=0.5`, PROPERTYNAME: "cleabs,toponyme,nature_detaillee" })
  ]);
  return toHikes([...near, ...long.map(f => ({ ...f, geometry: null }))]);
}
/** Hors de France, ou de l'autre côté de la frontière, l'IGN ne connaît rien : les sources mondiales prennent le relais. */
export async function findPlaces(center, radius) {
  if (!maybeFrance(center)) return { ...await worldPlaces(center), partial: false };
  const [home] = await Promise.allSettled([francePlaces(center, radius)]), found = home.value?.places || [];
  if (found.length >= 5) return { ...home.value, radius };
  const [world] = await Promise.allSettled([worldPlaces(center, !found.length)]);
  if (home.status === "rejected" && !world.value?.places.length) throw home.reason;
  return { places: mergePlaces(found, world.value?.places || []), radius: found.length ? radius : world.value?.radius || radius, partial: home.status === "rejected" || home.value.partial || world.status === "rejected" };
}
export const mergePlaces = (first, second) => [...first, ...second.filter(w => !first.some(f => f.category === w.category && distance(f.point, w.point) < (sameName(f.name, w.name) ? 2000 : 150)))];
export async function findHikes(center, radius) {
  if (!maybeFrance(center)) return worldHikes(center, radius);
  const hikes = await franceHikes(center, radius);
  return hikes.length ? hikes : worldHikes(center, radius);
}
export async function hikeLines(id) {
  if (id.startsWith("osm-")) return worldHikeLines(id);
  const [h] = toHikes(await wfs({ TYPENAMES: "BDTOPO_V3:itineraire_autre", CQL_FILTER: `cleabs='${id.replace(/[^\w]/g, "")}'`, PROPERTYNAME: "cleabs,toponyme,nature_detaillee,geometrie" }));
  if (!h?.lines?.length) throw new Error("Tracé introuvable.");
  return h.lines;
}

const one = v => Array.isArray(v) ? v[0] : v;
/** Le point d'une commune est son centre géographique, parfois en pleine montagne : on préfère le bourg du même nom. */
export function toResults(features) {
  const all = features.map(({ properties: p, geometry }) => {
    const kinds = p.category || [], name = one(p.name) || p.label || p.toponym;
    return {
      name, point: geometry.coordinates, code: one(p.postcode) || "", town: kinds.includes("zone d'habitation") || p.type === "locality",
      commune: kinds.includes("commune") || p.type === "municipality",
      detail: [capital(kinds[0] === "administratif" ? "commune" : kinds[0] || ""), one(p.city), one(p.postcode)].filter(Boolean).join(" · ")
    };
  });
  return all.filter((a, i) => !(a.commune && all.some(b => b !== a && b.town && b.name === a.name && b.code === a.code))
    && !all.some((b, k) => k < i && b.name === a.name && b.code === a.code && distance(a.point, b.point) < 1000)).slice(0, 7);
}
const searchFrance = async text => toResults((await get("https://data.geopf.fr/geocodage/search", { q: text, index: "poi,address", limit: 12 })).features);

/** D'abord les lieux très connus qui portent ce nom, puis les réponses exactes de l'IGN, puis le reste du monde. */
export function rankResults(text, france, world) {
  const exact = r => plain(r.name) === plain(text), near = (a, b) => distance(a.point, b.point) < 15000 && plain(a.name) === plain(b.name);
  const ranked = [...world.filter(r => exact(r) && r.known >= 40), ...france.filter(exact), ...world.filter(r => !(exact(r) && r.known >= 40)), ...france.filter(r => !exact(r))];
  return ranked.filter((r, i) => !ranked.slice(0, i).some(o => near(o, r))).slice(0, 8);
}
export async function searchPlace(text) {
  const [france, world] = await Promise.allSettled([searchFrance(text), worldSearch(text)]);
  if (france.status === "rejected" && world.status === "rejected") throw world.reason;
  return rankResults(text, france.value || [], world.value || []);
}

export const sameName = (a, b) => { const x = plain(a); return x.length > 3 && x === plain(b.replace(/\s*\(.*\)$/, "")); };

/** Texte et photo Wikipédia : l'article relié au lieu, sinon celui qui porte exactement son nom à moins de 2 km. */
export async function wikipedia(place) {
  if (!place.name || (place.source && !place.wiki)) return null;
  const lang = place.wiki?.lang === "en" ? "en" : "fr";
  const url = `https://${lang}.wikipedia.org/w/api.php`, base = { format: "json", formatversion: 2, origin: "*", action: "query" };
  let which = { titles: place.wiki?.title, redirects: 1 };
  if (!place.wiki) {
    const near = await get(url, { ...base, list: "geosearch", gscoord: `${place.point[1].toFixed(4)}|${place.point[0].toFixed(4)}`, gsradius: 2000, gslimit: 50 });
    const hit = near.query?.geosearch?.find(g => sameName(place.name, g.title));
    if (!hit) return null;
    which = { pageids: hit.pageid };
  }
  const j = await get(url, { ...base, prop: "extracts|pageimages|info", inprop: "url", exintro: 1, explaintext: 1, exsentences: 4, piprop: "thumbnail", pithumbsize: 800, ...which });
  const p = j.query?.pages?.[0];
  return p && !p.missing ? { title: p.title, text: (p.extract || "").trim(), image: p.thumbnail?.source || "", url: p.fullurl, lang } : null;
}
