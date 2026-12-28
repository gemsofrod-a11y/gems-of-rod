import test from "node:test";
import assert from "node:assert/strict";
import { linkedPhoto, pickPhotos, searchPhotos } from "../../docs/randonnee/js/photos.js";

const page = (title, lat, more = {}) => ({ title: `File:${title}`, coordinates: [{ lat, lon: 2 }], imageinfo: [{ mime: "image/jpeg", url: "https://upload.wikimedia.org/x.jpg", descriptionurl: `https://commons.wikimedia.org/wiki/${title}`, extmetadata: { Artist: { value: "Moi" }, LicenseShortName: { value: "CC BY-SA 4.0" } }, ...more }] });
const names = (pages, place) => pickPhotos(pages, { point: [2, 45], ...place }).map(p => p.title);
test("ne garde que les photos qui montrent ce type de lieu", () => {
  const near = [page("Boîte à livres.jpg", 45.0001), page("Grande cascade 02.jpg", 45.001), page("Cascade au loin.jpg", 45.006), page("Buvette Gimel-les-Cascades.jpg", 45.0001), page("Carte de la cascade.png", 45), page("Cascade.svg", 45, { mime: "image/svg+xml" })];
  assert.deepEqual(names(near, { category: "eau", name: "" }), ["Grande cascade 02"]);
  assert.deepEqual(names([...near, page("Pont d'Arc - Ancien panneau direction Aven d'Orgnac.jpg", 45.001)], { category: "grotte", name: "" }), []);
});
test("le nom du lieu passe avant la distance", () => {
  const near = [page("Une cascade.jpg", 45), page("Gour Bleu en hiver.jpg", 45.003)];
  assert.deepEqual(names(near, { category: "eau", name: "Le Gour Bleu" }), ["Gour Bleu en hiver", "Une cascade"]);
});
test("les catégories comptent, et un point de vue garde ce qui est pris sur place", () => {
  assert.deepEqual(names([page("DSC 001.jpg", 45, { extmetadata: { Categories: { value: "Menhirs in Brittany|2019" } } })], { category: "vestige", name: "" }), ["DSC 001"]);
  assert.deepEqual(names([page("Au loin les Alpes.jpg", 45.0003), page("Mairie.jpg", 45.002)], { category: "vue", name: "" }), ["Au loin les Alpes"]);
});
test("la recherche de photos précise le type quand le nom ne le dit pas", () => {
  assert.match(searchPhotos({ name: "Le Gour Bleu", kind: "Cascade" }), /q=Le%20Gour%20Bleu%20Cascade$/);
  assert.match(searchPhotos({ name: "Cascade de Murel", kind: "Cascade" }), /q=Cascade%20de%20Murel$/);
});
test("adresse de la photo reliée à un lieu", () => {
  const x = linkedPhoto("ab/Dolmen d'été 2.jpg", { name: "Dolmen" });
  assert.equal(x.src, "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Dolmen_d'%C3%A9t%C3%A9_2.jpg/960px-Dolmen_d'%C3%A9t%C3%A9_2.jpg");
  assert.equal(x.full, "https://upload.wikimedia.org/wikipedia/commons/a/ab/Dolmen_d'%C3%A9t%C3%A9_2.jpg");
});
