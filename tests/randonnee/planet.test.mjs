import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { countStones, directions, family, fromMercator, loadGems, nearestByType, pointOf, routeLines, toAtlas, toMercator, toWorldHikes, toWorldPlaces, toWorldResults } from "../../docs/randonnee/js/planet.js";
import { CATEGORIES, mergePlaces, rankResults } from "../../docs/randonnee/js/sources.js";
import { totalLength } from "../../docs/randonnee/js/geo.js";

const wd = q => `http://www.wikidata.org/entity/${q}`;
test("lit les coordonnées de Wikidata", () => {
  assert.deepEqual(pointOf("Point(-109.55 38.6)"), [-109.55, 38.6]);
  assert.deepEqual(pointOf("Point(1.0E-4 -5)"), [0.0001, -5]);
});
test("classe les lieux du monde, retire les fiches sans nom et les doublons", () => {
  const row = (i, iLabel, p, ks, more = {}) => ({ i: wd(i), iLabel, p, ks: ks.map(wd).join(" "), ...more });
  const out = toWorldPlaces([
    row("Q1", "delicate Arch", "Point(-109.5 38.7)", ["Q631305", "Q954501"], { en: "https://en.wikipedia.org/wiki/Delicate_Arch" }),
    row("Q2", "Delicate Arch", "Point(-109.5 38.701)", ["Q954501"]),
    row("Q3", "Q3", "Point(-109.5 38.7)", ["Q34038"]), row("Q4", "Rien", "Point(0 0)", ["Q5"])
  ]);
  assert.equal(out.length, 1);
  assert.deepEqual([out[0].name, out[0].category, out[0].kind, out[0].wiki], ["Delicate Arch", "geologie", "Arche naturelle", { lang: "en", title: "Delicate Arch" }]);
});
test("projection aller et retour", () => {
  const [lon, lat] = fromMercator(toMercator([12.3, 46.61]));
  assert.ok(Math.abs(lon - 12.3) < 1e-9 && Math.abs(lat - 46.61) < 1e-9);
});
test("assemble un itinéraire et ne compte pas le retour", () => {
  const way = (a, b) => ({ route_type: "base", geometry: { type: "LineString", coordinates: [toMercator(a), toMercator(b)] } });
  const lines = routeLines({ main: [{ ways: [way([0, 0], [0, 0.01]), way([0, 0.01], [0, 0.02])] }, { route_type: "split", forward: [way([0, 0.02], [0, 0.03])], backward: [way([0.01, 0.03], [0.01, 0.02])] }] });
  assert.equal(lines.length, 1);
  assert.ok(Math.abs(totalLength(lines) - 3336) < 15);
});
test("signale les via ferrata et écarte les sentiers sans nom ni numéro", () => {
  const out = toWorldHikes([{ id: 1, name: null, ref: "101", group: "AL2" }, { id: 2, name: "Via ferrata Merlone", group: "LOC" }, { id: 3 }]);
  assert.deepEqual(out.map(x => [x.id, x.name, x.theme]), [["osm-2", "Via ferrata Merlone", "Via ferrata ou passage équipé"], ["osm-1", "Sentier 101", "Sentier balisé"]]);
});
test("recherche : la grande ville passe avant le hameau français du même nom", () => {
  const world = toWorldResults([{ iLabel: "Rome", iDescription: "capitale de l'Italie", c: "Point(12.48 41.89)", n: "0", links: "300" }, { iLabel: "Rome", c: "Point(12.49 41.9)", n: "1", links: "2" }]);
  assert.equal(world.length, 1);
  assert.deepEqual(rankResults("rome", [{ name: "Rome", point: [1, 46], detail: "" }], world).map(r => r.point[0]), [12.48, 1]);
  assert.deepEqual(rankResults("vogüé", [{ name: "Vogüé", point: [4.41, 44.55] }], [{ name: "Vogüé", point: [4.42, 44.55], known: 20 }]).length, 1);
});
test("fusionne les deux côtés de la frontière sans doublon", () => {
  const a = { category: "eau", name: "Cascade du Rouget", point: [6.7, 46] };
  assert.equal(mergePlaces([a], [{ ...a, point: [6.705, 46] }, { category: "eau", name: "Autre", point: [6.9, 46] }]).length, 2);
});
test("fichier des pierres : complet, sans doublon, sans « semi-précieuse »", async () => {
  const text = await readFile(new URL("../../docs/randonnee/data/pierres.json", import.meta.url), "utf8"), gems = JSON.parse(text);
  assert.ok(gems.length > 180);
  assert.equal(new Set(gems.map(g => g.id)).size, gems.length);
  for (const g of gems) assert.ok(g.name && g.country && g.stones.length && Math.abs(g.point[0]) <= 180 && Math.abs(g.point[1]) <= 90, g.id);
  assert.ok(!/semi-pr/i.test(text));
  const n = new Map(countStones(gems)); assert.ok(n.get("saphir") > 20 && n.get("grenat") > 10);
  assert.equal(family("grenat démantoïde"), "grenat"); assert.ok(CATEGORIES.pierre.warning);
});

test("centres de taille et laboratoires : complets, sans doublon", async () => {
  const list = JSON.parse(await readFile(new URL("../../docs/randonnee/data/metiers.json", import.meta.url), "utf8"));
  assert.equal(new Set(list.map(x => x.id)).size, list.length);
  for (const x of list) {
    assert.ok(x.name && x.country && x.note && CATEGORIES[x.category].warning, x.id);
    assert.ok(Math.abs(x.point[0]) <= 180 && Math.abs(x.point[1]) <= 90, x.id);
    assert.equal(x.category === "taille", x.stones.length > 0, x.id);
    if (x.site) assert.match(x.site, /^https:\/\//);
    assert.doesNotMatch(x.note, /semi-pr/i);
  }
  assert.ok(list.filter(x => x.category === "taille").length >= 20 && list.filter(x => x.category === "labo").length >= 20);
});

test("les lieux d'extraction restent affichés si le fichier des métiers manque", async t => {
  const mine = { id: "a", name: "Mine", country: "France", stones: ["saphir"], point: [1, 45] };
  t.mock.method(globalThis, "fetch", async url => String(url).includes("metiers") ? { ok: false, status: 404 } : { ok: true, json: async () => [mine] });
  assert.deepEqual((await loadGems()).map(g => [g.id, g.category]), [["a", "pierre"]]);
});
test("« Y aller » cherche un laboratoire par son nom et son adresse, un lieu par ses coordonnées", () => {
  const to = p => new URL(directions(p)).searchParams.get("destination");
  assert.equal(to({ point: [2.5, 45] }), "45.000000,2.500000");
  assert.equal(to({ category: "taille", name: "Ville", point: [2.5, 45] }), "45.000000,2.500000");
  assert.equal(to({ category: "labo", name: "Labo (ex-X)", note: "1 rue A & B, 2e et 3e étages (sur rendez-vous)", country: "France", point: [2.5, 45] }), "Labo, 1 rue A & B, France");
});

const atlas = async f => toAtlas(JSON.parse(await readFile(new URL(`../../docs/randonnee/data/${f}.json`, import.meta.url))));
test("l'atlas contient tous les types de lieux, bien placés, en France et dans le monde", async () => {
  const france = await atlas("france"), world = await atlas("monde"), types = Object.keys(CATEGORIES).filter(k => !["pierre", "taille", "labo"].includes(k));
  assert.ok(france.length > 60000 && world.length > 20000);
  for (const k of types) assert.ok(france.some(p => p.category === k), k);
  for (const p of [...france, ...world]) assert.ok(types.includes(p.category) && p.kind && Math.abs(p.point[0]) <= 180 && Math.abs(p.point[1]) <= 90, JSON.stringify(p));
  assert.ok(!france.some(p => p.kind === "Crématorium"));
  assert.ok(france.filter(p => p.category === "eau").length > 7000);
  assert.ok(world.every(p => p.wiki?.title) && france.filter(p => p.link).every(p => /inpg\/[A-Z0-9]+$/.test(p.link)));
});
test("donne la cascade la plus proche quand la zone n'en a pas", async () => {
  const france = await atlas("france");
  for (const [where, km] of [[[-0.009, 42.695], 1], [[-1.68, 48.11], 30], [[1.26, 45.83], 30]]) assert.ok(nearestByType(france, where).get("eau").away < km * 1000);
  assert.equal(nearestByType(france, [-100, 40]).size, 0);
});
