import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
export const W = 320, H = 200, view = { tilt: 32, off: 12, zoom: 1 };
const SS = +(new URLSearchParams(location.search).get('ss') ?? 6), KEY = SS < 5 ? 4 : 9; // 6 : 1920 x 1200
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W * SS, H * SS); renderer.setClearColor(0, 0);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.8;
// Studio : dôme gris doux, plus clair à gauche, avec deux boîtes à lumière basses.
const studio = () => {
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(100, 48, 32), p = g.attributes.position, col = [];
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i).normalize(), k = 0.16 + 0.34 * Math.max(0, v.z) + 0.25 * Math.max(0, -v.x * 0.7 + v.y * 0.7) ** 2; col.push(k, k * 1.01, k * 1.04); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, h, k] of [[-80, 30, 25, 50, 30, 5], [30, 85, 30, 70, 18, 4], [70, -50, 20, 30, 20, 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
  return s;
};
const env = new THREE.PMREMGenerator(renderer).fromScene(studio(), 0.02).texture;
const rnd = ((s) => () => ((s = (s * 16807) % 2147483647) / 2147483647))(7);

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
const grain = canvasTex(256, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let i = 0; i < d.data.length; i += 4) { const v = 110 + rnd() * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }, false);
grain.repeat.set(1 / 40, 1 / 40);
const brush = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#999'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 60},${rnd() > 0.5 ? 255 : 60},${rnd() > 0.5 ? 255 : 60},${rnd() * 0.12})`; g.fillRect(rnd() * w - 60, rnd() * h, 60 + rnd() * 260, 1); } }, false);
brush.repeat.set(1 / 120, 1 / 120);
const pcbTex = (base, line) => { const t = canvasTex(1024, 1024, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineCap = 'round';
  for (let i = 0; i < 420; i++) { let x = Math.floor(rnd() * 64) * 16, y = Math.floor(rnd() * 64) * 16; g.lineWidth = 1.5 + rnd() * 2; g.globalAlpha = 0.35 + rnd() * 0.4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { const L = 16 * (1 + Math.floor(rnd() * 5)), a = Math.floor(rnd() * 8) * Math.PI / 4; x += Math.cos(a) * L; y += Math.sin(a) * L; g.lineTo(x, y); } g.stroke(); g.globalAlpha = 0.8; g.fillStyle = '#c9b46a'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; }); t.repeat.set(1 / 150, 1 / 150); return t; };
const std = (o) => new THREE.MeshPhysicalMaterial({ envMap: env, envMapIntensity: 1, side: THREE.DoubleSide, ...o });
const matte = (color, rough = 0.62, bump = 0.6) => std({ color, roughness: rough, bumpMap: grain, bumpScale: bump, specularIntensity: 0.6 });
export const MAT = {
  black: matte('#24262d', 0.5), black2: matte('#15161a', 0.7), dark: matte('#34363e'), navy: matte('#2b2e3a', 0.5), rubber: matte('#0e0f11', 0.9),
  gloss: std({ color: '#0c0d10', roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }),
  white: matte('#e9ebf0', 0.45, 0.25), white2: matte('#cfd3dc', 0.5, 0.25), ivory: matte('#efe9d8', 0.5, 0.1), grey: matte('#8b8f99', 0.5, 0.3),
  steel: std({ color: '#c3c9cc', metalness: 0.85, roughness: 0.38, roughnessMap: brush, bumpMap: brush, bumpScale: 0.25 }),
  satin: std({ color: '#cdd8dc', metalness: 0.45, roughness: 0.4, bumpMap: grain, bumpScale: 0.1 }), steelL: std({ color: '#c9d0d2', metalness: 0.55, roughness: 0.42, bumpMap: brush, bumpScale: 0.15 }),
  chrome: std({ color: '#d5d8dc', metalness: 1, roughness: 0.18 }), screw: std({ color: '#8d9096', metalness: 1, roughness: 0.3 }), gold: std({ color: '#d9ab45', metalness: 1, roughness: 0.28 }),
  copper: std({ color: '#c9743f', metalness: 1, roughness: 0.3 }),
  pcb: std({ map: pcbTex('#1c6b38', '#2f8a4d'), roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 }), pcbD: std({ map: pcbTex('#0f4526', '#1f6a3c'), roughness: 0.4, clearcoat: 0.5 }), pcbB: std({ map: pcbTex('#1d2024', '#3a3f45'), roughness: 0.4 }),
  chip: std({ color: '#1b1c1f', roughness: 0.35 }), amber: std({ color: '#c9772a', roughness: 0.32, clearcoat: 0.6 }), blueF: std({ color: '#3f86c9', roughness: 0.35, clearcoat: 0.5 }), pinkF: matte('#e3cfd0', 0.5, 0),
  hole: std({ color: '#050506', roughness: 0.95 }), battery: matte('#3a3c42', 0.4, 0.1), batteryG: std({ color: '#7d8186', metalness: 0.4, roughness: 0.42 }), paper: matte('#f1f1ee', 0.8, 0.05), foam: matte('#4a4a4c', 1, 3), putty: matte('#6fc3bb', 0.6, 0.2),
  red: matte('#e8432f', 0.5, 0.2), blue: matte('#1fa3cf', 0.5, 0.2), pink: matte('#ef4a63', 0.5, 0.2), pink2: matte('#c93350', 0.55, 0.2), green: std({ color: '#2fae3c', roughness: 0.4, emissive: '#0c4a12' }), clear: std({ color: '#dfe6f0', roughness: 0.12, clearcoat: 1 }),
  wireR: matte('#c62f2f', 0.45, 0), wireK: matte('#17181b', 0.45, 0), wireW: matte('#e6e6e6', 0.45, 0), tool: matte('#1a1b1e', 0.55, 0.3), pick: std({ color: '#1668e8', roughness: 0.35 }), yellow: matte('#e6c321', 0.6, 0.1),
};
// Repère : x à droite, y vers l'arrière de l'écran dans three, donc -y du dessin. z vers la caméra.
const shapesOf = (d) => { const paths = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${d}"/></svg>`).paths; return paths.flatMap((q) => SVGLoader.createShapes(q)); };
export const rr = (x, y, w, h, r = 3) => { r = Math.min(r, w / 2, h / 2); return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`; };
export const circ = (x, y, r) => `M${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y} Z`;
let G; // groupe en cours
const add = (geo, mat) => { const m = new THREE.Mesh(geo, typeof mat === 'string' ? MAT[mat] : mat); m.castShadow = m.receiveShadow = true; G.add(m); return m; };
// Le miroir vertical inverse le sens des triangles : on le rétablit, sinon l'éclairage est faux.
const flipW = (g) => { for (const a of Object.values(g.attributes)) { const n = a.itemSize, d = a.array; for (let i = 0; i < a.count; i += 3) for (let k = 0; k < n; k++) { const p = (i + 1) * n + k, q = (i + 2) * n + k, t = d[p]; d[p] = d[q]; d[q] = t; } } };
/** Plaque découpée selon un tracé, avec arêtes adoucies. */
export function slab(d, z, h, mat, bevel = 0.8) {
  const b = Math.min(bevel, h / 2.2);
  const geo = new THREE.ExtrudeGeometry(shapesOf(d), { depth: Math.max(h - 2 * b, 0.01), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 3, curveSegments: 20 });
  geo.translate(0, 0, z + b); geo.scale(1, -1, 1); flipW(geo); return add(geo, mat);
}
export const box = (x, y, w, h, z, t, mat, r = 2, b = 0.8) => slab(rr(x, y, w, h, r), z, t, mat, b);
export function cyl(x, y, r, z, h, mat, r2 = r, seg = 48) { const g = new THREE.CylinderGeometry(r2, r, h, seg); g.rotateX(Math.PI / 2); g.translate(x, -y, z + h / 2); return add(g, mat); }
export function ring(x, y, r1, r2, z, h, mat, b = 0.4) { return slab(circ(x, y, r2) + circ(x, y, r1), z, h, mat, b); }
export function ball(x, y, r, z, mat, sz = 1) { const g = new THREE.SphereGeometry(r, 40, 24); g.scale(1, 1, sz); g.translate(x, -y, z); return add(g, mat); }
export function torus(x, y, r, t, z, mat) { const g = new THREE.TorusGeometry(r, t, 14, 60); g.translate(x, -y, z); return add(g, mat); }
export function tube(pts, r, mat) { const c = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, -y, z))); return add(new THREE.TubeGeometry(c, 60, r, 10), mat); }
export const wires = (pts, mats, gap = 2) => mats.forEach((m, i) => tube(pts.map(([x, y, z], k) => [x + (i - (mats.length - 1) / 2) * gap * (k === 0 ? 1 : 0.8), y + (k ? i * 0.5 : 0), z]), 0.85, m));
/** Nappe plate le long d'une courbe. */
export function flat(pts, w, mat) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, -y, z))), n = 50, pos = [], idx = [], up = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= n; i++) { const a = c.getPointAt(i / n), s = c.getTangentAt(i / n).cross(up).normalize().multiplyScalar(w / 2); pos.push(a.x + s.x, a.y + s.y, a.z, a.x - s.x, a.y - s.y, a.z); if (i < n) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(pos.filter((_, i) => i % 3 !== 2), 2)); g.setIndex(idx); g.computeVertexNormals(); add(g, mat);
  for (let k = 1; k < w - 0.5; k += 1.3) { const q = []; for (let i = 0; i <= 14; i++) { const a = c.getPointAt(i / 14), s = c.getTangentAt(i / 14).cross(up).normalize().multiplyScalar(k - w / 2); q.push([a.x + s.x, -(a.y + s.y), a.z + 0.05]); } tube(q, 0.14, 'gold'); }
}
/** Texte ou étiquette posée à plat. */
export function text(x, y, w, h, z, s, { fg = '#fff', bg = null, size = 0.7, bar = false } = {}) {
  const t = canvasTex(Math.round(w * 14), Math.round(h * 14), (g, cw, ch) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, cw, ch); } g.fillStyle = fg; const ls = s.split('\n'), lh = ch / (ls.length + (bar ? 1.6 : 0)); g.font = `600 ${lh * size}px sans-serif`; g.textBaseline = 'middle'; ls.forEach((v, i) => g.fillText(v, cw * 0.05, lh * (i + 0.5), cw * 0.9)); if (bar) for (let i = cw * 0.05; i < cw * 0.92; i += 3 + rnd() * 7) g.fillRect(i, ch - lh * 1.4, 1 + rnd() * 4, lh * 1.1); });
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(x + w / 2, -(y + h / 2), z + 0.08);
  const m = add(geo, std({ map: t, transparent: !bg, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 })); m.castShadow = false;
}
/** Volume bombé : la hauteur suit la distance au bord. */
export function dome(d, z, h, R, mat, f = null, cut = null, step = 0.5) {
  const c = document.createElement('canvas'), q = 1 / step; c.width = W * q; c.height = H * q; const g = c.getContext('2d', { willReadFrequently: true }); g.scale(q, q); g.fillStyle = '#fff'; g.fill(new Path2D(d), 'evenodd');
  const a = g.getImageData(0, 0, c.width, c.height).data, nw = c.width, nh = c.height, D = new Float32Array(nw * nh);
  for (let i = 0; i < nw * nh; i++) D[i] = a[i * 4 + 3] > 127 ? 1e6 : 0;
  const rel = (i, j, w) => { if (D[j] + w < D[i]) D[i] = D[j] + w; }, s2 = Math.SQRT2;
  for (let y = 1; y < nh - 1; y++) for (let x = 1; x < nw - 1; x++) { const i = y * nw + x; rel(i, i - 1, 1); rel(i, i - nw, 1); rel(i, i - nw - 1, s2); rel(i, i - nw + 1, s2); }
  for (let y = nh - 2; y > 0; y--) for (let x = nw - 2; x > 0; x--) { const i = y * nw + x; rel(i, i + 1, 1); rel(i, i + nw, 1); rel(i, i + nw + 1, s2); rel(i, i + nw - 1, s2); }
  let Z = new Float32Array(nw * nh); for (let i = 0; i < D.length; i++) { const u = Math.min((D[i] * step) / R, 1); Z[i] = D[i] ? h * Math.sqrt(1 - (1 - u) ** 2) : 0; }
  for (let k = 0; k < 14; k++) { const N = Z.slice(); for (let y = 1; y < nh - 1; y++) for (let x = 1; x < nw - 1; x++) { const i = y * nw + x; if (D[i] > 1.5) N[i] = (Z[i] * 2 + Z[i - 1] + Z[i + 1] + Z[i - nw] + Z[i + nw]) / 6; } Z = N; }
  if (cut) { g.globalCompositeOperation = 'destination-out'; g.fill(new Path2D(cut)); const b = g.getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < nw * nh; i++) if (b[i * 4 + 3] < 128) D[i] = 0; }
  const pos = [], uv = [], idx = [], id = new Int32Array(nw * nh).fill(-1); let n = 0;
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const i = y * nw + x; if (D[i]) { id[i] = n++; const px = x * step, py = y * step; pos.push(px, -py, z + Z[i] + (f ? f(px, py) : 0)); uv.push(px, py); } }
  for (let y = 0; y < nh - 1; y++) for (let x = 0; x < nw - 1; x++) { const i = y * nw + x, A = id[i], B = id[i + 1], C = id[i + nw], E = id[i + nw + 1]; if (A >= 0 && B >= 0 && C >= 0) idx.push(A, C, B); if (B >= 0 && C >= 0 && E >= 0) idx.push(B, C, E); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); const m = add(geo, mat); m.hAt = (x, y) => { const i = Math.round(y / step) * nw + Math.round(x / step); return z + (Z[i] || 0) + (f ? f(x, y) : 0); }; return m;
}
/** Composants électroniques semés dans un rectangle, hors des zones à éviter. */
export function parts(x, y, w, h, z, n, avoid = []) {
  const taken = [...avoid]; let k = 0;
  for (let t = 0; t < n * 12 && k < n; t++) { const big = rnd() > 0.8, a = big ? 7 + rnd() * 7 : 1.4 + rnd() * 2.6, b = big ? 6 + rnd() * 6 : 1 + rnd() * 1.6, px = x + rnd() * (w - a), py = y + rnd() * (h - b); if (taken.some(([ax, ay, aw, ah]) => px < ax + aw + 1 && px + a + 1 > ax && py < ay + ah + 1 && py + b + 1 > ay)) continue; taken.push([px, py, a, b]); k++; if (big) box(px, py, a, b, z, 1.4, 'chip', 0.4, 0.2); else box(px, py, a, b, z, 0.8, rnd() > 0.5 ? 'ivory' : rnd() > 0.5 ? 'copper' : 'chip', 0.2, 0.1); }
}
export const cap = (x, y, r, z) => { cyl(x, y, r, z, r * 1.7, 'chrome'); cyl(x, y, r * 0.82, z + r * 1.7, 0.15, 'steelL'); };
export function fan(x, y, r, z, h, n, mat = 'black2', hub = 0.34) {
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, P = (q, t) => `${x + Math.cos(a + t) * r * q} ${y + Math.sin(a + t) * r * q}`; slab(`M${P(hub, 0)} Q${P(0.68, 0.16)} ${P(1, 0.5)} L${P(1, 0.5 + 1.1 / n)} Q${P(0.68, 0.16 + 1.6 / n)} ${P(hub, 2 / n)} Z`, z + h * 0.3, h * 0.6, mat, 0.3); }
  cyl(x, y, r * hub, z, h, mat); cyl(x, y, r * hub * 0.86, z + h, 0.4, 'dark');
}
export function screw(x, y, z, r, head, mat = 'screw', rot = 0, shaft = 0) {
  if (shaft) { cyl(x, y, r * 0.42, z - shaft, shaft, mat); for (let k = 0.6; k < shaft - 1; k += 1.1) torus(x, y, r * 0.44, 0.35, z - k, mat); }
  cyl(x, y, r, z, r * 0.35, mat, r * 0.96); cyl(x, y, r * 0.96, z + r * 0.35, r * 0.18, mat, r * 0.78);
  const t = z + r * 0.53, bar = (a, w, l, o = 0) => { const g = new THREE.BoxGeometry(l, w, 0.3); g.translate(o, 0, 0); g.rotateZ(a + rot); g.translate(x, -y, t + 0.02); add(g, 'hole').castShadow = false; };
  if (head === 'croix') [0, Math.PI / 2].forEach((a) => bar(a, r * 0.24, r * 1.1)); else if (head === 'fente') bar(0, r * 0.24, r * 1.5); else if (head === 'tri') [0, 1, 2].forEach((i) => bar(Math.PI / 2 + (i * 2 * Math.PI) / 3, r * 0.24, r * 0.6, r * 0.3)); else if (head === 'gamebit') { cyl(x, y, r * 0.62, t, r * 0.4, mat, r * 0.62, 6); } else { cyl(x, y, r * 0.42, t - 0.1, 0.15, 'hole'); [0, 1, 2].forEach((i) => bar((i * Math.PI) / 3, r * 0.26, r * 1.12)); cyl(x, y, r * 0.13, t, 0.3, mat); }
}
const lights = () => { const g = new THREE.Group(); const key = KEY; for (let i = 0; i < key; i++) { const a = (i / key) * Math.PI * 2, L = new THREE.DirectionalLight('#fff6ea', 2.3 / key); L.position.set(-30 + Math.cos(a) * 40, 150 + Math.sin(a) * 40, 230); L.target.position.set(160, -100, 0); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); Object.assign(L.shadow.camera, { left: -210, right: 210, top: 160, bottom: -160, near: 20, far: 600 }); L.shadow.bias = -0.0008; L.shadow.normalBias = 0.35; g.add(L, L.target); } const F = new THREE.DirectionalLight('#dfe8ff', 1.6); F.position.set(230, -420, 150); F.target.position.set(160, -100, 0); g.add(F, F.target); const S = new THREE.PointLight('#ffffff', 26000, 0, 2); S.position.set(60, -10, 130); g.add(S); g.add(new THREE.HemisphereLight('#ffffff', '#6b7080', 0.55)); return g; };
const L0 = lights();
const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 1, 2000);
const rad = () => (view.tilt * Math.PI) / 180;
const aim = () => { const T = rad(); Object.assign(cam, { left: -W / 2 / view.zoom, right: W / 2 / view.zoom, top: H / 2 / view.zoom + view.off, bottom: -H / 2 / view.zoom + view.off }); cam.position.set(160, -100 - Math.sin(T) * 800, Math.cos(T) * 800); cam.up.set(0, 1, 0); cam.lookAt(160, -100, 0); cam.updateProjectionMatrix(); };
const r1 = (v) => Math.round(v * 10) / 10;
export const at = ([x, y, z = 0]) => [r1(160 + view.zoom * (x - 160)), r1(100 + view.zoom * (view.off + (y - 100) * Math.cos(rad()) - z * Math.sin(rad())))];
export const by = ([x, y, z = 0]) => [r1(view.zoom * x), r1(view.zoom * (y * Math.cos(rad()) - z * Math.sin(rad())))];
export const inFrame = ([x, y]) => [Math.min(304, Math.max(16, x)), Math.min(186, Math.max(16, y))];
export function render(fns) {
  aim(); const scene = new THREE.Scene(); G = new THREE.Group(); fns.forEach((f) => f()); scene.add(G, L0); renderer.render(scene, cam);
  const c = document.createElement('canvas'); c.width = W * 3.75; c.height = H * 3.75; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(renderer.domElement, 0, 0, c.width, c.height);
  G.traverse((m) => m.geometry?.dispose()); return c;
}
export function shadowOf(c) {
  const o = document.createElement('canvas'); o.width = W * 1.5; o.height = H * 1.5; const g = o.getContext('2d'); g.filter = 'blur(5px)'; g.drawImage(c, 0, 0, o.width, o.height); g.filter = 'none'; g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0b0a12'; g.fillRect(0, 0, o.width, o.height); return o;
}
/** Vis posée sur le côté, tête en haut du dessin. */
export function flatScrew(x, y, z, r, len, mat = 'screw') {
  const turn = (g) => { g.translate(x, -y, z); return add(g, mat); };
  turn(new THREE.CylinderGeometry(r * 0.8, r, r * 0.6, 40).translate(0, r * 0.3, 0)); turn(new THREE.CylinderGeometry(r * 0.4, r * 0.36, len, 24).translate(0, -len / 2, 0));
  for (let k = 3; k < len - 1; k += 1.5) { const g = new THREE.TorusGeometry(r * 0.42, 0.4, 8, 30); g.rotateX(Math.PI / 2); turn(g.translate(0, -k, 0)); }
}
/** Spatule en nylon noir dont la pointe est en x, y. Vient de la droite, ou de la gauche si dir vaut -1. */
export function spudger(x, y, z, dir = 1) { const X = (v) => x + v * dir; slab(`M${X(0)} ${y - 2.6} L${X(12)} ${y - 4} Q${X(40)} ${y - 5} ${X(130)} ${y - 4.4} V${y + 4.4} Q${X(40)} ${y + 5} ${X(12)} ${y + 4} L${X(0)} ${y + 2.6} Z`, z, 5.5, 'tool', 1.8); }
/** Médiator bleu, pointe en x, y. */
export function pick(x, y, z, rot = 0) { const m = slab('M0 0 Q14 2 21 13 Q23 22 16 26 Q2 26 -4 16 Q-5 5 0 0 Z', 0, 1.8, 'pick', 0.7); m.geometry.rotateZ((-rot * Math.PI) / 180); m.geometry.translate(x, -y, z); return m; }

/** Perforations en quinconce, posées à fleur d'une surface, limitées à un tracé. */
export function perf(d, rr0, pitch, z, mat = 'hole', dx = 0) {
  const g2 = document.createElement('canvas').getContext('2d'), q = new Path2D(d), pts = [];
  for (let j = 0, y = 0; y < H; y += pitch * 0.87, j++) for (let x = (j % 2) * pitch * 0.5 + dx; x < W; x += pitch) if (g2.isPointInPath(q, x, y, 'evenodd') && !(typeof z === 'function' && z(x, y) < 0)) pts.push([x, y]);
  const g = new THREE.CircleGeometry(rr0, 14), m = new THREE.InstancedMesh(g, MAT[mat], pts.length), M = new THREE.Matrix4();
  pts.forEach(([x, y], i) => m.setMatrixAt(i, M.makeTranslation(x, -y, (typeof z === 'function' ? z(x, y) : z) + 0.06))); m.receiveShadow = true; G.add(m); return m;
}
/** Nervure en relief le long d'une ligne brisée. */
export const rib = (pts, r, z, mat) => pts.slice(1).forEach((b, i) => tube([[...pts[i], z], [...b, z]], r, mat));
/** Embouti rectangulaire. */
export const emboss = (x, y, w, h, z, mat) => box(x, y, w, h, z, 0.9, mat, 2, 0.45);
export const plug = (x, y, z, n = 4, tail = [[0, 0], [4, 14], [-4, 26]]) => { box(x - n * 1.5 - 1.5, y - 4, n * 3 + 3, 8, z, 5, 'ivory', 1); for (let i = 0; i < n; i++) box(x - n * 1.5 + 0.7 + i * 3, y - 3, 1.5, 4, z + 5, 0.3, 'hole', 0.2, 0.1); wires(tail.map(([dx, dy]) => [x + dx, y + 3 + dy, z + 3]), ['wireK', 'wireR', 'wireW', 'wireK', 'wireK'].slice(0, n), 2.4); };
/** Construit une forme sans la montrer, pour en lire le relief. */
export const quiet = (f) => { const keep = G; G = new THREE.Group(); const m = f(); G = keep; return m; };

/** Bande de 8 images d'une vis qui tourne, vue sous le même angle que les scènes. 24 x 44 par image, tête centrée en (12, 14). */
export function screwStrip(head, period, mat = 'screw') {
  const N = 8, k = 5, o = document.createElement('canvas'); o.width = 24 * N * k; o.height = 44 * k; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high';
  Object.assign(view, { tilt: 32, off: 0, zoom: 4 });
  for (let i = 0; i < N; i++) { render([() => screw(160, 100, 0, 9, head, mat, ((i / N) * period * Math.PI) / 180, 34)]); const s = SS * 4, q = renderer.domElement; g.drawImage(q, (160 - 160) * SS + (W / 2) * SS - 12 * s, (H / 2) * SS - 14 * s, 24 * s, 44 * s, i * 24 * k, 0, 24 * k, 44 * k); }
  return o;
}
