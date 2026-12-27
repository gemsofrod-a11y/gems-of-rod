// Vue immersive : relief fin, falaises, arbres, eau et bâtiments en volume.
import * as T from "../vendor/three/three.min.js";
import { FAR, HALF, SIZE, loadScene, orientedRect, polygonArea } from "./scene-data.js";
import { pin } from "./icons.js";

const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.5+n3(p*2.03)*.25+n3(p*4.1)*.125+n3(p*8.3)*.0625;}
`;
const WORLD = { vary: "varying vec3 vW;varying vec3 vN;\n", vertex: "#include <project_vertex>\nvec4 wp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwp=instanceMatrix*wp;\n#endif\nvW=(modelMatrix*wp).xyz;vN=normalize(objectNormal);" };
const patch = (material, edit) => { material.onBeforeCompile = s => { s.vertexShader = WORLD.vary + s.vertexShader.replace("#include <project_vertex>", WORLD.vertex); s.fragmentShader = WORLD.vary + NOISE + s.fragmentShader; edit(s); }; return material; };
const geometry = (pos, index, extra = {}) => {
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array(pos), 3));
  for (const [k, [a, n]] of Object.entries(extra)) g.setAttribute(k, new T.BufferAttribute(new Float32Array(a), n));
  if (index) g.setIndex(new T.BufferAttribute(new Uint32Array(index), 1));
  g.computeVertexNormals(); return g;
};
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const wave = (x, y, z) => Math.sin(x * 0.31 + 2 * Math.sin(y * 0.23)) * 0.5 + Math.sin(z * 0.37 + 2 * Math.sin(y * 0.41 + x * 0.11)) * 0.5 + Math.sin(x * 0.9 + z * 1.1 + y * 0.35) * 0.25;

/* ---------- Terrain et falaises ---------- */
const photoTexture = canvas => { const t = new T.CanvasTexture(canvas); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
function terrain(d) {
  const n = d.cells, pos = new Float32Array((n + 1) ** 2 * 3), uv = new Float32Array((n + 1) ** 2 * 2), index = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const q = j * (n + 1) + i, x = i / n * SIZE - HALF, z = j / n * SIZE - HALF, y = d.heightAt(x, z);
    const gx = (d.heightAt(x + 2, z) - d.heightAt(x - 2, z)) / 4, gz = (d.heightAt(x, z + 2) - d.heightAt(x, z - 2)) / 4, s = Math.hypot(gx, gz);
    // Les parois sont creusées et bosselées, au lieu d'une pente lisse.
    const k = i && j && i < n && j < n ? Math.min(1, Math.max(0, (s - 0.9) / 0.8)) * 1.3 * wave(x, y, z) / Math.sqrt(1 + s * s) : 0;
    pos.set([x - gx * k, y + k * 0.4, z - gz * k], q * 3); uv.set([i / n, 1 - j / n], q * 2);
    if (i < n && j < n) (Math.abs(d.heightAt(x, z) - d.heightAt(x + SIZE / n, z + SIZE / n)) < Math.abs(d.heightAt(x + SIZE / n, z) - d.heightAt(x, z + SIZE / n)))
      ? index.push(q, q + n + 1, q + n + 2, q, q + n + 2, q + 1) : index.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2);
  }
  const material = patch(new T.MeshStandardMaterial({ map: photoTexture(d.image), roughness: 1 }), s => {
    s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `
      float steep=smoothstep(.72,.5,vN.y);
      vec3 photo=texture2D(map,vMapUv).rgb, base=textureLod(map,vMapUv,5.).rgb;
      float near=1.-smoothstep(60.,260.,distance(vW,cameraPosition));
      float layer=n3(vec3(vW.x*.02,vW.y*.55+n3(vW*.06)*3.,vW.z*.02)), crack=fbm(vec3(vW.x*.35,vW.y*.12,vW.z*.35)), grain=fbm(vW*1.3);
      float lum=dot(base,vec3(.3,.6,.1));
      vec3 rock=mix(vec3(.46,.43,.38),vec3(.64,.6,.53),layer)*(.55+.75*crack)*(.8+.4*grain);
      ${d.rock ? `vec3 sunny=pow(vec3(${d.rock.map(v => v.toFixed(3)).join()}),vec3(2.2));sunny/=max(dot(sunny,vec3(.3,.6,.1)),.04);sunny=mix(vec3(1.),sunny,1.25);rock=rock*mix(sunny,base/max(lum,.04),.4*smoothstep(0.,.05,base.r-base.b))*.8;` : "rock=mix(rock,rock*base/max(lum,.04),.35);"}
      rock=rock*clamp(.65+lum*1.6,.6,1.25);
      ${d.world ? "{float l=dot(photo,vec3(.3,.6,.1));photo=mix(photo,vec3(l*1.25,l*1.2,l*1.08),smoothstep(-.005,.04,photo.b-photo.r)*.85);photo=max(mix(vec3(l),photo,1.4),0.);photo*=.8-.32*smoothstep(.2,.8,l);}" : ""}
      float shade=dot(photo,vec3(.3,.6,.1));
      // Les ombres violettes de la photo d'hiver redeviennent de l'herbe et de la terre.
      photo=mix(photo,vec3(.20,.22,.12)*(.35+shade*3.2),smoothstep(-.01,.03,photo.b-photo.g*.93)*(1.-smoothstep(.12,.3,shade))*.75);
      photo=pow(photo,vec3(.88))*1.3*${d.coarse ? "(.66+.5*fbm(vW*.22)+.25*fbm(vW*.9))*" : ""}mix(1.,.6+.5*fbm(vW*2.4)+.45*n3(vW*9.),near);
      diffuseColor.rgb=mix(photo,rock,steep);
      float bump=((crack*1.6+layer*.9)*(1.-smoothstep(40.,240.,distance(vW,cameraPosition)))+grain*.5*(1.-smoothstep(15.,80.,distance(vW,cameraPosition))))*steep+(grain*.12+n3(vW*6.)*.05)*(1.-smoothstep(20.,110.,distance(vW,cameraPosition)))*(1.-steep);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);
      vec3 grad=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);normal=normalize(abs(det)*normal+grad*1.1);}`);
  });
  const m = new T.Mesh(geometry(pos, index, { uv: [uv, 2] }), material); m.receiveShadow = m.castShadow = true;
  return m;
}
function horizon(d) {
  const n = 255, pos = [], uv = [], index = [], h = FAR / 2, w = n + 1;
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = i / n * FAR - h, z = j / n * FAR - h, inside = Math.max(Math.abs(x), Math.abs(z)) < HALF + 10;
    pos.push(x, d.farAt(x, z) - (inside ? 25 : 1), z); uv.push(i / n, 1 - j / n);
    const c = Math.max(Math.abs(x + FAR / n / 2), Math.abs(z + FAR / n / 2)), q = j * w + i;
    if (i < n && j < n && c > HALF - 40) index.push(q, q + w, q + 1, q + 1, q + w, q + w + 1);
  }
  const material = patch(new T.MeshStandardMaterial({ map: photoTexture(d.farImage), roughness: 1 }), x => {
    x.fragmentShader = x.fragmentShader.replace("#include <map_fragment>", "vec3 photo=texture2D(map,vMapUv).rgb;photo=mix(photo,vec3(.20,.24,.16)*(.4+dot(photo,vec3(3.))),smoothstep(-.01,.02,photo.b-photo.g*.93)*(1.-smoothstep(.15,.35,photo.g))*.7);diffuseColor.rgb=pow(photo,vec3(.8))*" + (d.world ? "(1.1-.5*smoothstep(.2,.8,photo.g))" : "1.35") + ";");
  });
  return new T.Mesh(geometry(pos, index, { uv: [uv, 2] }), material);
}

/* ---------- Eau ---------- */
function water(d, time) {
  const n = d.cells, c = SIZE / n, pos = [], uv = [], index = [], at = new Map();
  const wet = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (d.water.at(x + a * c * 0.7, z + b * c * 0.7)[3]) return true; return false; };
  const vertex = (i, j) => {
    const key = j * (n + 1) + i;
    if (!at.has(key)) {
      const x = i * c - HALF, z = j * c - HALF; let s = 0;
      for (const [a, b] of [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]]) s += Math.min(d.heightAt(x + a, z + b), d.heightAt(x, z) + 0.6);
      at.set(key, pos.length / 3); pos.push(x, Math.max(s / 5, d.heightAt(x, z)) + 0.35, z); uv.push(i / n, 1 - j / n);
    }
    return at.get(key);
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (wet((i + 0.5) * c - HALF, (j + 0.5) * c - HALF)) {
    const a = vertex(i, j), b = vertex(i, j + 1), e = vertex(i + 1, j), f = vertex(i + 1, j + 1); index.push(a, b, e, e, b, f);
  }
  if (!index.length) return null;
  const mask = new T.CanvasTexture(d.water.canvas);
  const material = patch(new T.MeshStandardMaterial({ map: mask, roughness: 0.18, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), s => {
    s.uniforms.time = time;
    s.fragmentShader = "uniform float time;\n" + s.fragmentShader.replace("#include <map_fragment>", `
      float wetness=smoothstep(.25,.7,texture2D(map,vMapUv).a); if(wetness<.02)discard;
      float fall=smoothstep(.16,.75,1.-vN.y);
      vec3 flow=vec3(vW.x,vW.y*2.5+time*mix(.6,7.,fall),vW.z);
      float ripple=n3(vec3(vW.xz*.55+vec2(time*.35,time*.2),time*.45))+n3(vec3(vW.xz*1.4-vec2(time*.3,-time*.5),time*.6))*.5;
      float foam=max(fall*smoothstep(.3,.65,fbm(vec3(flow.x*1.4,flow.y*.35,flow.z*1.4))+fall*.25),smoothstep(1.2,1.42,ripple)*.22);
      vec3 view=normalize(cameraPosition-vW); float fres=.06+.75*pow(1.-max(view.y,0.),4.);
      diffuseColor.rgb=mix(mix(vec3(.035,.17,.17),vec3(.09,.31,.29),ripple*.6),vec3(.5,.66,.78),clamp(fres,0.,1.));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1.),clamp(foam,0.,1.));
      diffuseColor.a=wetness*mix(.86,.97,foam);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {float a=n3(vec3(vW.xz*.55+vec2(time*.35,time*.2),time*.45)),b=n3(vec3((vW.xz+vec2(.4,0.))*.55+vec2(time*.35,time*.2),time*.45)),e=n3(vec3((vW.xz+vec2(0.,.4))*.55+vec2(time*.35,time*.2),time*.45));
      normal=normalize(normal+(viewMatrix*vec4((a-b)*1.1,0.,(a-e)*1.1,0.)).xyz);}`);
  });
  const m = new T.Mesh(geometry(pos, index, { uv: [uv, 2] }), material); m.receiveShadow = true; m.renderOrder = 1;
  return m;
}

/* ---------- Arbres ---------- */
// Un arbre mesure 1 de haut et environ 1 de large ; chaque exemplaire est ensuite mis à sa taille mesurée.
function merge(parts) {
  const pos = [], color = [];
  for (const { g, place, tint, rough = 0 } of parts) {
    const flat = g.index ? g.toNonIndexed() : g, p = flat.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 1 + (hash(Math.round(x * 50) + Math.round(y * 50) * 3, Math.round(z * 50) + parts.length) - 0.5) * rough;
      [x, y, z] = place(x * k, y * k, z * k); pos.push(x, y, z); color.push(...tint(x, y, z));
    }
  }
  return geometry(pos, null, { color: [color, 3] });
}
const bark = () => [0.33, 0.25, 0.18], trunk = (h, r) => ({ g: new T.CylinderGeometry(r * 0.6, r, h, 5), place: (x, y, z) => [x, y + h / 2 - 0.04, z], tint: bark });
/** Feuillage : des touffes de feuilles découpées dans une image, réparties autour du houppier. */
function leafImage(needles) {
  const n = 256, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d");
  let k = 1; const rnd = () => hash(k++, 7);
  if (needles) {
    // Rameau de conifère, base en bas de l'image.
    x.lineCap = "round";
    for (let b = 0; b < 26; b++) {
      const y = n - 8 - b * 9, reach = (1 - b / 27) * 105 + 8;
      for (const side of [-1, 1]) for (let m = 0; m < 7; m++) {
        const v = 120 + rnd() * 135; x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = 3 + rnd() * 3;
        const t = m / 7; x.beginPath(); x.moveTo(n / 2 + side * reach * t, y - reach * t * 0.45); x.lineTo(n / 2 + side * (reach * t + 12 + rnd() * 10), y - reach * t * 0.45 + (rnd() - 0.7) * 26); x.stroke();
      }
    }
  } else for (let q = 0; q < 330; q++) {
    const a = rnd() * 6.283, d = Math.sqrt(rnd()) * 104, v = 105 + rnd() * 150;
    x.save(); x.translate(n / 2 + Math.cos(a) * d, n / 2 + Math.sin(a) * d); x.rotate(rnd() * 6.283); x.fillStyle = `rgb(${v},${v},${v})`;
    x.beginPath(); x.ellipse(0, 0, 11 + rnd() * 6, 5 + rnd() * 3, 0, 0, 6.283); x.fill(); x.restore();
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
function cards(list) {
  const pos = [], normal = [], uv = [], color = [];
  for (const { o, u, v, light, up } of list) {
    const corner = (a, b) => [0, 1, 2].map(i => o[i] + u[i] * a + v[i] * b), add = (a, b) => {
      const p = corner(a, b), m = [p[0], (p[1] - up) * 0.9 + 0.12, p[2]], l = Math.hypot(...m) || 1;
      pos.push(...p); normal.push(m[0] / l, m[1] / l, m[2] / l); uv.push((a + 1) / 2, (b + 1) / 2); const s = light(p); color.push(s, s, s);
    };
    add(-1, -1); add(1, -1); add(1, 1); add(-1, -1); add(1, 1); add(-1, 1);
  }
  const g = new T.BufferGeometry();
  for (const [k, a, n] of [["position", pos, 3], ["normal", normal, 3], ["uv", uv, 2], ["color", color, 3]]) g.setAttribute(k, new T.BufferAttribute(new Float32Array(a), n));
  return g;
}
const spread = (i, n) => { const y = 1 - 2 * (i + 0.5) / n, a = i * 2.39996; return [Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)]; };
function crown(n, cy, rx, ry, size) {
  return cards(Array.from({ length: n }, (_, i) => {
    const s = spread(i, n), k = 0.42 + 0.5 * hash(i, 3), a = hash(i, 5) * 6.283, tilt = hash(i, 9) * 2.4 - 1.2, w = size * (0.8 + 0.4 * hash(i, 11));
    const u = [Math.cos(a) * w, Math.sin(tilt) * w * 0.4, Math.sin(a) * w], v = [-Math.sin(a) * w * Math.sin(tilt), Math.cos(tilt) * w * ry / rx * 0.75, Math.cos(a) * w * Math.sin(tilt)];
    return { o: [s[0] * rx * k, cy + s[1] * ry * k, s[2] * rx * k], u, v, up: cy, light: p => 0.55 + 0.7 * Math.min(1, Math.max(0, (p[1] - cy + ry) / (2 * ry))) };
  }));
}
function fir() {
  const list = [];
  for (let r = 0; r < 13; r++) for (let i = 0, n = 8 - Math.floor(r / 3); i < n; i++) {
    const y = 0.1 + r * 0.067, reach = 0.52 * (1 - r / 14) * (0.85 + 0.3 * hash(i, r)), a = (i + r * 0.5 + hash(r, i) * 0.4) / n * 6.283, c = Math.cos(a), q = Math.sin(a), drop = 0.045 * (1 - r / 17), w = Math.max(0.1, reach * 0.62);
    list.push({ o: [c * reach / 2, y - drop / 2 + 0.03, q * reach / 2], u: [-q * w, 0.03, c * w], v: [c * reach / 2, -drop, q * reach / 2], up: y - 0.12, light: p => 0.55 + 0.4 * p[1] + 0.9 * Math.hypot(p[0], p[2]) });
  }
  for (let i = 0; i < 3; i++) { const a = i * 2.1; list.push({ o: [0, 0.9, 0], u: [Math.cos(a) * 0.09, 0, Math.sin(a) * 0.09], v: [0, 0.12, 0], up: 0.6, light: () => 0.95 }); }
  return cards(list);
}
function treeModels() {
  const dark = (x, y) => { const s = 0.24 + 0.34 * y; return [s, s, s]; }, tone = (x, y, z) => { const s = 0.42 + 0.62 * y; return [s, s, s]; };
  const cone = (y, r, h, seg, tint, rough = 0.2) => ({ g: new T.ConeGeometry(r, h, seg, 1, true), rough, place: (a, b, c) => [a, b + y + h / 2, c], tint });
  const blob = (x, y, z, r, detail, tint, tallness = 1) => ({ g: new T.IcosahedronGeometry(r, detail), rough: 0.3, place: (a, b, c) => [a + x, b * tallness + y, c + z], tint });
  const round = (g, cy) => { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const v = new T.Vector3(p.getX(i), (p.getY(i) - cy) * 0.9 + 0.1, p.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; };
  return {
    conifer: { leaf: fir(), core: merge([trunk(0.9, 0.022), cone(0.12, 0.15, 0.78, 6, dark)]), horizon: round(merge([cone(0.07, 0.36, 0.95, 5, tone)]), 0.2), far: round(merge([cone(0.07, 0.42, 0.5, 6, tone), cone(0.34, 0.3, 0.65, 6, tone)]), 0.2) },
    broad: { leaf: crown(56, 0.62, 0.45, 0.38, 0.2), core: merge([trunk(0.62, 0.028), blob(0, 0.6, 0, 0.19, 1, dark, 1.05)]), horizon: round(merge([blob(0, 0.52, 0, 0.47, 0, tone)]), 0.5), far: round(merge([blob(0, 0.48, 0, 0.44, 1, tone, 0.85), blob(0.1, 0.72, 0.05, 0.3, 0, tone)]), 0.5) },
    shrub: { leaf: crown(18, 0.45, 0.42, 0.45, 0.26), core: merge([blob(0, 0.4, 0, 0.3, 0, dark)]), horizon: round(merge([blob(0, 0.42, 0, 0.48, 0, tone)]), 0.3), far: round(merge([blob(0, 0.42, 0, 0.48, 0, tone)]), 0.3) }
  };
}
function forest(d) {
  const models = treeModels(), leaves = [false, true].map(needles => new T.MeshStandardMaterial({ map: leafImage(needles), alphaTest: 0.45, vertexColors: true, roughness: 1, side: T.DoubleSide }));
  // Les cartes de feuillage gardent la même lumière des deux côtés.
  for (const m of leaves) m.onBeforeCompile = x => { x.fragmentShader = x.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);"); };
  const solid = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide });
  const mass = patch(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), x => { x.fragmentShader = x.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb*=.55+.95*n3(vW*1.1)*(.6+.8*n3(vW*3.1));"); });
  const chunks = new Map(), step = SIZE / 10;
  const n = d.image.width, pixels = d.image.getContext("2d").getImageData(0, 0, n, n).data, dummy = new T.Object3D(), color = new T.Color(), green = new T.Color();
  for (const t of d.trees) {
    const kind = t.h < 2.8 ? "shrub" : t.conifer ? "conifer" : "broad", key = `${Math.floor((t.x + HALF) / step)}/${Math.floor((t.z + HALF) / step)}/${kind}`;
    if (!chunks.has(key)) chunks.set(key, { kind, trees: [] });
    chunks.get(key).trees.push(t);
  }
  const out = [];
  for (const { kind, trees } of chunks.values()) {
    const { leaf, core, far, horizon } = models[kind], pair = [[leaf, leaves[+(kind === "conifer")]], [core, solid], [far, mass], [horizon, mass]].map(([g, m]) => new T.InstancedMesh(g, m, trees.length));
    trees.forEach((t, i) => {
      const wide = kind === "conifer" ? t.h * (0.3 + t.seed * 0.1) + 0.8 : kind === "broad" ? Math.min(13, t.h * (0.52 + t.seed * 0.22) + 1) : t.h * 1.2;
      dummy.position.set(t.x, d.heightAt(t.x, t.z) - 0.15, t.z); dummy.rotation.set((t.seed - 0.5) * 0.1, t.seed * 40, 0); dummy.scale.set(wide, t.h, wide); dummy.updateMatrix();
      const q = (Math.floor((t.z + HALF) / SIZE * n) * n + Math.floor((t.x + HALF) / SIZE * n)) * 4;
      color.setRGB(pixels[q] / 255, pixels[q + 1] / 255, pixels[q + 2] / 255, T.SRGBColorSpace);
      // Teinte de la photo, ramenée vers la couleur de l'essence pour corriger les ombres.
      green.set(kind === "conifer" ? 0x35563a : kind === "broad" ? 0x5f8040 : 0x7a8a4c).multiplyScalar(0.85 + t.seed * 0.4);
      { const l = 0.3 * color.r + 0.6 * color.g + 0.1 * color.b; color.multiplyScalar(Math.min(0.2, Math.max(0.07, l * 1.5)) / Math.max(l, 0.01)).lerp(green, 0.72); }
      for (const m of pair) { m.setMatrixAt(i, dummy.matrix); m.setColorAt(i, color); }
    });
    for (const m of pair) { m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); }
    out.push({ pair, center: pair[0].boundingSphere.center });
  }
  return out;
}

/* ---------- Herbe, seulement autour du marcheur ---------- */
function grass(d) {
  const n = 128, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d");
  for (let i = 0; i < 46; i++) { const a = hash(i, 1) * n, lean = (hash(i, 2) - 0.5) * 50, v = 130 + hash(i, 4) * 125, tall = n * (0.45 + hash(i, 3) * 0.5); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.moveTo(a - 3, n); x.quadraticCurveTo(a, n - tall / 2, a + lean, n - tall); x.quadraticCurveTo(a + 3, n - tall / 2, a + 3, n); x.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const g = cards([0, 1, 2].map(i => { const a = i * 1.05; return { o: [0, 0.5, 0], u: [Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9], v: [0, 0.5, 0], up: -9, light: p => 0.5 + 0.6 * p[1] }; }));
  const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ map: t, alphaTest: 0.4, vertexColors: true, roughness: 1, side: T.DoubleSide }), 4200), dummy = new T.Object3D(), color = new T.Color(), px = d.image.getContext("2d");
  m.visible = false; m.receiveShadow = true; m.frustumCulled = false; m.material.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);"); };
  const arid = d.rock && d.rock[0] - d.rock[2] > 0.035;
  let last = [1e9, 0];
  return { mesh: m, place([cx, cz]) {
    if (Math.hypot(cx - last[0], cz - last[1]) < 5) return; last = [cx, cz];
    const w = 32, size = d.image.width, k = size / SIZE, x0 = Math.round((cx - w - 2 + HALF) * k), z0 = Math.round((cz - w - 2 + HALF) * k), side = Math.ceil((2 * w + 4) * k), data = px.getImageData(x0, z0, side, side).data, cell = 0.9; let i = 0;
    for (let a = Math.floor((cx - w) / cell); a < (cx + w) / cell && i < 4200; a++) for (let b = Math.floor((cz - w) / cell); b < (cz + w) / cell && i < 4200; b++) {
      const x = (a + hash(a, b)) * cell, z = (b + hash(b, a)) * cell;
      if (Math.hypot(x - cx, z - cz) > w - 2 || Math.max(Math.abs(x), Math.abs(z)) > HALF - 2 || d.blocked(x, z) || d.slopeAt(x, z) > 0.9 || d.onPath?.(x, z)) continue;
      const q = ((Math.floor((z + HALF) * k) - z0) * side + Math.floor((x + HALF) * k) - x0) * 4, R = data[q], G = data[q + 1], B = data[q + 2];
      // Pas d'herbe sur ce qui est gris ou clair : routes, places, rochers, plages.
      if (G < Math.max(R, B) * 0.94 || G > 185 || (arid && hash(a, b + 5) > 0.05)) continue;
      const h = 0.25 + hash(a, b + 9) * 0.45; dummy.position.set(x, d.heightAt(x, z) - 0.05, z); dummy.rotation.set(0, hash(a + 3, b) * 6.283, 0); dummy.scale.set(0.8, h, 0.8); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix);
      color.setRGB(R / 255, G / 255, B / 255, T.SRGBColorSpace).lerp(new T.Color(0x6f8a3e), 0.6); m.setColorAt(i++, color);
    }
    m.count = i; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  } };
}

/* ---------- Bâtiments ---------- */
function houses(d) {
  const wall = { pos: [], color: [], uv: [] }, roof = { pos: [], uv: [] }, tint = new T.Color(), shades = [0xefe6d3, 0xe6d8bf, 0xf3efe6, 0xd9c7a8, 0xe9dccb, 0xcfc4b2];
  const face = (a, b, c, uvs) => { wall.pos.push(...a, ...b, ...c); wall.uv.push(...uvs); for (let i = 0; i < 3; i++) wall.color.push(tint.r, tint.g, tint.b); };
  const tile = (...pts) => pts.forEach(p => { roof.pos.push(...p); roof.uv.push((p[0] + HALF) / SIZE, 1 - (p[2] + HALF) / SIZE); });
  const quad = (a, b, c, e) => { tile(a, b, c); tile(a, c, e); };
  for (const b of d.homes) {
    const ring = b.ring.slice(0, -1), area = polygonArea(ring);
    if (ring.length < 3 || area < 8) continue;
    const grounds = ring.map(p => d.heightAt(p[0], p[1])), low = Math.min(...grounds), high = Math.max(...grounds);
    const eave = Math.max(high + 1.8, low + (b.hauteur || 4)), rect = orientedRect(ring), wide = rect ? rect.v1 - rect.v0 : 0, old = /Chapelle|Eglise|Château|Tour|Fort|Monument/.test(b.nature || "");
    tint.set(old ? 0xb9ab93 : shades[Math.floor(hash(ring[0][0], ring[0][1]) * shades.length)]);
    const cw = T.ShapeUtils.isClockWise(ring.map(p => new T.Vector2(p[0], p[1])));
    let run = 0;
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), [s, e] = cw ? [p, q] : [q, p], h = eave - low, u0 = run, u1 = run += l, base = low - 1.5;
      const A = [s[0], base, s[1]], B = [e[0], base, e[1]], C = [e[0], eave, e[1]], D = [s[0], eave, s[1]];
      face(A, B, C, [u0, -1.5, u1, -1.5, u1, h]); face(A, C, D, [u0, -1.5, u1, h, u0, h]);
    });
    if (rect && area / rect.area > 0.8 && wide > 2.5 && wide < 22) {
      // Toit à deux pans : le faîte suit le grand axe, avec un débord.
      const mid = (rect.v0 + rect.v1) / 2, o = Math.min(0.7, wide * 0.08), measured = (b.altitude_maximale_toit || 0) - eave;
      const top = eave + Math.min(wide * 0.5, Math.max(wide * 0.2, measured)), drop = eave - o * (top - eave) / (wide / 2);
      const P = (s, t, y) => { const [x, z] = rect.at(s, t); return [x, y, z]; };
      const { u0, u1, v0, v1 } = rect;
      quad(P(u0 - o, v0 - o, drop), P(u0 - o, mid, top), P(u1 + o, mid, top), P(u1 + o, v0 - o, drop)); quad(P(u0 - o, mid, top), P(u0 - o, v1 + o, drop), P(u1 + o, v1 + o, drop), P(u1 + o, mid, top));
      for (const s of [u0, u1]) face(P(s, v0, eave - 0.1), P(s, v1, eave - 0.1), P(s, mid, top - 0.12), [0, 99, 0, 99, 0, 99]);
    } else {
      const flat = ring.map(p => new T.Vector2(p[0], p[1]));
      for (const t of T.ShapeUtils.triangulateShape(flat, [])) { const v = t.map(i => [ring[i][0], eave, ring[i][1]]), up = (v[1][2] - v[0][2]) * (v[2][0] - v[0][0]) - (v[1][0] - v[0][0]) * (v[2][2] - v[0][2]) > 0; up ? tile(v[0], v[1], v[2]) : tile(v[0], v[2], v[1]); }
    }
  }
  if (!wall.pos.length) return [];
  const walls = patch(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: T.DoubleSide, defines: { USE_UV: "" } }), s => {
    s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      {vec2 c=vec2(fract(vUv.x/2.9),fract((vUv.y-.1)/2.8));float on=step(.0,vUv.y)*step(vUv.y,60.);
      float frame=step(.3,c.x)*step(c.x,.7)*step(.3,c.y)*step(c.y,.8)*on, glass=step(.35,c.x)*step(c.x,.65)*step(.35,c.y)*step(c.y,.76)*on;
      diffuseColor.rgb*=.88+.24*fbm(vW*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.33,.25),frame);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.13,.17),glass);}`);
  });
  const roofs = patch(new T.MeshStandardMaterial({ map: photoTexture(d.image), roughness: 0.9, side: T.DoubleSide }), s => {
    s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "diffuseColor.rgb=(textureLod(map,vMapUv,2.5).rgb*1.35+.03)*(.82+.36*n3(vec3(vW.x*2.,vW.y*9.,vW.z*2.)));");
  });
  return [new T.Mesh(geometry(wall.pos, null, { color: [wall.color, 3], uv: [wall.uv, 2] }), walls), new T.Mesh(geometry(roof.pos, null, { uv: [roof.uv, 2] }), roofs)].map(m => { m.castShadow = m.receiveShadow = true; return m; });
}

/* ---------- Sentier, repères, ciel ---------- */
function clipRoute(d, lines) {
  const parts = [];
  for (const line of lines || []) {
    let cur = null;
    line.forEach((p, i) => {
      if (!i) return;
      const a = d.frame.toLocal(line[i - 1]), b = d.frame.toLocal(p), n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2));
      for (let k = i === 1 ? 0 : 1; k <= n; k++) {
        const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n;
        if (Math.max(Math.abs(x), Math.abs(z)) < HALF - 4) { if (!cur) parts.push(cur = []); cur.push([x, z]); } else cur = null;
      }
    });
  }
  return parts.filter(p => p.length > 3);
}
function ribbon(d, parts, half, lift, color) {
  const pos = [], index = [], c = SIZE / d.cells;
  // Hauteur de la surface dessinée, pour que le sentier ne passe pas dessous.
  const onMesh = (x, z) => { const u = (x + HALF) / c, v = (z + HALF) / c, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, y = (m, n) => d.heightAt(m * c - HALF, n * c - HALF), p = y(i, j), q = y(i + 1, j), r = y(i, j + 1), s = y(i + 1, j + 1); return Math.max((p * (1 - a) + q * a) * (1 - b) + (r * (1 - a) + s * a) * b, a + b < 1 ? p + (q - p) * a + (r - p) * b : s + (r - s) * (1 - a) + (q - s) * (1 - b)); };
  for (const part of parts) part.forEach(([x, z], i) => {
    const a = part[Math.max(0, i - 1)], b = part[Math.min(part.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * half, nz = (b[0] - a[0]) / l * half, q = pos.length / 3;
    for (const s of [1, -1]) pos.push(x + nx * s, Math.max(onMesh(x + nx * s, z + nz * s), onMesh(x, z) - 0.3) + lift, z + nz * s);
    if (i) index.push(q - 2, q - 1, q, q, q - 1, q + 1);
  });
  return new T.Mesh(geometry(pos, index), patch(new T.MeshStandardMaterial({ color, roughness: 1, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), m => { m.fragmentShader = m.fragmentShader.replace("#include <map_fragment>", "diffuseColor.rgb*=.6+.6*fbm(vW*3.)+.3*n3(vW*14.);"); }));
}
function sky(sun, time) {
  return new T.Mesh(new T.SphereGeometry(9000, 32, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: sun }, time },
    vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 d;uniform vec3 sun;uniform float time;${NOISE}
      void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(vec3(.80,.87,.91),vec3(.27,.49,.76),pow(h,.55));
      float s=max(dot(v,sun),0.);c+=vec3(1.,.85,.6)*(pow(s,600.)*3.+pow(s,8.)*.12);
      vec2 p=v.xz/(h+.12)*1.6+time*.004;float cloud=smoothstep(.46,.72,fbm(vec3(p,1.7))*1.08)*smoothstep(.02,.22,h);
      c=mix(c,vec3(.98,.98,.97),cloud*.8);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`
  }));
}
function marker(place, d, color) {
  const [x, z] = d.frame.toLocal(place.point);
  if (Math.max(Math.abs(x), Math.abs(z)) > HALF - 5) return null;
  const image = pin(place.category, color, 3), c = document.createElement("canvas"); c.width = image.width; c.height = image.height; c.getContext("2d").putImageData(image, 0, 0);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, sizeAttenuation: false, depthTest: false, transparent: true, fog: false })), foot = d.heightAt(x, z);
  s.scale.setScalar(0.055); s.position.set(x, foot + Math.max(9, Math.min(32, d.tallAt(x, z) + 6)), z); s.renderOrder = 5; s.userData = { place, foot };
  return s;
}

/* ---------- Ouverture ---------- */
export async function openScene({ canvas, center, places, colorOf, route, signal, progress, onEdge, onPick }) {
  const touch = matchMedia("(pointer:coarse)").matches;
  const d = await loadScene(center, touch ? { cells: 480, photo: 2048, trees: 15000 } : { cells: 640, photo: 2048, trees: 30000 }, signal, progress);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.6 : 2)); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(52, 1, 0.5, 20000), time = { value: 0 }, sunDir = new T.Vector3(-0.55, 0.68, 0.48).normalize();
  scene.fog = new T.Fog(0xcbdbe2, 700, 6000);
  scene.add(new T.HemisphereLight(0xd6e8f7, 0x6f6a55, 1.7));
  const y0 = d.heightAt(0, 0), light = new T.DirectionalLight(0xfff0d6, 3.1); light.castShadow = true;
  light.position.copy(sunDir).multiplyScalar(1600).add(new T.Vector3(0, y0, 0)); light.target.position.set(0, y0, 0);
  Object.assign(light.shadow.camera, { left: -720, right: 720, top: 720, bottom: -720, near: 100, far: 3600 }); light.shadow.mapSize.set(4096, 4096); light.shadow.bias = -0.0025; light.shadow.radius = 2.5; light.shadow.normalBias = 2;
  scene.add(light, light.target);
  const dome = sky(sunDir, time); scene.add(dome, terrain(d));
  if (d.farAt && d.farImage) scene.add(horizon(d));
  const river = water(d, time); if (river) scene.add(river);
  houses(d).forEach(m => scene.add(m));
  const woods = forest(d); woods.forEach(c => scene.add(...c.pair));
  const lawn = grass(d); scene.add(lawn.mesh);
  const parts = clipRoute(d, route), onRoute = new Set(parts.flat().map(p => `${Math.round(p[0])}/${Math.round(p[1])}`)); d.onPath = (x, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (onRoute.has(`${Math.round(x) + a}/${Math.round(z) + b}`)) return true; return false; }; // Vu d'en haut : un trait rouge. En marchant : un sentier de terre avec un fin fil rouge.
  const trace = parts.length ? ribbon(d, parts, 0.9, 0.5, 0xe03226) : null, path0 = trace && [ribbon(d, parts, 0.7, 0.12, 0x8b7657), ribbon(d, parts, 0.04, 0.17, 0xe03226)];
  if (trace) { scene.add(trace, ...path0); for (const m of path0) { m.visible = false; m.receiveShadow = true; } }
  const pins = places.map(p => marker(p, d, colorOf(p))).filter(Boolean); pins.forEach(p => scene.add(p));

  const controls = new T.MapControls(camera, canvas); Object.assign(controls, { enableDamping: true, dampingFactor: 0.09, minDistance: 12, maxDistance: 1100, maxPolarAngle: 1.52, zoomToCursor: false });
  // Point de vue de départ : du côté où le terrain descend.
  let best = null;
  for (let a = 0; a < 360; a += 10) {
    const x = Math.sin(a / 57.3), z = Math.cos(a / 57.3); let s = -9;
    for (const r of [60, 120, 200, 280, 340, 450]) s = Math.max(s, (d.heightAt(x * r, z * r) + Math.min(25, d.tallAt(x * r, z * r)) - y0) / r);
    if (!best || s < best.s) best = { s, x, z };
  }
  // Grand relief : on prend du recul pour voir la paroi entière.
  let low = y0, high = y0; for (let a = 0; a < 12; a++) for (const r of [120, 240, 360]) { const y = d.heightAt(Math.sin(a / 1.91) * r, Math.cos(a / 1.91) * r); low = Math.min(low, y); high = Math.max(high, y); }
  const reach = Math.min(560, Math.max(290, (high - low) * 1.15)); controls.target.set(0, y0 + 6, 0);
  camera.position.set(best.x * reach, y0 + reach * Math.max(0.36, best.s + 0.1), best.z * reach);

  /* Marche à hauteur d'homme */
  let walking = false, moving = false, yaw = 0, pitch = 0, at = [0, 0], path = null, along = 0, held = null;
  /** Endroit dégagé le plus proche pour poser le marcheur : ni dans l'eau, ni dans un mur, ni sous un arbre. */
  const clearSpot = (x, z) => {
    const inside = v => Math.max(-HALF + 20, Math.min(HALF - 20, v));
    for (let i = 0; i < 1500; i++) { const a = i * 2.4, q = Math.sqrt(i) * 5, p = [inside(x + Math.cos(a) * q), inside(z + Math.sin(a) * q)]; if (d.slopeAt(...p) < 0.5 && [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]].every(([u, v]) => !d.blocked(p[0] + u, p[1] + v) && d.tallAt(p[0] + u, p[1] + v) < 1.5)) return p; }
    return [inside(x), inside(z)];
  };
  /** Direction où la vue porte le plus loin, sans butter sur un arbre, une paroi ou un mur. */
  const openView = ([x, z]) => {
    let top = -1, angle = 0; const y = d.heightAt(x, z) + 1.8;
    for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; let q = 4; for (; q < 260; q += 4) { const u = x + Math.sin(t) * q, v = z + Math.cos(t) * q; if (Math.max(Math.abs(u), Math.abs(v)) > HALF || d.heightAt(u, v) + d.tallAt(u, v) > y + q * 0.22) break; } if (q > top) { top = q; angle = t; } }
    return angle;
  };
  const EYE = 1.8, startWalk = () => {
    walking = true; controls.enabled = false; path = parts.length ? parts.reduce((a, b) => b.length > a.length ? b : a) : null;
    if (path) { along = path.reduce((m, p, i) => Math.hypot(p[0] - controls.target.x, p[1] - controls.target.z) < Math.hypot(path[m][0] - controls.target.x, path[m][1] - controls.target.z) ? i : m, 0); if (along > path.length - 12) along = 0; at = path[Math.floor(along)]; }
    else at = clearSpot(controls.target.x, controls.target.z);
    const next = path && path[Math.min(path.length - 1, Math.floor(along) + 16)];
    yaw = next ? Math.atan2(next[0] - at[0], next[1] - at[1]) : openView(at); pitch = 0.02;
  };
  const stopWalk = () => { walking = moving = false; controls.enabled = true; const y = d.heightAt(...at); controls.target.set(at[0], y + 3, at[1]); camera.position.set(at[0] - Math.sin(yaw) * 120, y + 70, at[1] - Math.cos(yaw) * 120); };
  const down = e => { held = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; };
  const drag = e => { if (!held || !walking) return; yaw += (e.clientX - held.x) * 0.004; pitch = Math.max(-1.1, Math.min(1.1, pitch + (e.clientY - held.y) * 0.004)); held.x = e.clientX; held.y = e.clientY; held.look = performance.now(); };
  const ray = new T.Raycaster();
  const up = e => {
    if (held && Math.hypot(e.clientX - held.sx, e.clientY - held.sy) < 8 && performance.now() - held.t < 400) {
      const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
      const hit = ray.intersectObjects(pins)[0]; if (hit) onPick(hit.object.userData.place);
    }
    held = null;
  };
  canvas.addEventListener("pointerdown", down); addEventListener("pointermove", drag); addEventListener("pointerup", up); addEventListener("pointercancel", up);

  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 62 : 50; camera.updateProjectionMatrix(); dirty = true; };
  let dirty = true; // à redessiner même si le point de vue n'a pas changé
  const watch = new ResizeObserver(size); watch.observe(canvas); size();

  let frame, last = 0, slow = 0, lag = 0, quick = 0, heavy = false, drawn = 0, changed = 0, drew = false, ratio = renderer.getPixelRatio(), edge = false, closed = false, lodAt = new T.Vector3(1e9, 0, 0);
  const seenAt = new T.Vector3(1e9, 0, 0), seenTo = camera.quaternion.clone();
  const near = touch ? 170 : 260;
  const tick = now => {
    frame = requestAnimationFrame(tick);
    if (document.hidden) return;
    const gap = (now - last) / 1000 || 0, dt = Math.min(0.1, gap); last = now; time.value += dt;
    if (walking) {
      if (moving && path) {
        along = Math.min(path.length - 1, along + dt * 5 / 1.2);
        const i = Math.floor(along), f = along - i, a = path[i], b = path[Math.min(path.length - 1, i + 1)], c = path[Math.min(path.length - 1, i + 16)]; at = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
        if (!held && i < path.length - 2) { const want = Math.atan2(c[0] - at[0], c[1] - at[1]); yaw += (((want - yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * (1 - Math.exp(-dt * 1.5)); }
      } else if (moving) {
        const to = [at[0] + Math.sin(yaw) * dt * 5, at[1] + Math.cos(yaw) * dt * 5].map(v => Math.max(-HALF + 6, Math.min(HALF - 6, v)));
        // Un mur, l'eau ou une paroi arrête le marcheur.
        if (d.blocked(at[0], at[1]) || (!d.blocked(at[0] + Math.sin(yaw) * 2, at[1] + Math.cos(yaw) * 2) && (d.heightAt(...to) - d.heightAt(...at)) / (dt * 5 + 1e-6) < 1.4)) at = to;
      }
      lawn.place(at);
      const y = d.heightAt(...at) + EYE; camera.position.set(at[0], moving ? camera.position.y + (y - camera.position.y) * Math.min(1, dt * 8) : y, at[1]);
      camera.lookAt(at[0] + Math.sin(yaw) * Math.cos(pitch), camera.position.y + Math.sin(pitch), at[1] + Math.cos(yaw) * Math.cos(pitch));
    } else {
      controls.target.x = Math.max(-HALF, Math.min(HALF, controls.target.x)); controls.target.z = Math.max(-HALF, Math.min(HALF, controls.target.z));
      const lift = d.heightAt(controls.target.x, controls.target.z) + 4 - controls.target.y; controls.target.y += lift * 0.15; camera.position.y += lift * 0.15;
      controls.update();
      const { x, z } = camera.position, inside = Math.max(Math.abs(x), Math.abs(z)) < HALF, floor = (inside || !d.farAt ? d.heightAt(x, z) : d.farAt(x, z)) + 4;
      if (camera.position.y < floor) camera.position.y = floor;
    }
    const spot = walking ? { x: at[0], z: at[1] } : controls.target, out = Math.max(Math.abs(spot.x), Math.abs(spot.z)) > HALF * 0.72;
    if (out !== edge) onEdge(edge = out);
    if (camera.position.distanceTo(lodAt) > 15) { lodAt.copy(camera.position); for (const c of woods) { const away = c.center.distanceTo(camera.position); c.pair[0].visible = c.pair[1].visible = away < near; c.pair[2].visible = away >= near && away < near * 2.6; c.pair[3].visible = away >= near * 2.6; } }
    // Téléphone à la peine : on baisse la finesse de l'image plutôt que la fluidité, et tout de suite si une image prend plus d'un cinquième de seconde.
    if (drew) {
      slow = dt > 0.045 ? slow + 1 : Math.max(0, slow - 2); lag = gap > 0.2 ? lag + 1 : 0; quick = gap < 0.045 ? quick + 1 : 0;
      if (quick > 30) heavy = false;
      if (lag > 2) { heavy = true; lag = 0; if (ratio > 0.6) { ratio = Math.max(0.6, ratio * 0.6); renderer.setPixelRatio(ratio); size(); } }
      else if (slow > 45 && ratio > 1) { ratio = Math.max(1, ratio - 0.3); renderer.setPixelRatio(ratio); size(); slow = 0; }
    }
    // Rien ne bouge : l'eau et les nuages se contentent de douze images par seconde, et un téléphone trop lent ne redessine plus. Il reste ainsi disponible, et la batterie aussi.
    if (dirty || held || moving || camera.position.distanceToSquared(seenAt) > 1e-4 || Math.abs(camera.quaternion.dot(seenTo)) < 1 - 1e-8) { changed = now; seenAt.copy(camera.position); seenTo.copy(camera.quaternion); }
    drew = dirty || now - changed < (heavy ? 1 : 500) || (!heavy && now - drawn > 80);
    if (!drew) return;
    dirty = false; drawn = now;
    dome.position.copy(camera.position);
    renderer.render(scene, camera);
  };
  // L'ombre est calculée une fois, avec les arbres détaillés cachés pour rester légère.
  for (const c of woods) c.pair[0].visible = c.pair[1].visible = c.pair[3].visible = false;
  controls.update(); renderer.render(scene, camera);
  frame = requestAnimationFrame(tick);

  return {
    camera, controls, scene, credit: d.credit, stats: { trees: d.trees.length, buildings: d.homes.length, water: !!river, route: !!parts.length },
    walk(on) { dirty = true; on ? startWalk() : stopWalk(); lawn.mesh.visible = on; if (trace) { trace.visible = !on; for (const m of path0) m.visible = on; } }, move(on) { moving = on; },
    here: () => d.frame.toLonLat(...(walking ? at : [controls.target.x, controls.target.z])),
    close() {
      if (closed) return; closed = true; cancelAnimationFrame(frame); watch.disconnect(); controls.dispose();
      canvas.removeEventListener("pointerdown", down); removeEventListener("pointermove", drag); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
      scene.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); light.shadow.map?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    }
  };
}
