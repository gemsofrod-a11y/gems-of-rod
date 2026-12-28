import test from "node:test";
import assert from "node:assert/strict";
import * as g from "../../docs/randonnee/js/geo.js";
import * as s from "../../docs/randonnee/js/sources.js";
const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≉ ${b}`);

test("distance et cap", () => {
  near(g.distance([2.3522, 48.8566], [4.8357, 45.764]), 391500, 1500); // Paris-Lyon
  near(g.bearing([0, 0], [1, 0]), 90, 0.01);
});
test("destination", () => { const a = [6, 45], b = g.destination(a, 60, 1000); near(g.distance(a, b), 1000, 5); near(g.bearing(a, b), 60, 0.5); });
test("rééchantillonnage : extrémités conservées, pas régulier", () => {
  const r = g.resample([[6, 45], [6, 45.01], [6.01, 45.01]], 100);
  assert.deepEqual(r[0].point, [6, 45]);
  near(r.at(-1).point[0], 6.01, 1e-9);
  near(r[1].d, 100, 5);
});
test("dénivelé : ignore le bruit, additionne les montées", () => {
  assert.deepEqual(g.climb([100, 102, 99, 101]), { up: 0, down: 0 });
  assert.deepEqual(g.climb([100, 200, 150, 250, NaN]), { up: 200, down: 50 });
});
test("durée DIN 33466", () => near(g.walkingHours(12000, 600, 600), 3.2 + 1.5, 1e-9));
test("assemblage des tronçons, inversés ou non, et trous", () => {
  const a = [[6, 45], [6.001, 45]], b = [[6.002, 45], [6.001, 45]], far = [[6.1, 45], [6.2, 45]];
  assert.deepEqual(g.chain([a, b]), [[[6, 45], [6.001, 45], [6.002, 45]]]);
  assert.deepEqual(g.chain([a.slice().reverse(), b]), [[[6.002, 45], [6.001, 45], [6, 45]]]);
  assert.equal(g.chain([a, far]).length, 2);
  assert.equal(g.chain([a, [[6.002, 45], [6.003, 45]], b])[0].length, 4); // en désordre
});
test("GPX : trace, altitude, attributs inversés, CDATA", () => {
  const r = g.parseGpx(`<gpx><wpt lat="1" lon="1"><name>Parking</name></wpt><trk><name><![CDATA[Lac & crêtes]]></name><trkseg>
    <trkpt lat="45" lon="6"><ele>1000</ele></trkpt><trkpt lon='6.01' lat='45.01'/></trkseg></trk></gpx>`);
  assert.equal(r.name, "Lac & crêtes");
  assert.deepEqual(r.lines, [[[6, 45, 1000], [6.01, 45.01]]]);
  assert.throws(() => g.parseGpx("<gpx/>"), /aucun tracé/);
});
test("tuiles", () => {
  const t = g.tileAt([6.8652, 45.8326], 12);
  assert.deepEqual([Math.floor(t.x), Math.floor(t.y)], [2126, 1459]);
  const all = g.tilesAlong([[[6.86, 45.83], [6.87, 45.84]]], [12, 13]);
  assert.ok(all.length >= 4 && all.length < 40);
});
test("formats", () => {
  assert.equal(g.formatDistance(420), "420 m"); assert.equal(g.formatDistance(12340), "12,3 km");
  assert.equal(g.formatHours(4.7), "4 h 40"); assert.equal(g.formatHours(0.5), "30 min"); assert.equal(g.formatHours(1.99), "2 h");
});
const pt = (lon, lat) => ({ type: "Point", coordinates: [lon, lat, -1000] });
const f = (id, geometry, properties) => ({ id, geometry, properties });
test("catégories IGN", () => {
  assert.equal(s.categorize({ nature: "Cascade" }), "eau");
  assert.equal(s.categorize({ nature: "Gouffre", nature_detaillee: "Aven" }), "grotte");
  assert.equal(s.categorize({ nature: "Carrière", nature_detaillee: "Ancienne carrière" }), "mine");
  assert.equal(s.categorize({ nature: "Carrière" }), null);
  assert.equal(s.categorize({ nature: "Monument", nature_detaillee: "Monument aux morts" }), null);
  assert.equal(s.categorize({ nom_site: "Le champ filonien polymétallique de Vialas" }), "mineral");
  assert.equal(s.categorize({ nom_site: "Gorges du Tarn" }), "geologie");
});
test("lieux : doublons fusionnés, sans nom inventé, centre d'une surface", () => {
  const p = s.toPlaces([
    f("a", pt(6, 45), { nature: "Cascade", toponyme: "cascade du Dard" }),
    f("b", pt(6, 45.001), { nature: "Cascade", toponyme: "cascade du Dard" }),
    f("c", { type: "MultiPolygon", coordinates: [[[[6, 45], [6.2, 45], [6.2, 45.2], [6, 45.2], [6, 45]]]] }, { nature: "Mégalithe", nature_detaillee: "Dolmen", toponyme: null })]);
  assert.equal(p.length, 2);
  assert.equal(p[0].name, "Cascade du Dard");
  assert.deepEqual(p[0].point, [6, 45]);
  assert.equal(p[1].name, ""); assert.equal(p[1].kind, "Dolmen");
  assert.ok(Math.abs(p[1].point[0] - 6.1) < 1e-9);
});
test("Wikipédia : nom identique exigé", () => {
  assert.ok(s.sameName("Cascade du Dard", "Cascade du Dard (Chamonix)"));
  assert.ok(!s.sameName("Dard", "Cascade du Dard"));
});
test("randonnées : longueur calculée, codes internes masqués, plus courtes d'abord", () => {
  const line = (...x) => ({ type: "MultiLineString", coordinates: [x.map(l => [l, 45])] });
  const h = s.toHikes([f("1", line(6, 6.05), { cleabs: "L", toponyme: "Autre_2839ot" }), f("2", line(6, 6.02), { cleabs: "C", toponyme: "le Lac" }), f("3", null, { cleabs: "G", toponyme: "GR 5" })]);
  assert.deepEqual(h.map(x => x.name), ["Le Lac", "Sentier sans nom", "GR 5"]);
  assert.ok(h[0].meters > 1500 && h[0].meters < 1600); assert.equal(h[2].meters, null);
});
test("recherche : le bourg plutôt que le centre géographique de la commune", () => {
  const r = s.toResults([
    { properties: { name: ["Chamonix-Mont-Blanc"], category: ["administratif", "commune"], postcode: ["74400"] }, geometry: { coordinates: [6.9376, 45.9299] } },
    { properties: { name: ["Chamonix-Mont-Blanc"], category: ["lieu-dit habité", "zone d'habitation"], postcode: ["74400"] }, geometry: { coordinates: [6.8651, 45.9216] } },
    { properties: { name: ["Autre"], category: ["administratif", "commune"], postcode: ["01000"] }, geometry: { coordinates: [5, 46] } }]);
  assert.deepEqual(r.map(x => x.point[0]), [6.8651, 5]);
});
