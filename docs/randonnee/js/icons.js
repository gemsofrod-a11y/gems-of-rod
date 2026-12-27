// Pictogrammes dessinés sur une grille de 24, en traits.
export const GLYPHS = {
  pierre: "M7 4h10l4 5-9 11L3 9zM3 9h18M7 4l2.500 5L12 20l2.500-11L17 4",
  taille: "M7 13.500h10l-2 3-3 3.500-3-3.500zM7 13.500l5 3 5-3M3 10.500h18M12 10.500V3M9 5.500l3-2.500 3 2.500",
  labo: "M9 3h6M10.500 3v6L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9V3M7.500 15h9",
  eau: "M5 4h14M8 4v9M12 4v12M16 4v9M4 19c2-2 4-2 6 0s4 2 6 0 3-1.5 4-1",
  grotte: "M3 20C3 10 7 4 12 4s9 6 9 16M8 20c0-5 1.5-8 4-8s4 3 4 8M3 20h18",
  mineral: "M12 3 6 9l2 11h8l2-11zM6 9h12M12 3v17",
  geologie: "M3 8c4-4 6 3 10 0s5-2 8-1M3 13c4-4 6 3 10 0s5-2 8-1M3 18c4-4 6 3 10 0s5-2 8-1",
  vue: "M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
  mine: "M5 20 15 8M7 5c5-1 10 2 12 8M4 20h3",
  ruine: "M5 20V8h3v2h2V6h3M13 6l3 5v3l3 2v4M3 20h18M10 20v-4h3v4",
  vestige: "M4 9l1-3h14l1 3zM7 9v11M17 9v11M4 20h16",
  arbre: "M12 21v-8M12 3c-4 0-6 3-5.5 5.5C4 10 5 14 8.5 14h7c3.5 0 4.5-4 2-5.5C18 6 16 3 12 3z",
  perso: "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 6.5v5M9.5 9h5",
  tree: "M12 21v-4M12 3 7 9h2.5L5.5 14H9l-4 4h14l-4-4h3.5L14.5 9H17z",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21",
  locate: "M12 2v4M12 18v4M2 12h4M18 12h4M12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11",
  layers: "m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5",
  plus: "M12 5v14M5 12h14", back: "m14 5-7 7 7 7", close: "M6 6l12 12M18 6 6 18",
  star: "m12 3.5 2.6 5.5 6 .8-4.4 4.200 1.1 6L12 17.1 6.700 20l1.1-6L3.4 9.800l6-.8z"
};
export function icon(name) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS(s.namespaceURI, "path");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "icon");
  p.setAttribute("d", GLYPHS[name]); s.append(p);
  return s;
}
/** Repère de carte : pastille colorée et pictogramme blanc. */
export function pin(name, color, scale = 2) {
  const size = 36 * scale, c = document.createElement("canvas"); c.width = c.height = size;
  const x = c.getContext("2d"); x.scale(scale, scale);
  x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 3 * scale; x.shadowOffsetY = scale;
  x.beginPath(); x.arc(18, 17, 13, 0, 7); x.fillStyle = "#fff"; x.fill(); x.shadowColor = "transparent";
  x.beginPath(); x.arc(18, 17, 11.5, 0, 7); x.fillStyle = color; x.fill();
  x.translate(10, 9); x.scale(16 / 24, 16 / 24); x.strokeStyle = "#fff"; x.lineWidth = 2.3; x.lineCap = x.lineJoin = "round";
  x.stroke(new Path2D(GLYPHS[name]));
  return x.getImageData(0, 0, size, size);
}
