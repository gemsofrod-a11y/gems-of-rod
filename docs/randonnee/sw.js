// Hors ligne : l'application, les cartes déjà vues et les parcours gardés.
const APP = "sentiers-app-v16", SEEN = "sentiers-vus", KEPT = "sentiers-gardes", SCENES = "sentiers-paysages", MAX = 1500;
const FILES = ["./", "app.css", "icon.svg", "manifest.webmanifest", "js/app.js", "js/geo.js", "js/icons.js", "js/sources.js", "js/planet.js", "js/photos.js", "data/pierres.json", "data/metiers.json", "data/france.json", "data/monde.json", "js/store.js", "js/terrain.js", "js/scene-data.js", "js/world.js", "js/mvt.js", "js/immersion.js", "vendor/three/three.min.js",
  "vendor/maplibre-gl.css", "vendor/maplibre-gl.mjs", "vendor/maplibre-gl-worker.mjs",
  "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-condensed-latin-600-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("sentiers-app-") && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim())));

let writes = 0;
async function remember(request, response) {
  const c = await caches.open(SEEN);
  await c.put(request, response);
  if (++writes % 100 === 0) { const keys = await c.keys(); await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX)).map(k => c.delete(k))); }
}
/** Les paysages 3D sont lourds : on garde les huit derniers (cinq images chacun). */
async function rememberScene(request, response) {
  const c = await caches.open(SCENES); await c.put(request, response);
  const keys = await c.keys(); await Promise.all(keys.slice(0, Math.max(0, keys.length - 40)).map(k => c.delete(k)));
}
const saved = async request => await (await caches.open(KEPT)).match(request) || await (await caches.open(SEEN)).match(request);
const isTile = u => ["tiles.mapterhorn.com", "basemap.nationalmap.gov"].includes(u.host) || (u.host === "tiles.openfreemap.org" && u.pathname.endsWith(".pbf")) || (u.host === "data.geopf.fr" && /^\/(wmts|tms)/.test(u.pathname));
const isScene = u => u.host === "data.geopf.fr" && u.pathname.startsWith("/wms-r");
const isData = u => (u.host === "data.geopf.fr" && u.pathname.startsWith("/wfs")) || ["fr.wikipedia.org", "en.wikipedia.org", "commons.wikimedia.org", "query.wikidata.org", "hiking.waymarkedtrails.org", "tiles.openfreemap.org"].includes(u.host);

self.addEventListener("fetch", e => {
  const { request } = e, u = new URL(request.url);
  if (request.method !== "GET") return;
  const store = r => { if (r.ok) e.waitUntil(remember(request, r.clone()).catch(() => {})); return r; };
  if (isTile(u)) e.respondWith(saved(request).then(r => r || fetch(request).then(store)));
  else if (isScene(u)) e.respondWith(caches.open(SCENES).then(c => c.match(request)).then(r => r || fetch(request).then(r => { if (r.ok) e.waitUntil(rememberScene(request, r.clone()).catch(() => {})); return r; })));
  else if (isData(u)) e.respondWith(fetch(request).then(store).catch(async err => { const r = await saved(request); if (r) return r; throw err; }));
  else if (u.href.startsWith(self.registration.scope)) e.respondWith(
    fetch(request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(APP).then(c => c.put(request, copy))); } return r; })
      .catch(async err => { const r = await caches.match(request, { ignoreSearch: true }); if (r) return r; throw err; }));
});
