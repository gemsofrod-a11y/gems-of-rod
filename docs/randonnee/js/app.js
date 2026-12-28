import * as maplibregl from "../vendor/maplibre-gl.mjs";
import { bearing, distance, formatDistance, formatHours, parseGpx, plain, resample, tilesAlong, totalLength } from "./geo.js";
import { mergePlaces, CATEGORIES, findHikes, findPlaces, hikeLines, searchPlace, wikipedia } from "./sources.js";
import { FERRATA, countStones, directions, family, loadAtlas, loadGems, nearestByType } from "./planet.js";
import { GLYPHS, icon, pin } from "./icons.js";
import { creditOf, linkedPhoto, photosAround, searchPhotos } from "./photos.js";
import { DEM, clearView, profileOf } from "./terrain.js";
import { IGN_AREAS, SIZE } from "./scene-data.js";
import * as store from "./store.js";

const $ = s => document.querySelector(s);
/** Petit constructeur d'éléments : le texte n'est jamais interprété comme du HTML. */
function h(tag, props = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "style") e.style.cssText = v;
    else if (k in e && typeof v !== "string") e[k] = v;
    else e.setAttribute(k, v);
  }
  e.append(...children.flat().filter(c => c != null && c !== false));
  return e;
}
let toastTimer;
function toast(text) {
  const t = $("#toast"); t.textContent = text; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 4200);
}

const RADIUS = 8000, EXAGGERATION = 1.15;
const DEMO = { center: [4.4166, 44.3822], zoom: 13.6, pitch: 66, bearing: -30 };
const state = { tab: "places", gems: [], atlas: [], next: new Map(), stone: "", trade: "pierre", radius: RADIUS, places: [], hikes: [], notes: [], hidden: new Set(), length: "all", scanned: null, loading: true, failed: false, me: null, view: null, base: "photo", relief: true };

try { state.hidden = new Set(JSON.parse(localStorage.getItem("sentiers-types")) || []); } catch { /* tout reste affiché */ }

/* ---------- Carte ---------- */
const wmts = (layer, format) => `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&STYLE=normal&TILEMATRIXSET=PM&LAYER=${layer}&FORMAT=${format}&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}`;
const PHOTO = wmts("ORTHOIMAGERY.ORTHOPHOTOS", "image/jpeg"), PLAN = wmts("GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2", "image/png");
const IGN = '<a href="https://cartes.gouv.fr" target="_blank" rel="noopener">© IGN</a>';
const dem = () => ({ type: "raster-dem", tiles: [DEM], encoding: "terrarium", tileSize: 512, maxzoom: 14, attribution: '<a href="https://mapterhorn.com/attribution" target="_blank" rel="noopener">© Mapterhorn</a>' });
const empty = () => ({ type: "FeatureCollection", features: [] });

// En dessous de ce niveau, la carte montre un pays ou le monde : on ne cherche pas de lieux, et on ne rouvre pas l'application là-dessus.
const CLOSE = 9.5;
let start = DEMO, firstVisit = true;
try { const v = JSON.parse(localStorage.getItem("sentiers-vue")); if (v?.center && v.zoom >= CLOSE) { start = v; firstVisit = false; } } catch { /* première visite */ }

const map = new maplibregl.Map({
  container: "map", ...start, maxPitch: 80, minZoom: 0.5, maxZoom: 18, attributionControl: false,
  style: {
    version: 8,
    sources: {
      world: { type: "raster", tiles: ["https://tiles.mapterhorn.com/imagery/{z}/{x}/{y}.webp"], tileSize: 512, maxzoom: 13, attribution: '<a href="https://mapterhorn.com/attribution" target="_blank" rel="noopener">© Mapterhorn</a>' },
      // L'IGN sert aussi une image floue du monde entier : on la limite à la France.
      ...Object.fromEntries(IGN_AREAS.map((bounds, i) => [`photo${i}`, { type: "raster", tiles: [PHOTO], tileSize: 256, maxzoom: 19, bounds, attribution: IGN }])),
      plan: { type: "raster", tiles: [PLAN], tileSize: 256, maxzoom: 18, attribution: IGN },
      dem: dem(), shade: dem(),
      bdtopo: { type: "vector", tiles: ["https://data.geopf.fr/tms/1.0.0/BDTOPO/{z}/{x}/{y}.pbf"], minzoom: 15, maxzoom: 16, attribution: IGN },
      hikes: { type: "geojson", data: empty() }, route: { type: "geojson", data: empty() }, places: { type: "geojson", data: empty() },
      atlas: { type: "geojson", data: empty(), buffer: 32, tolerance: 0, attribution: IGN },
      gems: { type: "geojson", data: empty(), attribution: '<a href="https://www.wikidata.org" target="_blank" rel="noopener">Wikidata</a>' }
    },
    layers: [
      { id: "fond", type: "background", paint: { "background-color": "#cfd8cc" } },
      { id: "world", type: "raster", source: "world" },
      ...IGN_AREAS.map((_, i) => ({ id: `photo${i}`, type: "raster", source: `photo${i}` })),
      { id: "plan", type: "raster", source: "plan", layout: { visibility: "none" } },
      { id: "shade", type: "hillshade", source: "shade", layout: { visibility: "none" }, paint: { "hillshade-exaggeration": 0.35, "hillshade-shadow-color": "#3b4a3f" } },
      { id: "hikes", type: "line", source: "hikes", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#f2b705", "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1.2, 15, 3], "line-opacity": 0.85 } },
      { id: "hikes-touch", type: "line", source: "hikes", paint: { "line-color": "#000", "line-width": 18, "line-opacity": 0.01 } },
      { id: "route-edge", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 9 } },
      { id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#c42f26", "line-width": 5 } },
      { id: "bati", type: "fill-extrusion", source: "bdtopo", "source-layer": "batiment", minzoom: 15, paint: { "fill-extrusion-color": "#e6dccb", "fill-extrusion-height": ["coalesce", ["get", "hauteur"], 4], "fill-extrusion-opacity": 0.92 } },
      { id: "gems-dot", type: "circle", source: "gems", paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 1, 3.5, 6, 6], "circle-color": ["get", "color"], "circle-stroke-color": "#fff", "circle-stroke-width": 1.5 } },
      { id: "gems", type: "symbol", source: "gems", minzoom: 3, layout: { "icon-image": ["get", "icon"], "icon-size": ["interpolate", ["linear"], ["zoom"], 3, 0.7, 10, 1], "icon-padding": 0 } },
      // De loin, chaque lieu est un point de la couleur de son type ; de près, les icônes prennent le relais.
      { id: "atlas-dot", type: "circle", source: "atlas", maxzoom: 11, layout: { visibility: "none" }, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 2, 5, 2.2, 8, 3.4, 11, 5], "circle-color": ["get", "color"], "circle-stroke-color": "#fff", "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 0, 0.5, 5, 0.3, 8, 0.8] } },
      { id: "atlas", type: "symbol", source: "atlas", minzoom: 8, layout: { visibility: "none", "icon-image": ["get", "icon"], "icon-size": ["interpolate", ["linear"], ["zoom"], 9, 0.7, 14, 1], "icon-padding": 0, "symbol-sort-key": ["get", "order"] } },
      { id: "places", type: "symbol", source: "places", minzoom: 7, layout: { "icon-image": ["get", "icon"], "icon-size": ["interpolate", ["linear"], ["zoom"], 9, 0.7, 14, 1], "icon-padding": 0, "symbol-sort-key": ["get", "order"] } }
    ],
    terrain: { source: "dem", exaggeration: EXAGGERATION },
    sky: { "sky-color": "#6fa3cf", "horizon-color": "#dfeaf0", "fog-color": "#dfe8ea", "sky-horizon-blend": 0.6, "horizon-fog-blend": 0.7, "fog-ground-blend": 0.85 }
  }
});
map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
for (const [k, c] of Object.entries({ ...CATEGORIES, perso: { color: "#14312b" } })) map.addImage(k, pin(k, c.color), { pixelRatio: 2 });
const ready = new Promise(ok => map.once("style.load", ok));
const meMarker = new maplibregl.Marker({ opacityWhenCovered: "0.9", element: h("div", { class: "me" }) });
const ring = new maplibregl.Marker({ opacityWhenCovered: "0.9", element: h("div", { class: "ring" }) });
const cursor = new maplibregl.Marker({ opacityWhenCovered: "0.9", element: h("div", { class: "me", style: "background:#c42f26" }) });
const wide = matchMedia("(min-width:800px)");


function padding() {
  const open = $("#sheet").dataset.open === "true";
  return wide.matches ? { left: 410, top: 0, right: 0, bottom: 0 } : { left: 0, right: 0, top: 90, bottom: open ? $("#sheet").offsetHeight : 70 };
}
// La carte connaît la place prise par le panneau : son centre est donc le milieu de la partie visible.
const here = () => map.getCenter().toArray();
/**
 * Déplace la caméra, puis corrige le cadrage quand le relief d'arrivée est chargé :
 * avant cela, la carte ignore l'altitude et peut finir sous la montagne.
 */
let trip = 0;
function travel(run, framed) {
  const mine = ++trip;
  run(1600);
  let tries = 0;
  const check = () => { if (mine !== trip || framed() || ++tries > 3) return; run(500); map.once("idle", check); };
  map.once("idle", check);
}
map.on("movestart", e => { if (e.originalEvent) trip++; });
const facing = (point, reach) => Promise.race([clearView(point, reach, map.getBearing()), new Promise(ok => setTimeout(ok, 4000))]).catch(() => {}).then(b => b ?? map.getBearing());
async function goTo(point, zoom = 15) {
  const mine = ++trip;
  const z = Math.max(zoom, Math.min(map.getZoom(), 16)), far = distance(map.getCenter().toArray(), point) > 40000;
  const bearing = state.relief ? await facing(point, 1500 * 2 ** (15 - z)) : 0;
  if (mine !== trip) return;
  travel(duration => map[duration > 1000 && !far ? "flyTo" : "easeTo"]({ center: point, zoom: z, bearing, pitch: state.relief ? (z < 14.5 ? 56 : 62) : 0, padding: padding(), duration: far && duration > 1000 ? 0 : duration }), () => {
    const c = map.getContainer(), p = padding(), at = map.project(point);
    return Math.hypot(at.x - (c.clientWidth + p.left - p.right) / 2, at.y - (c.clientHeight + p.top - p.bottom) / 2) < 25 && Math.abs(map.getZoom() - z) < 0.25;
  });
}
async function fit(lines) {
  const mine = ++trip;
  const b = new maplibregl.LngLatBounds(); lines.forEach(l => l.forEach(p => b.extend(p.slice(0, 2))));
  let again = distance(map.getCenter().toArray(), b.getCenter().toArray()) < 5000;
  const size = distance(b.getSouthWest().toArray(), b.getNorthEast().toArray()), bearing = state.relief ? await facing(b.getCenter().toArray(), Math.max(1500, size)) : 0;
  if (mine !== trip) return;
  map.setPadding(padding());
  travel(duration => map.fitBounds(b, { padding: { left: 36, right: 60, top: 40, bottom: 30 }, pitch: state.relief ? 50 : 0, bearing, maxZoom: 15.5, duration }), () => again || !(again = true));
}

const visiblePlaces = () => state.places.filter(p => !state.hidden.has(p.category));
async function drawPlaces() {
  await ready;
  const mine = state.notes.filter(n => n.type === "find").map(n => ({ ...n, icon: "perso", order: 0 }));
  map.getSource("places").setData({
    type: "FeatureCollection",
    features: [...mine, ...visiblePlaces().map(p => ({ ...p, icon: p.category, order: p.name ? 1 : 2 }))].map(p => ({ type: "Feature", geometry: { type: "Point", coordinates: p.point }, properties: { id: p.id, icon: p.icon, order: p.order } }))
  });
}
const TRADES = { pierre: ["Extraction", "lieu d'extraction", "lieux d'extraction"], taille: ["Taille", "centre de taille", "centres de taille"], labo: ["Laboratoires", "laboratoire", "laboratoires"] };
const ofTrade = (k = state.trade) => state.gems.filter(g => g.category === k);
const listedGems = () => ofTrade().filter(g => !state.stone || g.stones.some(s => family(s) === state.stone));
/** Dans l'onglet Pierres, la carte suit la liste ; ailleurs, elle suit les boutons du haut. */
const shownGems = () => state.tab === "gems" ? listedGems() : state.gems.filter(g => !state.hidden.has(g.category));
async function drawGems() {
  drawAtlas();
  await ready;
  map.getSource("gems").setData({ type: "FeatureCollection", features: shownGems().map(g => ({ type: "Feature", geometry: { type: "Point", coordinates: g.point }, properties: { id: g.id, icon: g.category, color: CATEGORIES[g.category].color } })) });
}
/** Les données ne sont envoyées qu'une fois à la carte ; les boutons ne changent que le filtre. */
async function drawAtlas() {
  await ready;
  const filter = ["!", ["in", ["get", "icon"], ["literal", [...state.hidden]]]];
  for (const l of ["atlas-dot", "atlas"]) { map.setFilter(l, filter); map.setLayoutProperty(l, "visibility", state.tab === "gems" ? "none" : "visible"); }
}
const withAtlas = (places, center, radius) => mergePlaces(places, state.atlas.filter(p => Math.abs(p.point[1] - center[1]) < 0.3 && distance(center, p.point) <= radius)).sort((a, b) => distance(center, a.point) - distance(center, b.point));
/** Pour les types absents de la zone, le lieu le plus proche au-delà. */
const farther = () => state.loading || state.failed ? [] : [...state.next].filter(([k]) => !state.places.some(p => p.category === k)).map(([, n]) => n).sort((a, b) => a.away - b.away);
const lineFeature = x => ({ type: "Feature", geometry: { type: "MultiLineString", coordinates: x.lines || x.preview }, properties: { id: x.id } });
async function drawHikes() {
  await ready;
  const show = state.tab === "hikes" && state.view?.type !== "hike";
  map.getSource("hikes").setData({ type: "FeatureCollection", features: show ? listedHikes().filter(x => x.lines || x.preview).map(lineFeature) : [] });
}
async function drawRoute(lines) {
  state.route = lines;
  await ready;
  map.getSource("route").setData(lines ? lineFeature({ id: "", lines }) : empty());
  if (!lines) cursor.remove();
}

map.on("click", e => {
  const at = [[e.point.x - 10, e.point.y - 10], [e.point.x + 10, e.point.y + 10]];
  const p = map.queryRenderedFeatures(at, { layers: ["places"] })[0];
  if (p) { const x = state.places.find(q => q.id === p.properties.id) || state.notes.find(q => q.id === p.properties.id); if (x) openPlace(x); return; }
  const ids = new Set(map.queryRenderedFeatures(at, { layers: ["gems", "gems-dot"] }).map(g => g.properties.id)), near = x => distance(e.lngLat.toArray(), x.point);
  const gems = state.gems.filter(x => ids.has(x.id)).sort((a, b) => near(a) - near(b));
  if (!gems.length) {
    const spots = map.queryRenderedFeatures(at, { layers: ["atlas", "atlas-dot"] }).map(f => state.atlas[f.properties.n]).sort((a, b) => near(a) - near(b));
    // De loin, des dizaines de points se touchent : on s'approche au lieu d'en ouvrir un au hasard.
    if (spots.length) return map.getZoom() < 8 ? void map.easeTo({ center: e.lngLat, zoom: map.getZoom() + 2.5 }) : openPlace(spots[0]);
  }
  if (gems.length) return gems.length > 1 ? openSeveral(gems) : openPlace(gems[0]);
  const r = map.queryRenderedFeatures(at, { layers: ["hikes-touch"] })[0], hike = r && state.hikes.find(x => x.id === r.properties.id);
  if (hike) openHike(hike);
});
map.on("contextmenu", e => { if (!document.body.classList.contains("flying")) openFind(e.lngLat.toArray()); });
/** Retient la vue pour le prochain lancement, une fois l'accueil passé. */
function keepView() {
  if (!firstVisit && map.getZoom() >= CLOSE) try { localStorage.setItem("sentiers-vue", JSON.stringify({ center: here(), zoom: map.getZoom(), pitch: map.getPitch(), bearing: map.getBearing() })); } catch { /* stockage refusé */ }
}
map.on("moveend", () => {
  if (document.body.classList.contains("flying")) return;
  keepView();
  clearTimeout(arrival); drawHint();
  // Arrivé dans un autre coin : la recherche part seule, sauf si une fiche ou la carte des pierres est ouverte.
  if (moved() && map.getZoom() >= 11 && !state.view && state.tab !== "gems" && sceneBox.hidden && navigator.onLine) arrival = setTimeout(() => { if (moved() && !state.view && !map.isMoving()) scan(); }, 900);
});
let arrival;
const moved = () => !state.loading && !!state.scanned && distance(here(), state.scanned) >= state.radius * 0.6;
const comeBack = () => goTo(state.me || state.scanned || DEMO.center, 13);
/** Pourquoi il n'y a pas d'icônes à cet endroit, et quoi faire : une carte vide n'est jamais laissée sans explication. */
function drawHint() {
  const zoom = map.getZoom(), far = zoom < CLOSE;
  const [text, act] = state.view || (state.tab === "gems" && far) ? []
    : zoom < 5 ? ["Revenir à ma zone", comeBack]
    : far && state.atlas.length ? []
    : far ? ["Zoomer ici pour voir les lieux", () => goTo(here(), 12)]
    : state.loading ? ["Recherche des lieux…", null]
    : moved() ? ["Chercher dans cette zone", () => scan()]
    : state.failed ? ["Lieux non chargés. Réessayer", () => scan()]
    : !state.places.length ? ["Aucun lieu insolite recensé ici", null]
    : !visiblePlaces().length ? ["Tout afficher", () => { state.hidden.clear(); drawChips(); drawPlaces(); drawGems(); render(); }] : [];
  const b = $("#rescan"); b.hidden = !text; b.textContent = text || ""; b.disabled = !act; b.onclick = act;
}

/* ---------- Recherche des lieux et des randonnées ---------- */
async function scan(center = here()) {
  const same = state.scanned = center;
  state.loading = true; state.failed = false; state.places = []; state.hikes = [];
  drawChips();
  if (state.view) drawHint(); else render();
  // Les lieux s'affichent dès leur arrivée, sans attendre les sentiers.
  const hikes = findHikes(center, RADIUS); hikes.catch(() => {});
  const [p] = await Promise.allSettled([findPlaces(center, RADIUS)]);
  if (state.scanned !== same) return;
  state.loading = false;
  state.hikesLoading = true; state.radius = p.value?.radius || RADIUS;
  state.places = withAtlas((p.value?.places || []).filter(x => distance(center, x.point) <= state.radius), center, state.radius);
  state.next = nearestByType(state.atlas, center);
  // Sans réseau, l'atlas embarqué suffit à remplir la liste.
  state.failed = p.status === "rejected" && !state.places.length;
  if (p.value?.partial) toast("Une source ne répond pas : la liste est incomplète.");
  drawPlaces(); drawHikes(); drawChips();
  if (state.view) drawHint(); else render();
  const [r] = await Promise.allSettled([hikes]);
  if (state.scanned !== same) return;
  state.hikesLoading = false; state.hikesFailed = r.status === "rejected";
  if (!state.hikesFailed) state.hikes = r.value;
  drawHikes();
  if (!state.view && state.tab === "hikes") render();
}

/** Tous les types, toujours affichés : un appui allume ou éteint ses icônes, et le choix est retenu. */
const CHIPS = [...Object.keys(CATEGORIES).filter(k => !TRADES[k]), ...Object.keys(TRADES)];
const CHIP_NAMES = { pierre: "Gisements", taille: "Centres de taille" };
const chips = new Map(CHIPS.map(k => [k, h("button", { class: "chip", style: `--c:${CATEGORIES[k].color}`, onclick: () => toggleType(k) }, icon(k), h("span", {}, CHIP_NAMES[k] || CATEGORIES[k].label), h("small", {}))]));
$("#chips").append(...chips.values());
function toggleType(k) {
  state.hidden.has(k) ? state.hidden.delete(k) : state.hidden.add(k);
  drawChips(); TRADES[k] ? drawGems() : drawPlaces(); drawAtlas();
  if (!state.view) render();
}
function drawChips() {
  for (const [k, b] of chips) {
    b.setAttribute("aria-pressed", String(!state.hidden.has(k)));
    b.querySelector("small").textContent = TRADES[k] || state.loading || state.failed ? "" : String(state.places.filter(p => p.category === k).length);
  }
  for (const n of farther()) chips.get(n.place.category).querySelector("small").textContent = `à ${formatDistance(n.away)}`;
  try { localStorage.setItem("sentiers-types", JSON.stringify([...state.hidden])); } catch { /* stockage refusé */ }
}

/* ---------- Panneau ---------- */
const sheet = $("#sheet"), panel = $("#panel");
function openSheet(open) { sheet.dataset.open = open; $("#grip").setAttribute("aria-expanded", open); panel.inert = !open && !wide.matches; }
const toggleSheet = open => { openSheet(open); map.easeTo({ padding: padding(), duration: 280 }); };
$("#grip").onclick = () => { if (!dragged) toggleSheet(sheet.dataset.open !== "true"); };
let from = null, dragged = false;
for (const zone of [$("#grip"), $("#tabs")]) {
  zone.addEventListener("pointerdown", e => { from = e.clientY; dragged = false; });
}
addEventListener("pointermove", e => {
  if (from == null) return;
  const d = e.clientY - from;
  if (Math.abs(d) > 8) dragged = true;
  if (dragged) { sheet.classList.add("dragging"); sheet.style.setProperty("--drag", `${sheet.dataset.open === "true" ? Math.max(0, d) : Math.min(0, d)}px`); }
});
const drop = e => {
  if (from == null) return;
  const d = e.clientY - from; from = null;
  sheet.classList.remove("dragging"); sheet.style.removeProperty("--drag");
  if (dragged && Math.abs(d) > 45) toggleSheet(d < 0);
};
addEventListener("pointerup", drop); addEventListener("pointercancel", drop);

document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { if (dragged) return; state.tab = b.dataset.tab; closeView(); if (["places", "hikes"].includes(state.tab) && map.getZoom() < 5) comeBack(); sheet.dataset.open === "true" || toggleSheet(true); });
function closeView() { state.view = null; ring.remove(); drawRoute(null); drawHikes(); drawGems(); render(); }
function show(...nodes) { panel.replaceChildren(...nodes.flat().filter(Boolean)); panel.scrollTop = 0; }
const notice = (title, text, ...more) => h("div", { class: "empty" }, h("b", {}, title), text, ...more);

function render() {
  document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === state.tab));
  $("#chips").hidden = state.tab === "gems";
  drawHint();
  if (state.tab === "notes") return renderNotes();
  if (state.tab === "gems") return renderGems();
  if (state.loading || (state.tab === "hikes" && state.hikesLoading)) return show(notice("Recherche en cours…", "Lieux et sentiers autour du centre de la carte."));
  state.tab === "places" ? renderPlaces() : renderHikes();
}
const retry = () => h("div", { class: "actions" }, h("button", { class: "second", onclick: () => scan() }, "Réessayer"));
const badge = k => h("span", { class: "badge", style: `--c:${CATEGORIES[k]?.color || "#14312b"}` }, icon(k));
const placeName = p => p.name || p.kind;

function placeRow(p) {
  return h("li", {}, h("button", { class: "row", onclick: () => openPlace(p) }, badge(p.category),
    h("span", {}, h("b", {}, placeName(p)), h("small", {}, p.name ? p.kind : "Sans nom sur la carte")),
    h("em", {}, formatDistance(distance(state.me || state.scanned || here(), p.point)))));
}
function renderPlaces() {
  if (state.failed) return show(notice("Les lieux n'ont pas pu être chargés.", "Vérifie ta connexion, puis réessaie.", retry()));
  const list = visiblePlaces(), more = farther().filter(n => !state.hidden.has(n.place.category));
  const beyond = more.length ? [h("p", { class: "count" }, "Pas dans cette zone, mais un peu plus loin :"), h("ul", { class: "rows" }, more.map(n => placeRow(n.place)))] : [];
  if (!list.length) return show(notice(state.places.length ? "Tous les types de lieux sont masqués." : "Aucun lieu insolite recensé ici.", state.places.length ? "Réactive-les en haut de la carte." : "Déplace la carte, puis touche « Chercher dans cette zone »."), ...beyond);
  show(h("p", { class: "count" }, `${list.length} ${list.length > 1 ? "lieux" : "lieu"} dans un rayon de ${state.radius / 1000} km, ${state.me ? "du plus proche de toi" : "du plus proche du centre"}`),
    h("ul", { class: "rows" }, (state.me ? [...list].sort((a, b) => distance(state.me, a.point) - distance(state.me, b.point)) : list).map(placeRow)), ...beyond);
}

const gemRow = (g, far) => h("li", {}, h("button", { class: "row", onclick: () => openPlace(g) }, badge(g.category), h("span", {}, h("b", {}, g.name), h("small", {}, g.kind)), typeof far === "string" && h("em", {}, far)));
function renderGems() {
  if (!state.gems.length) return show(notice("La carte des pierres n'a pas pu être chargée.", "Vérifie ta connexion, puis réessaie.", h("div", { class: "actions" }, h("button", { class: "second", onclick: fetchGems }, "Réessayer"))));
  const from = state.me || state.scanned || here(), list = listedGems().map(g => [distance(from, g.point), g]).sort((a, b) => a[0] - b[0]);
  const pick = h("select", { "aria-label": "Choisir une pierre", onchange: () => { state.stone = pick.value; drawGems(); renderGems(); seeWorld(); } },
    h("option", { value: "" }, `Toutes les pierres (${ofTrade().length})`), countStones(ofTrade()).map(([s, n]) => h("option", { value: s }, `${s[0].toUpperCase() + s.slice(1)} (${n})`)));
  pick.value = state.stone;
  const [, one, many] = TRADES[state.trade];
  show(h("div", { class: "trades", role: "group", "aria-label": "Type de lieu" }, Object.entries(TRADES).map(([k, [label]]) => h("button", { "aria-pressed": String(k === state.trade), onclick: () => { state.trade = k; state.stone = ""; drawGems(); renderGems(); seeWorld(); $(`.trades [aria-pressed="true"]`)?.focus(); } }, label))),
    h("div", { class: "gems" }, state.trade !== "labo" && pick, h("button", { class: "second", onclick: () => { openSheet(wide.matches); seeWorld(); } }, "Carte du monde")),
    h("p", { class: "count" }, `${list.length} ${list.length > 1 ? many : one}, ${state.me ? "du plus proche de toi" : "du plus proche de ta zone"}`),
    ofTrade().length ? h("ul", { class: "rows" }, list.map(([d, g]) => gemRow(g, formatDistance(d)))) : notice("Cette liste n'a pas pu être chargée.", "Vérifie ta connexion, puis réessaie.", h("div", { class: "actions" }, h("button", { class: "second", onclick: fetchGems }, "Réessayer"))));
}
/** Un téléphone montre une moitié du monde : on se place là où il y a le plus de lieux. */
function seeWorld() {
  const list = listedGems(), inView = lon => list.filter(g => Math.abs(g.point[0] - lon) < 75).length;
  const lon = [-90, -60, -30, 0, 20, 40, 60, 80, 100, 120].reduce((a, b) => inView(b) > inView(a) ? b : a);
  trip++; map.easeTo({ center: [lon, 8], zoom: wide.matches ? 1.4 : 0.8, pitch: 0, bearing: 0, padding: padding(), duration: 0 });
}
async function fetchGems() { try { state.gems = await loadGems(); drawGems(); } catch { state.gems = []; } if (state.tab === "gems" && !state.view) render(); }

async function fetchAtlas() {
  state.atlas = await loadAtlas();
  if (!state.atlas.length) return; // la recherche autour de soi fonctionne sans
  await ready;
  map.getSource("atlas").setData({ type: "FeatureCollection", features: state.atlas.map((p, n) => ({ type: "Feature", geometry: { type: "Point", coordinates: p.point }, properties: { n, icon: p.category, color: CATEGORIES[p.category].color, order: p.name ? 3 : 4 } })) });
  if (!state.loading && state.scanned) {
    state.places = withAtlas(state.places, state.scanned, state.radius); state.next = nearestByType(state.atlas, state.scanned);
    if (state.places.length) state.failed = false;
  }
  drawPlaces(); drawAtlas(); drawChips(); drawHint();
  if (state.tab === "places" && !state.view) render();
}

const LENGTHS = { all: ["Toutes", () => true], short: ["Moins de 5 km", m => m && m < 5000], half: ["5 à 12 km", m => m >= 5000 && m <= 12000], day: ["Plus de 12 km", m => !m || m > 12000] };
// Hors de France, la longueur n'est connue qu'à l'ouverture : pas de tri possible.
const measured = () => state.hikes.some(x => !x.source);
const listedHikes = () => measured() ? state.hikes.filter(x => LENGTHS[state.length][1](x.meters)) : state.hikes;
function renderHikes() {
  const add = h("button", { onclick: () => $("#gpx").click() }, "Importer un GPX");
  if (state.hikesFailed) return show(h("div", { class: "seg" }, add), notice("Les sentiers n'ont pas pu être chargés.", "Vérifie ta connexion, puis réessaie.", retry()));
  const list = listedHikes();
  show(h("div", { class: "seg" }, measured() && Object.entries(LENGTHS).map(([k, [label]]) => h("button", { "aria-pressed": String(state.length === k), onclick: () => { state.length = k; drawHikes(); render(); } }, label)), add),
    list.length ? h("ul", { class: "rows" }, list.map(x => h("li", {}, h("button", { class: "row", onclick: () => openHike(x) },
      h("span", { class: "blaze" + (x.meters ? "" : " long") }), h("span", {}, h("b", {}, x.name), h("small", {}, x.source ? x.theme : x.meters ? shape(x.lines) : "Grand itinéraire")), h("em", {}, x.meters ? formatDistance(x.meters) : "")))))
      : measured() ? notice("Aucun sentier de cette longueur ici.", "Change de longueur ou déplace la carte.") : notice("Aucun sentier balisé recensé ici.", "Déplace la carte, puis touche « Chercher dans cette zone »."));
}
function shape(lines) {
  if (lines.length > 1) return "Parcours en plusieurs tronçons";
  return distance(lines[0][0], lines[0].at(-1)) < 150 ? "Boucle" : "Aller simple";
}

async function refreshNotes() { try { state.notes = await store.all(); } catch { state.notes = []; } drawPlaces(); }
const photos = new Map();
const photoUrl = n => { if (!photos.has(n.id)) photos.set(n.id, URL.createObjectURL(n.photo)); return photos.get(n.id); };
function renderNotes() {
  show(h("div", { class: "actions", style: "margin-top:0" }, h("button", { class: "main", onclick: () => openFind() }, "Ajouter une trouvaille")),
    state.notes.length ? h("ul", { class: "rows" }, state.notes.map(n => h("li", {}, h("button", { class: "row", onclick: () => n.type === "hike" ? openHike(n) : openPlace(n) },
      n.photo ? h("img", { class: "badge", src: photoUrl(n), alt: "" }) : n.type === "hike" ? h("span", { class: "blaze" }) : badge(n.category),
      h("span", {}, h("b", {}, placeName(n)), h("small", {}, n.type === "hike" ? (n.offline ? "Disponible hors ligne" : "Randonnée") : n.kind)), h("em", {}, n.meters ? formatDistance(n.meters) : "")))))
      : notice("Ton carnet est vide.", "Touche l'étoile d'un lieu ou d'une randonnée pour le retrouver ici, même sans réseau."),
    h("p", { class: "empty" }, "Le carnet reste sur ce téléphone. Il disparaît si tu effaces les données de l'application."));
}

/* ---------- Fiches ---------- */
const saved = id => state.notes.some(n => n.id === id);
function star(id, item) {
  const b = h("button", { class: "round" + (saved(id) ? " on" : ""), "aria-label": "Garder dans le carnet", "aria-pressed": String(saved(id)) }, icon("star"));
  b.onclick = async () => {
    try {
      if (saved(id)) await store.remove(id); else { await store.save(item()); navigator.storage?.persist?.(); }
      await refreshNotes();
      b.classList.toggle("on", saved(id)); b.setAttribute("aria-pressed", saved(id));
      toast(saved(id) ? "Ajouté au carnet." : "Retiré du carnet.");
    } catch { toast("Le carnet n'a pas pu être modifié."); }
  };
  return b;
}
const head = (title, sub, right) => h("div", { class: "head" }, h("button", { class: "round", "aria-label": "Retour à la liste", onclick: closeView }, icon("back")), h("div", {}, h("h2", {}, title), h("small", {}, sub[0].toUpperCase() + sub.slice(1))), right);

/** Plusieurs repères sous le doigt, parfois à la même adresse : on propose la liste, du plus proche au plus éloigné. */
function openSeveral(list) {
  state.view = { type: "several" }; ring.setLngLat(list[0].point).addTo(map); drawRoute(null); drawHikes();
  show(head("Plusieurs lieux ici", `${list.length} ${TRADES[state.trade][2]}`), h("ul", { class: "rows" }, list.map(gemRow)));
  openSheet(true);
}
/** Les photos libres du lieu, avec leur auteur et leur licence ; rien si aucune ne montre vraiment ce type de lieu. */
async function showPhotos(p, box) {
  const mine = () => state.view?.id === p.id, credit = x => [x.by || "Auteur et licence sur Wikimedia Commons", x.licence === "Public domain" ? "domaine public" : x.licence].filter(Boolean).join(" · ");
  const add = x => {
    const small = h("small", {}, credit(x));
    // Service chargé : on redemande une fois, puis on tente l'original, puis on retire la photo.
    const next = [x.src, x.full].filter(Boolean), drop = e => { const img = e.target, src = next.shift(); if (src) return void setTimeout(() => { if (img.isConnected) img.src = src; }, 3000); img.closest("figure")?.remove(); box.hidden = !box.children.length; };
    box.append(h("figure", {}, h("a", { href: x.page, target: "_blank", rel: "noopener" }, h("img", { src: x.src, alt: x.title, onerror: drop })), h("figcaption", {}, h("b", {}, x.title), x.away >= 30 && h("span", {}, `Prise à ${formatDistance(x.away)}`), small)));
    box.hidden = false; box.parentNode.querySelector("div > .photo[src*=wikimedia]")?.remove();
    return small;
  };
  const file = p.file || state.atlas.find(q => q.file && q.category === p.category && q.name === p.name && distance(q.point, p.point) < 300)?.file;
  const linked = file && linkedPhoto(file, p), small = linked && add(linked);
  try {
    const around = (await photosAround(p)).filter(x => decodeURIComponent(x.page) !== (linked && decodeURIComponent(linked.page)));
    if (mine()) around.forEach(add);
    const c = linked && mine() && await creditOf(file);
    if (c) small.textContent = credit(c);
  } catch { /* service occupé ou pas de réseau : la fiche reste utile */ }
}
async function openPlace(p) {
  state.view = { type: "place", id: p.id }; ring.setLngLat(p.point).addTo(map); drawRoute(null); drawHikes();
  const find = p.type === "find", gem = !!TRADES[p.category] && !find, cat = CATEGORIES[p.category], extra = h("div"), pictures = h("div", { class: "photos", hidden: true });
  const away = state.me ? ` · à ${formatDistance(distance(state.me, p.point))}` : "";
  show(head(placeName(p), (p.name ? p.kind : "Sans nom sur la carte") + away, find ? null : star(p.id, () => ({ ...p, type: "place" }))),
    p.photo && h("img", { class: "photo", src: photoUrl(p), alt: `Photo de ${placeName(p)}` }),
    p.note && h("p", { class: "text" }, p.note),
    // Les boutons restent au-dessus de tout ce qui arrive plus tard : une photo ne doit jamais les déplacer sous le doigt.
    h("div", { class: "actions" },
      h("button", { class: "main", onclick: () => immerse(p.point, placeName(p)) }, "Vue immersive"),
      h("a", { class: "second", href: directions(p), target: "_blank", rel: "noopener" }, "Y aller")),
    pictures, extra,
    cat?.warning && h("p", { class: "warn" }, cat.warning),
    h("div", { class: "actions" },
      gem && h("button", { class: "second", onclick: () => { state.tab = "places"; closeView(); goTo(p.point, 12); scan(p.point); } }, "Lieux et sentiers autour"),
      p.site && h("a", { class: "second", href: p.site, target: "_blank", rel: "noopener" }, "Site du laboratoire"),
      p.link && h("a", { class: "second", href: p.link, target: "_blank", rel: "noopener" }, "Fiche géologique officielle"),
      !find && p.name && p.category !== "labo" && h("a", { class: "second", href: searchPhotos(p), target: "_blank", rel: "noopener" }, "Plus de photos"),
      find && h("button", { class: "second", onclick: async () => { if (!confirm(`Supprimer « ${placeName(p)} » et sa photo ?`)) return; await store.remove(p.id); photos.delete(p.id); await refreshNotes(); closeView(); } }, "Supprimer")),
    h("p", { class: "empty" }, find ? "Ta trouvaille, visible sur ce téléphone seulement." : gem ? `${p.category === "labo" ? `Adresse vérifiée en ligne en décembre 2026.${p.about ? ` Repère approximatif : ${p.about === "rue" ? "la rue" : "le quartier"}, « Y aller » cherche l'adresse exacte.` : ""}` : p.category === "taille" ? "Le repère marque la ville, pas un atelier précis." : p.area ? "Le repère marque la localité, pas un puits précis. Pierres données à titre indicatif ; l'extraction peut y être arrêtée." : "Mine recensée par Wikidata ; elle peut être fermée."} Position : ${p.source || "Wikidata"}. ${p.point[1].toFixed(3)}, ${p.point[0].toFixed(3)}` : `Source : ${p.source || (p.link ? "inventaire national du patrimoine géologique" : "IGN, BD TOPO")}. ${p.point[1].toFixed(5)}, ${p.point[0].toFixed(5)}`));
  openSheet(true); goTo(p.point, gem ? (p.area ? 11.5 : 13.5) : 15);
  if (find) return;
  if (!["taille", "labo"].includes(p.category)) showPhotos(p, pictures);
  try {
    const w = await wikipedia(p);
    if (!w || state.view?.id !== p.id) return;
    extra.append(...[w.image && pictures.hidden && h("img", { class: "photo", src: w.image, alt: w.title, onerror: e => e.target.remove() }),
      h("p", { class: "text" }, w.text + " ", h("a", { href: w.url, target: "_blank", rel: "noopener" }, w.lang === "en" ? "Lire sur Wikipédia (en anglais)" : "Lire sur Wikipédia"))].filter(Boolean));
  } catch { /* pas de réseau : la fiche reste utile sans l'article */ }
}

async function openHike(hike) {
  const view = state.view = { type: "hike", id: hike.id }, mine = () => state.view === view;
  const right = star(hike.id, () => ({ id: hike.id, type: "hike", name: hike.name, source: hike.source, theme: hike.theme, lines: hike.lines, meters: hike.meters, offline: hike.offline }));
  const body = h("div", {}, h("p", { class: "empty" }, "Chargement du tracé…"));
  right.disabled = !hike.lines; ring.remove();
  show(head(hike.name, hike.theme || "Randonnée pédestre", right), body); openSheet(true); drawHikes();
  try { hike.lines ||= await hikeLines(hike.id); hike.meters ||= totalLength(hike.lines); }
  catch { if (mine()) body.replaceChildren(notice("Le tracé n'a pas pu être chargé.", "Vérifie ta connexion, puis rouvre la fiche.")); return; }
  if (!mine()) return;
  right.disabled = false; drawRoute(hike.lines); fit(hike.lines);
  const stats = h("dl", { class: "stats" }), chart = h("div", { class: "profile" });
  const set = values => stats.replaceChildren(...values.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v))));
  set([["Distance", formatDistance(hike.meters)], ["Montée", "…"], ["Descente", "…"], ["Marche", "…"]]);
  const keep = h("button", { class: "second", onclick: () => keepOffline(hike, keep) }, hike.offline ? "Actualiser la carte hors ligne" : "Garder hors ligne");
  const longest = hike.lines.reduce((a, b) => b.length > a.length ? b : a);
  body.replaceChildren(stats, chart,
    h("div", { class: "actions" }, h("button", { class: "main", onclick: () => immerse(longest[0], hike.name, hike.lines) }, "Vue immersive"), h("button", { class: "second", onclick: () => fly(hike) }, "Survoler"), keep, h("a", { class: "second", href: directions({ point: longest[0] }), target: "_blank", rel: "noopener" }, "Aller au départ")),
    h("p", { class: "empty" }, `${shape(hike.lines)}. Durée estimée sans les pauses. ${hike.imported ? "Tracé importé." : hike.source ? "Tracé © OpenStreetMap, par Waymarked Trails." : "Tracé IGN."}${FERRATA.test(hike.name) ? " Passage équipé : matériel de via ferrata obligatoire." : ""} Vérifie la météo et les arrêtés locaux avant de partir.`));
  try {
    const p = await profileOf(hike.lines);
    if (!mine()) return;
    set([["Distance", formatDistance(p.total)], ["Montée", `${Math.round(p.up / 5) * 5} m`], ["Descente", `${Math.round(p.down / 5) * 5} m`], ["Marche", formatHours(p.hours)]]);
    drawProfile(chart, p);
  } catch { if (mine()) set([["Distance", formatDistance(hike.meters)]]); }
}

function drawProfile(box, p) {
  const W = 600, H = 110, lo = p.min, span = Math.max(p.max - lo, 60), x = d => d / p.total * W, y = e => H - 6 - (e - lo) / span * (H - 16);
  const every = Math.max(1, Math.floor(p.points.length / 300)), parts = [];
  p.points.forEach((q, i, a) => {
    const first = !i || a[i - 1].line !== q.line, last = a[i + 1]?.line !== q.line;
    if (first) parts.push([]);
    if (first || last || i % every === 0) parts.at(-1).push(q);
  });
  const paths = parts.map(part => part.map(q => `${x(q.d).toFixed(1)} ${y(q.e).toFixed(1)}`).join("L"));
  const area = parts.map((part, i) => `M${x(part[0].d).toFixed(1)} ${H}L${paths[i]}L${x(part.at(-1).d).toFixed(1)} ${H}Z`).join("");
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img"><path d="${area}" fill="#dfe5d3"/><path d="M${paths.join("M")}" fill="none" stroke="#14312b" stroke-width="2.5" vector-effect="non-scaling-stroke"/><path class="at" stroke="#c42f26" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  box.firstChild.setAttribute("aria-label", `Profil : altitude de ${Math.round(p.min)} à ${Math.round(p.max)} mètres`);
  const left = h("span"), right = h("span"), out = h("output", {}, left, right); box.append(out);
  const rest = () => { left.textContent = `Point bas ${Math.round(p.min)} m`; right.textContent = `Point haut ${Math.round(p.max)} m`; };
  rest();
  box.onpointermove = e => {
    const r = box.firstChild.getBoundingClientRect(), d = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * p.total;
    const q = p.points.reduce((a, b) => Math.abs(b.d - d) < Math.abs(a.d - d) ? b : a);
    box.querySelector(".at").setAttribute("d", `M${x(q.d)} 0V${H}`);
    left.textContent = `À ${formatDistance(q.d)}`; right.textContent = `Altitude ${Math.round(q.e)} m`;
    cursor.setLngLat(q.point).addTo(map);
  };
  box.onpointerdown = box.onpointermove;
}

/* ---------- Survol 3D ---------- */
let stopFlight = null;
function fly(hike) {
  const line = hike.lines.reduce((a, b) => totalLength([b]) > totalLength([a]) ? b : a), path = resample(line, 20), total = path.at(-1).d;
  const time = Math.min(90, Math.max(18, total / 1000 * 6)) * 1000, back = { center: here(), padding: padding(), zoom: map.getZoom(), pitch: map.getPitch(), bearing: map.getBearing() };
  const at = d => { const f = Math.min(1, Math.max(0, d / total)) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), t = f - i, a = path[i].point, b = path[i + 1].point; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const look = Math.min(600, total / 4), aim = d => bearing(at(Math.max(0, d - look / 3)), at(Math.min(total, d + look)));
  if (!state.relief) toggleRelief();
  trip++;
  let frame, heading = aim(0), begun = null, last = 0, stopped = false;
  const label = $("#flight span");
  document.body.classList.add("flying"); $("#flight").hidden = false; label.textContent = "Départ";
  stopFlight = () => { if (stopped) return; stopped = true; cancelAnimationFrame(frame); stopFlight = null; document.body.classList.remove("flying"); $("#flight").hidden = true; cursor.remove(); map.easeTo({ ...back, duration: 1200 }); };
  const step = now => {
    if (stopped) return;
    begun ??= now;
    const d = Math.min(1, (now - begun) / time) * total, dt = Math.min(100, now - (last || now)); last = now;
    const turn = ((aim(d) - heading + 540) % 360) - 180; heading += turn * (1 - Math.exp(-dt / 900));
    map.jumpTo({ center: at(d), bearing: heading, pitch: 58, zoom: 14.7 });
    cursor.setLngLat(at(d)).addTo(map); label.textContent = `${formatDistance(d)} sur ${formatDistance(total)}`;
    d < total ? frame = requestAnimationFrame(step) : setTimeout(() => stopFlight?.(), 1500);
  };
  map.flyTo({ center: path[0].point, padding: { top: 0, bottom: 0, left: 0, right: 0 }, zoom: 14.7, pitch: 58, bearing: heading, duration: 2000 });
  map.once("moveend", () => { if (!stopped) frame = requestAnimationFrame(step); });
}
$("#flight button").onclick = () => stopFlight?.();
for (const e of ["mousedown", "touchstart", "wheel"]) $("#map").addEventListener(e, () => stopFlight?.(), { passive: true });

/* ---------- Vue immersive ---------- */
let world = null, building = null;
const sceneBox = $("#scene");
function leaveScene() {
  building?.abort(); building = null; world?.close(); world = null;
  sceneBox.hidden = true; sceneBox.querySelector("canvas")?.remove();
}
async function immerse(center, title, route) {
  leaveScene();
  const job = building = new AbortController(), bar = sceneBox.querySelector("progress"), load = $("#scene-load"), foot = sceneBox.querySelector("footer"), info = $("#scene-info"), canvas = h("canvas");
  sceneBox.hidden = false; sceneBox.prepend(canvas); sceneBox.querySelector("h2").textContent = title; load.hidden = false; foot.hidden = info.hidden = true; bar.value = 0;
  sceneBox.focus();
  try {
    const { openScene } = await import("./immersion.js");
    const near = [...visiblePlaces(), ...state.notes.filter(n => n.type === "find")].filter(p => distance(p.point, center) < SIZE);
    const made = await openScene({
      canvas, center, route, places: near, colorOf: p => CATEGORIES[p.category]?.color || "#14312b", signal: job.signal, progress: v => { bar.value = v; },
      onEdge: v => { $("#scene-next").hidden = !v; }, onPick: p => { info.hidden = false; info.textContent = p.name ? `${p.name} · ${p.kind}` : p.kind; }
    });
    if (job.signal.aborted) return made.close();
    world = made; load.hidden = true; foot.hidden = false;
    let walking = false, moving = false;
    const walk = $("#scene-walk"), move = $("#scene-move"), small = foot.querySelector("small");
    const paint = () => { walk.textContent = walking ? "Vue d'en haut" : "Marcher"; move.hidden = !walking; move.textContent = moving ? "S'arrêter" : "Avancer"; small.textContent = made.credit + " · " + (walking ? "Glisse pour regarder autour de toi" : "Déplace à un doigt, tourne et zoome à deux doigts"); };
    walk.onclick = () => { walking = !walking; moving = false; made.walk(walking); paint(); };
    move.onclick = () => { moving = !moving; made.move(moving); paint(); };
    $("#scene-next").onclick = () => immerse(made.here(), title, route);
    $("#scene-next").hidden = true; paint();
  } catch (e) {
    if (job.signal.aborted) return;
    console.warn(e); leaveScene(); toast(navigator.onLine ? "Le paysage 3D n'a pas pu être construit ici. Réessaie dans un instant." : "La vue immersive a besoin de réseau pour un nouveau lieu.");
  }
}
$("#scene-close").append(icon("close")); $("#scene-close").onclick = leaveScene;
$("#immerse").append(icon("tree")); $("#immerse").onclick = () => immerse(here(), "Milieu de la carte", state.route);
addEventListener("keydown", e => { if (e.key === "Escape" && !sceneBox.hidden) leaveScene(); });

/* ---------- Hors ligne ---------- */
async function keepOffline(hike, button) {
  if (!("caches" in window)) return toast("Ce navigateur ne permet pas de garder la carte.");
  const fill = (u, t) => u.replace("{z}", t.z).replace("{x}", t.x).replace("{y}", t.y);
  const base = state.base === "plan" ? PLAN : PHOTO;
  const urls = [...tilesAlong(hike.lines, [11, 12, 13, 14, 15, 16]).map(t => fill(base, t)), ...tilesAlong(hike.lines, [10, 11, 12, 13]).map(t => fill(DEM, t))];
  if (urls.length > 1500) return toast("Parcours trop long pour être gardé d'un seul bloc.");
  button.disabled = true;
  let done = 0, failed = 0; const queue = [...urls];
  try {
    const cache = await caches.open("sentiers-gardes");
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let u; (u = queue.pop());) {
        try { if (!await cache.match(u)) { const r = await fetch(u); if (!r.ok) throw r; await cache.put(u, r); } } catch { failed++; }
        button.textContent = `Téléchargement ${Math.round(++done / urls.length * 100)} %`;
      }
    }));
    if (failed > urls.length * 0.05) throw new Error("incomplet");
    hike.offline = true;
    await store.save({ id: hike.id, type: "hike", name: hike.name, source: hike.source, theme: hike.theme, lines: hike.lines, meters: hike.meters, offline: true });
    navigator.storage?.persist?.(); await refreshNotes();
    button.textContent = "Disponible hors ligne"; toast(`Carte gardée avec le fond ${state.base === "plan" ? "plan" : "photo"}, et parcours ajouté au carnet.`);
  } catch { button.textContent = "Reprendre le téléchargement"; button.disabled = false; toast("Téléchargement incomplet. Les morceaux reçus sont gardés."); }
}

/* ---------- Trouvailles et GPX ---------- */
async function shrink(file) {
  const i = await createImageBitmap(file), k = Math.min(1, 1400 / Math.max(i.width, i.height)), c = document.createElement("canvas");
  c.width = i.width * k; c.height = i.height * k; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
  return new Promise((ok, ko) => c.toBlob(b => b ? ok(b) : ko(new Error("photo")), "image/jpeg", 0.85));
}
function openFind(chosen) {
  const point = chosen || (state.me && distance(state.me, here()) < 300 ? state.me : here()), form = $("#find form");
  const name = h("input", { name: "name", required: true, maxlength: "80", autocomplete: "off" }), photo = h("input", { type: "file", accept: "image/*" }), note = h("textarea", { rows: 3, maxlength: "1000" });
  form.replaceChildren(h("h2", {}, "Ajouter une trouvaille"), h("p", {}, chosen ? "Elle sera placée à l'endroit touché." : point === state.me ? "Elle sera placée à ta position." : "Elle sera placée au milieu de la carte visible. Pour choisir l'endroit, fais un appui long sur la carte."),
    h("label", {}, "Nom", name), h("label", {}, "Photo", photo), h("label", {}, "Note", note),
    h("div", { class: "actions" }, h("button", { class: "second", type: "button", onclick: () => $("#find").close() }, "Annuler"), h("button", { class: "main" }, "Enregistrer")));
  form.onsubmit = async e => {
    e.preventDefault();
    if (!name.value.trim()) return name.focus();
    try {
      const n = { id: `find/${crypto.randomUUID()}`, type: "find", category: "perso", kind: "Ma trouvaille", name: name.value.trim(), note: note.value.trim(), point, link: "" };
      if (photo.files[0]) n.photo = await shrink(photo.files[0]);
      await store.save(n); navigator.storage?.persist?.(); await refreshNotes(); $("#find").close(); openPlace(n); toast("Trouvaille enregistrée.");
    } catch { toast("La trouvaille n'a pas pu être enregistrée. Essaie sans la photo."); }
  };
  $("#find").showModal();
}
$("#gpx").onchange = async e => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  try { const g = parseGpx(await file.text()); state.tab = "hikes"; render(); openHike({ id: `gpx/${crypto.randomUUID()}`, name: g.name || file.name.replace(/\.gpx$/i, ""), lines: g.lines.map(l => l.map(p => p.slice(0, 2))), meters: totalLength(g.lines), theme: "Parcours importé", imported: true }); }
  catch (x) { toast(/GPX/.test(x.message) ? x.message : "Ce fichier n'a pas pu être lu."); }
};

/* ---------- Boutons de la carte ---------- */
$("#search button").append(icon("search")); $("#layer").append(icon("layers")); $("#locate").append(icon("locate"));
function toggleRelief() {
  state.relief = !state.relief;
  map.setTerrain(state.relief ? { source: "dem", exaggeration: EXAGGERATION } : null);
  map.easeTo({ pitch: state.relief ? 62 : 0, bearing: state.relief ? map.getBearing() : 0, duration: 700 });
  $("#relief").setAttribute("aria-pressed", state.relief);
}
$("#relief").onclick = toggleRelief;
$("#layer").onclick = () => {
  state.base = state.base === "photo" ? "plan" : "photo";
  for (const [id, on] of [["world", state.base === "photo"], ...IGN_AREAS.map((_, i) => [`photo${i}`, state.base === "photo"]), ["plan", state.base === "plan"], ["shade", state.base === "plan"]]) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  toast(state.base === "plan" ? "Plan IGN" : "Photo aérienne");
};
const position = () => new Promise((ok, ko) => navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => ok([p.coords.longitude, p.coords.latitude]), ko, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }) : ko(new Error("absent")));
async function locate() {
  $("#locate").classList.add("on");
  try {
    state.me = await position(); meMarker.setLngLat(state.me).addTo(map); goTo(state.me, 13.5);
    if (!state.scanned || distance(state.scanned, state.me) > RADIUS * 0.6) scan(state.me); else if (!state.view) render();
    return true;
  } catch (e) { toast(e.code === 1 ? "Position refusée. Autorise-la dans les réglages du téléphone, ou cherche une commune." : "Position introuvable. Cherche une commune à la place."); return false; }
  finally { $("#locate").classList.remove("on"); }
}
$("#locate").onclick = locate;

const results = $("#results");
$("#search").onsubmit = async e => {
  e.preventDefault();
  const q = $("#q").value.trim();
  if (q.length < 3) return;
  results.hidden = false; results.replaceChildren(h("li", {}, h("p", {}, "Recherche…")));
  try {
    const stone = countStones(ofTrade("pierre")).find(([s]) => plain(s) === plain(q) || plain(s) === plain(q).replace(/s$/, ""));
    if (stone) { results.hidden = true; $("#q").blur(); state.trade = "pierre"; state.stone = stone[0]; state.tab = "gems"; closeView(); drawGems(); toggleSheet(true); return seeWorld(); }
    const found = await searchPlace(q);
    results.replaceChildren(...(found.length ? found.map(f => h("li", {}, h("button", { onclick: () => { results.hidden = true; $("#q").value = f.name; $("#q").blur(); closeView(); goTo(f.point, 13.5); scan(f.point); } }, f.name, h("small", {}, f.detail)))) : [h("li", {}, h("p", {}, "Aucun lieu trouvé."))]));
  } catch { results.replaceChildren(h("li", {}, h("p", {}, "La recherche ne répond pas. Réessaie dans un instant."))); }
};
map.on("movestart", e => { if (e.originalEvent) results.hidden = true; });
$("#q").oninput = () => { if (!$("#q").value) results.hidden = true; };

/** Bouton retour d'Android : ferme ce qui est ouvert, du plus haut au plus bas. Faux s'il n'y a rien à fermer. */
window.sentiersRetour = () => {
  if ($("#find").open) $("#find").close();
  else if ($("#welcome").open) return false;
  else if (!sceneBox.hidden) leaveScene();
  else if (stopFlight) stopFlight();
  else if (!results.hidden) results.hidden = true;
  else if (state.view) closeView();
  else if (sheet.dataset.open === "true" && !wide.matches) toggleSheet(false);
  else return false;
  return true;
};

/* ---------- Démarrage ---------- */
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
$("#welcome").querySelectorAll("[data-go]").forEach(b => b.onclick = async () => { firstVisit = false; keepView(); $("#welcome").close(); if (b.dataset.go !== "me" || !await locate()) scan(); });
$("#welcome").oncancel = () => { firstVisit = false; keepView(); scan(); };
openSheet(wide.matches);
map.setPadding(padding());
wide.addEventListener("change", () => { openSheet(sheet.dataset.open === "true"); map.setPadding(padding()); });
render();
fetchGems(); fetchAtlas();
refreshNotes().then(() => { if (!state.view) render(); });
if (firstVisit) $("#welcome").showModal(); else scan();
