import test from "node:test";
import assert from "node:assert/strict";
import * as s from "../../docs/randonnee/js/scene-data.js";
const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≉ ${b}`);

test("repère local : aller-retour, échelle en mètres, sud positif", () => {
  const f = s.frame([4.4166, 44.3822]), [x, z] = f.toLocal([4.4166 + 1 / 79.6 / 1, 44.3822]);
  near(x, 1000, 3); near(z, 0, 1e-6);
  assert.ok(f.toLocal([4.4166, 44.38])[1] > 0);
  const p = f.toLonLat(321, -210), q = f.toLocal(p); near(q[0], 321, 1e-3); near(q[1], -210, 1e-3);
});
test("grille : interpolation et bords", () => {
  const at = s.sampler(new Float32Array([0, 10, 0, 10]), 2, 10);
  near(at(0, 0), 5, 1e-6); near(at(99, 0), 10, 1e-6);
});
test("valeurs absentes", () => {
  assert.deepEqual([...s.clean(new Float32Array([-9999, 5, 6, -9999]), -100, 4900)], [5, 5, 6, 6]);
  assert.equal(s.clean(new Float32Array([-9999, -9999, -9999, 1]), -100, 4900), null);
});
test("relief en marches d'escalier lissé, relief fin intact", () => {
  const n = 60, steps = new Float32Array(n * n), fine = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) { steps[i] = Math.floor((i % n) / 5) * 5; fine[i] = (i % n) * 1.01; }
  const kept = steps.slice(), out = s.unstep(steps, n), row = 30 * n;
  let jump = 0; for (let i = 8; i < n - 8; i++) jump = Math.max(jump, Math.abs(out[row + i + 1] - out[row + i]));
  assert.ok(jump < 1.6, String(jump)); near(out[row + 30], 28, 3);
  assert.deepEqual(steps, kept);
  assert.equal(s.unstep(fine, n), fine);
});
test("arbres : un par houppier, bâtiments exclus, plafond respecté", () => {
  const n = 100, h = new Float32Array(n * n), bump = (cx, cy, t) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) h[j * n + i] = Math.max(h[j * n + i], t - Math.hypot(i - cx, j - cy) * 3); };
  bump(20, 20, 15); bump(60, 40, 22); bump(80, 80, 12);
  const all = s.findTrees(h, n, 50, () => false, 99);
  assert.equal(all.length, 3); near(all[0].x, -29.5, 0.01); near(all[1].h, 22, 0.01);
  assert.equal(s.findTrees(h, n, 50, x => x > 20, 99).length, 2);
  assert.equal(s.findTrees(h, n, 50, () => false, 2).length, 2);
});
test("toit : rectangle orienté, grand axe d'abord", () => {
  const a = Math.PI / 6, turn = ([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)], pts = [[0, 0], [8, 0], [8, 20], [0, 20]].map(turn), r = s.orientedRect(pts);
  near(r.area, 160, 0.01); near(r.u1 - r.u0, 20, 0.01); near(s.polygonArea(pts), 160, 0.01);
  const corner = r.at(r.u0, r.v0); assert.ok(pts.some(p => Math.hypot(p[0] - corner[0], p[1] - corner[1]) < 0.01));
});
