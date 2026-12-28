// Photos libres de Wikimedia Commons : celle qui est reliée au lieu, puis celles prises à côté qui parlent bien de ce type de lieu.
import { distance, plain, within } from "./geo.js";

const WORDS = {
  eau: "cascade cascades chute chutes saut waterfall waterfalls resurgence perte geyser source spring",
  grotte: "grotte grottes gouffre aven cave caves cavern igue troglodyte troglodytes troglodytique troglodytiques doline",
  ruine: "ruine ruines ruin ruins ruinee vestiges chateau castle donjon abandoned ghost",
  vestige: "dolmen dolmens menhir menhirs megalithe megalithes megalith oppidum tumulus cromlech moulin windmill borie bories four tombe tombeau tomb archeologique archaeological gravures petroglyphs",
  arbre: "arbre chene tree tilleul if chataignier hetre olivier cedre platane oak yew",
  mine: "mine mines miniere carriere quarry mining", mineral: "mineral mineraux mineralogie filon mine minerals",
  geologie: "geologie geologique geology rocher rochers rock rocks falaise falaises cliff volcan volcano gorge gorges canyon arche arch roche orgues"
};
const COMMON = new Set("les des dit dite aux sur sous saint sainte grand grande petit petite site ancien ancienne point vue table orientation".split(" "));
const NOT = /\b(?:carte|map|plan|logo|blason|coat of arms|diagram|schema|boite a livres|panneaux?|signs?|signpost|pancarte|parking|buvette|restaurant|hotel|billetterie|affiche|poster|timbre)\b/;
const words = s => plain(s).split(" ").filter(w => w.length > 2 || w === "if");
const text = html => new DOMParser().parseFromString(html || "", "text/html").body.textContent.replace(/\s+/g, " ").trim();

/** « Gimel-les-Cascades » est un village : la fin de son nom ne dit rien de la photo. */
const noVillage = s => s.replace(/(\p{L}+)-(?:les|la|le|du|de|des|sur|sous|en)-\p{L}+/gu, "$1");
/** Garde une photo si son titre donne le nom ou le type du lieu ; ses catégories, plus vagues, ne comptent que tout près. */
export function pickPhotos(pages, place) {
  const type = new Set((WORDS[place.category] || "").split(" ")), own = words(place.name).filter(w => !type.has(w) && !COMMON.has(w));
  return pages.map(p => {
    const info = p.imageinfo?.[0], at = p.coordinates?.[0], meta = info?.extmetadata || {};
    if (!info || !/^image\/(?:jpeg|png|webp)$/.test(info.mime)) return null;
    const title = p.title.replace(/^[^:]+:/, "").replace(/\.\w+$/, "").replaceAll("_", " ");
    const said = words(noVillage(title)), about = said.concat(words(noVillage((meta.Categories?.value || "").replaceAll("|", " ")))), away = at ? distance(place.point, [at.lon, at.lat]) : 0;
    if (NOT.test(plain(title))) return null;
    const named = own.length > 0 && own.every(w => about.includes(w)), typed = said.some(w => type.has(w)) ? away <= 500 : away <= 80 && about.some(w => type.has(w));
    // D'un point de vue, toute photo prise sur place montre ce que l'on voit.
    if (!named && !typed && !(place.category === "vue" && away <= 80)) return null;
    return { title, away, named, src: info.thumburl || info.url, page: info.descriptionurl, by: meta.Artist?.value || "", licence: meta.LicenseShortName?.value || "" };
  }).filter(Boolean).sort((a, b) => b.named - a.named || a.away - b.away).slice(0, 6);
}
const INFO = { action: "query", format: "json", formatversion: 2, origin: "*", prop: "imageinfo|coordinates", iiprop: "url|mime|extmetadata", iiurlwidth: 640, iiextmetadatafilter: "Artist|LicenseShortName|Categories", colimit: 50 };
async function ask(params) {
  const r = await fetch("https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ ...INFO, ...params }), { signal: within(20000) });
  if (!r.ok) throw new Error(`commons.wikimedia.org : ${r.status}`);
  return (await r.json()).query?.pages || [];
}
const clean = p => ({ ...p, by: text(p.by).slice(0, 60) });
/** La photo reliée au lieu par les contributeurs de Wikidata. Elle se charge directement ; `file` commence par les deux lettres de son dossier chez Wikimedia. */
export function linkedPhoto(file, place) {
  const name = file.slice(3).replaceAll(" ", "_"), path = `${file[0]}/${file.slice(0, 2)}/${encodeURIComponent(name)}`, base = "https://upload.wikimedia.org/wikipedia/commons/";
  return { title: place.name, away: 0, named: true, src: `${base}thumb/${path}/960px-${encodeURIComponent(name)}`, full: base + path, page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}`, by: "", licence: "" };
}
/** Auteur et licence de la photo reliée. */
export async function creditOf(file) {
  const [p] = await ask({ titles: `File:${file.slice(3)}` }), meta = p?.imageinfo?.[0]?.extmetadata;
  return meta ? { by: text(meta.Artist?.value).slice(0, 60), licence: meta.LicenseShortName?.value || "" } : null;
}
export const photosAround = async place => pickPhotos(await ask({ generator: "geosearch", ggsnamespace: 6, ggscoord: `${place.point[1].toFixed(5)}|${place.point[0].toFixed(5)}`, ggsradius: 500, ggslimit: 50 }), place).map(clean);
export const searchPhotos = p => `https://www.google.com/search?udm=2&q=${encodeURIComponent([p.name, plain(p.name).includes(plain(p.kind).split(" ")[0]) ? "" : p.kind].filter(Boolean).join(" "))}`;
