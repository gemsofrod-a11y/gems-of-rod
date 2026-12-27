import test from "node:test";
import assert from "node:assert/strict";
import { cover, plain, scatterTrees } from "../../docs/randonnee/js/world.js";
import { readTile } from "../../docs/randonnee/js/mvt.js";
import { maybeFrance } from "../../docs/randonnee/js/scene-data.js";

test("tuiles couvrant une emprise", () => {
  assert.deepEqual(cover([-100, -100, 100, 100], 1), [[0, 0], [1, 0], [0, 1], [1, 1]]);
  assert.equal(cover([1000, 1000, 1200, 1200], 10).length, 1);
});
test("France ou monde", () => {
  assert.ok(maybeFrance([2.35, 48.85])); assert.ok(maybeFrance([55.5, -21.1]));
  assert.ok(!maybeFrance([12.3, 46.6])); assert.ok(!maybeFrance([-112.1, 36.06]));
});
test("arbres estimés : dans les bois, hors clairières et obstacles, plafonnés", () => {
  const green = () => [40, 60, 30], wood = x => x > 0;
  const all = scatterTrees(100, wood, green, () => false, 1e6);
  assert.ok(all.length > 300 && all.every(t => t.x > 0 && t.h >= 8 && t.h <= 22));
  assert.equal(scatterTrees(100, wood, () => [220, 220, 220], () => false, 1e6).length, 0);
  assert.ok(scatterTrees(100, wood, green, x => x > 50, 1e6).every(t => t.x <= 50));
  assert.equal(scatterTrees(100, wood, green, () => false, 50).length, 50);
  assert.ok(scatterTrees(100, wood, () => [110, 95, 75], () => false, 1e6).every(t => t.h < 8), "bois sec : arbres bas");
});
test("image unie rejetée", () => { assert.ok(plain(new Uint8Array(4040).fill(255))); assert.ok(!plain(Uint8Array.from({ length: 4040 }, (_, i) => i % 251))); });
test("tuile vectorielle : surface, attributs, anneau refermé", () => {
  const msg = (f, b) => [f << 3 | 2, b.length, ...b], str = s => [...new TextEncoder().encode(s)];
  const geometry = [9, 0, 0, 26, 20, 0, 0, 20, 19, 0, 15]; // (0,0) (10,0) (10,10) (0,10)
  const feature = [...msg(2, [0, 0]), 3 << 3, 3, ...msg(4, geometry)], layer = [...msg(1, str("water")), ...msg(2, feature), ...msg(3, str("class")), ...msg(4, msg(1, str("lake"))), 5 << 3, 100];
  const t = readTile(Uint8Array.from(msg(3, layer)).buffer, ["water"]);
  assert.deepEqual(t.water, [{ type: 3, properties: { class: "lake" }, rings: [[[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1], [0, 0]]] }]);
  assert.deepEqual(readTile(Uint8Array.from(msg(3, layer)).buffer, ["building"]), {});
});
