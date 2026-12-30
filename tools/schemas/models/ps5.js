import * as K from '../kit.js';
const { slab, box, cyl, ring, ball, torus, tube, wires, dome, fan, circ, rr, text, parts, screw } = K;
const pol = (x, y, r, a) => [x + Math.cos((a * Math.PI) / 180) * r, y + Math.sin((a * Math.PI) / 180) * r];
const P = (a) => a.map((v) => v.toFixed(2)).join(' ');
// Prises vues sur la tranche arrière, tournée vers la personne.
const ports = (flip) => {
  const X = (x, w) => (flip ? 320 - x - w : x), Y = 162;
  const plate = (x, w, z = 15, h = 18) => box(X(x, w), Y, w, 3.2, z, h, 'black2', 0.5, 0.3);
  plate(222, 34); box(X(228, 20), Y + 2.6, 20, 1.2, 20, 9, 'gloss', 0.4, 0.2); [232, 240].forEach((x) => box(X(x, 5), Y + 3.4, 5, 0.8, 22, 5, 'hole', 0.4, 0.1));
  plate(140, 74); box(X(196, 13), Y + 2.8, 13, 0.8, 22, 4, 'chrome', 0.3, 0.1); box(X(197.5, 10), Y + 3.2, 10, 0.8, 22.8, 2.4, 'hole', 0.3, 0.1);
  box(X(176, 11), Y + 2.8, 11, 0.8, 20, 8, 'chrome', 0.3, 0.1); box(X(177.2, 8.6), Y + 3.2, 8.6, 0.8, 21, 6, 'hole', 0.3, 0.1);
  [158, 143].forEach((x) => { box(X(x, 12), Y + 2.8, 12, 0.8, 21.5, 5, 'chrome', 0.3, 0.1); box(X(x + 1, 10), Y + 3.2, 10, 0.8, 23.4, 1.8, 'blueF', 0.2, 0.1); });
};
const wave = 'M42 38 Q100 24 160 28 Q224 24 280 40 Q288 100 282 160 Q220 172 160 166 Q96 172 38 160 Q34 96 42 38 Z';
const lower = 'M44 40 Q100 28 160 32 Q224 28 278 42 Q286 100 280 158 Q220 170 160 164 Q96 170 40 158 Q36 96 44 40 Z';
/** Console couchée, prises vers la personne. */
const lying = (right) => () => {
  slab(lower, 0, 4, 'white', 1.6);
  box(52, 40, 216, 118, 4, 38, 'black', 14, 2.5);
  for (let i = 0; i < 44; i++) for (const [z, h] of [[7, 14], [23, 15]]) box(60 + i * 4.6, 156, 1.8, 8, z, h, 'dark', 0.3, 0.2);
  ports(!right);
  box(58, 46, 204, 106, 41, 1.6, 'navy', 10, 0.6); shroudOn(right ? 118 : 206, 98, 0.62, 42);
  box(right ? 190 : 66, 56, 62, 34, 42, 1.6, 'steelL', 3); box(right ? 196 : 72, 100, 54, 40, 42, 1.2, 'grey', 3);
};
const facade = (mirror) => () => {
  const m = dome(wave, 44, 3, 3, 'white', (x, y) => 5.5 * Math.cos(((mirror ? 320 - x : x) - 40) / 45) + 5 - (Math.abs(y - 100) / 70) ** 3 * 3);
  m.name = 'f';
};
// ventilateur et carter
function shroudOn(x, y, k, z) {
  cyl(x, y, 66 * k, z, 1.2, 'hole'); fan(x, y, 58 * k, z + 1, 5 * k, 23, 'black2', 0.36);
  spokes(x, y, k, z + 6 * k);
}
function spokes(x, y, k, z) {
  for (const [r1, r2] of [[56, 66], [43, 47.5], [31, 36]]) ring(x, y, r1 * k, r2 * k, z, 1.6 * k, 'satin', 0.6 * k);
  for (let i = 0; i < 8; i++) { const a = i * 45, q = (r, t) => P(pol(x, y, r * k, a + t)); slab(`M${q(20, -9)} Q${q(38, 2)} ${q(60, 20)} L${q(60, 27)} Q${q(38, 10)} ${q(20, 7)} Z`, z + 0.1, 1.6 * k, 'satin', 0.5 * k); }
  cyl(x, y, 25 * k, z + 0.2, 1.8 * k, 'satin', 24.4 * k);
}
const C = [159, 101];
const ear = (x, y) => { const a = Math.atan2(y - C[1], x - C[0]), u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], d = Math.hypot(x - C[0], y - C[1]); const q = (r, w) => P([C[0] + u[0] * r + n[0] * w, C[1] + u[1] * r + n[1] * w]);
  slab(`M${q(59, -24)} Q${q(70, -9)} ${q(d - 3, -6)} Q${q(d + 7, -5)} ${q(d + 7, 0)} Q${q(d + 7, 5)} ${q(d - 3, 6)} Q${q(70, 9)} ${q(59, 24)} Z M${q(68, -4)} L${q(68, 4)} L${q(74, 3)} L${q(74, -3)} Z`, 15, 1.6, 'satin', 0.4); };
const shroud = () => { [[95, 53], [206, 36], [113, 165], [224, 148]].forEach(([x, y]) => { ear(x, y); cyl(x, y, 3.2, 16.6, 0.3, 'hole'); }); spokes(...C, 1, 15); };
const bigFan = () => {
  fan(...C, 56, 1, 10, 23, 'black2', 0.42); ring(...C, 52, 69, 10.5, 1.4, 'satin', 0.4);
  [10, 100, 190, 280].forEach((a) => { const q = (r, t) => P(pol(...C, r, a + t)); slab(`M${q(24, -12)} L${q(54, -5)} L${q(54, 5)} L${q(24, 12)} Z`, 10.6, 1, 'satin', 0.3); });
  ring(...C, 23, 30, 9.5, 1.2, 'pcb', 0.3); cyl(...C, 25, 11, 2, 'chip', 24.4); box(C[0] + 40, C[1] + 38, 7, 7, 11.8, 0.2, 'gold', 0.2, 0.05);
};
const zoom = (holeOnly) => () => {
  const out = 'M-20 4 H210 Q254 8 254 56 V230 H-20 Z';
  slab(`${out} ${circ(...C, 70)}`, 0, 8, 'navy', 1.5); slab(out, -6, 5, 'black2', 1);
  slab(`${out} M-30 13 V240 H245 V58 Q245 16 208 13 Z`, 7.6, 2.4, 'navy', 0.7);
  cyl(...C, 69, -1.4, 0.6, 'black2'); if (holeOnly) { box(120, 72, 78, 60, -0.9, 0.8, 'pcb', 3, 0.2); parts(122, 74, 74, 56, -0.1, 34); }
  slab('M-20 18 H88 V40 Q60 44 -20 46 Z', 7.8, 2.4, 'satin', 0.7); cyl(80, 26, 5.2, 10, 0.6, 'dark'); screw(80, 26, 10.4, 3.4, 'torx', 'black');
  slab('M28 62 L52 60 L84 128 L112 178 H92 L66 138 Z', 7.7, 1, 'navy', 0.4); slab('M210 160 H228 L240 206 H218 Z', 7.7, 0.8, 'navy', 0.3);
  text(176, 180, 32, 11, 8.1, 'WARNING\nHigh voltage', { fg: '#8b8d9b', size: 0.55 });
  [[232, 88], [236, 112], [232, 134], [18, 60], [40, 104], [130, 24], [24, 126]].forEach(([x, y]) => box(x, y, 7, 5, 7.9, 0.4, 'hole', 1, 0.1)); [[190, 22], [238, 56], [240, 166], [14, 88]].forEach(([x, y]) => { cyl(x, y, 4, 8, 0.4, 'dark'); cyl(x, y, 2.6, 8.3, 0.3, 'hole'); });
  [[95, 53], [206, 36], [113, 165], [224, 148]].forEach(([x, y]) => { cyl(x, y, 5, 7, 5.5, 'navy'); cyl(x, y, 2.2, 12.5, 0.2, 'hole'); });
  slab('M84 160 L112 158 L122 176 L92 200 L76 190 Z', 8, 0.3, 'hole', 0.1);
};
const cover = () => { slab('M-20 154 H70 Q82 154 88 160 L112 172 L104 196 Q98 204 84 204 H-20 Z', 8.4, 1.8, 'black', 0.5); };
const cable = () => { wires([[136, 128, 12], [126, 148, 14], [112, 168, 11], [102, 180, 10], [98, 190, 10]], ['wireK', 'wireR', 'copper', 'wireK'], 1.8); box(122, 148, 9, 3, 13, 2.4, 'white', 1, 0.3); };
const conn = () => { box(90, 182, 18, 11, 9, 5, 'white', 1); [93, 97, 101, 105].forEach((x) => box(x - 0.6, 183, 1.4, 5, 14, 0.4, 'hole', 0.2, 0.1)); };
const louvres = () => {
  slab('M60 1 H206 Q256 4 256 56 V212 H244 V60 Q244 14 204 12 H60 Z M62 4 V9 H205 Q247 12 247 58 V210 H252 V56 Q252 7 206 4 Z', 9, 5, 'black', 0.8);
  const path = []; for (let x = 66; x < 200; x += 11) path.push([x, 6.5, 0]); for (let a = -80; a < 0; a += 14) path.push([...pol(205, 56, 45, a), 90 + a]); for (let y = 62; y < 206; y += 11) path.push([250, y, 90]);
  path.forEach(([x, y, a]) => { const R = (dx, dy) => { const t = (a * Math.PI) / 180; return P([x + dx * Math.cos(t) - dy * Math.sin(t), y + dx * Math.sin(t) + dy * Math.cos(t)]); }; slab(`M${R(-5, 4.4)} L${R(4, -4.4)} L${R(6, -4.4)} L${R(-1, 4.4)} Z`, 9.5, 5.5, 'dark', 0.5); });
};
const spud = (x, y, z, dir = 1) => () => K.spudger(x, y, z, dir);
const under = (stand) => () => {
  slab('M44 62 Q160 50 276 62 Q290 100 276 138 Q160 150 44 138 Q30 100 44 62 Z', 0, 12, 'black', 3);
  // tranches des deux façades blanches
  slab('M34 52 Q100 40 160 46 Q220 40 286 52 L282 66 Q220 58 160 62 Q100 58 38 66 Z', 0, 20, 'white', 3);
  slab('M34 148 Q100 160 160 154 Q220 160 286 148 L282 134 Q220 142 160 138 Q100 142 38 134 Z', 0, 20, 'white', 3);
  for (let i = 0; i < 16; i++) { box(48 + i * 3.4, 70, 1.6, 60, 11.6, 1.2, 'black2', 0.4, 0.2); box(220 + i * 3.4, 70, 1.6, 60, 11.6, 1.2, 'black2', 0.4, 0.2); }
  if (!stand) { cyl(160, 100, 7, 12, 0.4, 'dark'); cyl(160, 100, 4.5, 12.2, 0.4, 'hole'); }
};
const disc = (x, y, z, R = 46) => {
  cyl(x, y, R, z, 7, 'black', R - 1.5); cyl(x, y, R * 0.8, z + 7, 0.6, 'dark');
  [30, 150, 270].forEach((a) => { const q = (r, t) => P(pol(x, y, r, a + t)); const r1 = R * 0.8, r2 = R * 0.93; slab(`M${q(r1, -32)} A${r1} ${r1} 0 0 1 ${q(r1, 32)} L${q(r2, 32)} A${r2} ${r2} 0 0 0 ${q(r2, -32)} Z`, z + 7, 1.4, 'rubber', 0.4); });
};
export const ps5 = {
  socle: { view: 'Console retournée, dessous vers toi.', base: under(true), screws: { A: [[160, 100, 24]] },
    moves: [{ draw: () => { disc(160, 100, 15, 50); cyl(160, 100, 11, 22, 1, 'black2'); slab('M184 100 l12 5 -7 16 -12 -5 Z', 22.4, 0.6, 'hole', 0.1); cyl(184, 110, 3.6, 23, 0.6, 'black'); slab('M196 116 q14 8 22 4 l3 8 q-14 6 -30 -4 Z', 12, 8, 'black', 1.5); }, d: [0, 0, 60], up: true, fade: true, arrow: [240, 110, 16] }] },
  bouchon: { tilt: 0, view: 'Le dessous du socle à gauche, le dessous de la console à droite.', base: () => { slab('M200 40 Q250 30 340 38 V60 Q250 52 202 60 Z', 0, 14, 'white', 3); slab('M200 160 Q250 170 340 162 V140 Q250 148 202 140 Z', 0, 14, 'white', 3); slab('M206 58 H340 V142 H206 Q198 100 206 58 Z', 0, 9, 'black', 2); for (let i = 0; i < 12; i++) box(284 + i * 3.4, 66, 1.6, 68, 8.8, 1.2, 'black2', 0.4, 0.2); cyl(250, 100, 9, 9, 0.4, 'dark'); cyl(250, 100, 6, 9.3, 0.4, 'hole'); },
    moves: [
      { draw: () => { disc(84, 100, 0, 56); cyl(84, 100, 9, 7, 1.4, 'black2'); cyl(84, 100, 5, 8.4, 0.3, 'hole'); box(100, 94, 32, 38, 7.5, 0.5, 'hole', 3, 0.1); box(104, 98, 24, 30, 7.8, 0.6, 'black2', 2, 0.2); }, rot: -50, origin: [84, 100], t: [0.75, 0.97], noShadow: true },
      { draw: () => { cyl(114, 106, 7, 9, 5, 'dark', 6.4); box(109.5, 105, 9, 2, 14, 0.4, 'hole', 0.5, 0.1); }, d: [136, -6], arrow: [146, 92], t: [0.38, 0.7] },
      { draw: () => screwSide(122.5, 160, 10), d: [0, -48], fade: true, t: [0.05, 0.32] },
    ] },
  gauche: { tilt: 48, off: 14, view: 'Console couchée, façade gauche au-dessus. Prises vers toi, à droite.', base: lying(true), moves: [{ draw: facade(false), d: [48, 0, 6], arrow: [138, 100, 54] }], rings: [[56, 150, 50]] },
  droite: { tilt: 48, off: 14, view: 'Console couchée, façade droite au-dessus. Prises vers toi, à gauche.', base: lying(false), moves: [{ draw: facade(true), d: [-48, 0, 6], arrow: [182, 100, 54] }], rings: [[264, 150, 50]] },
  grille: { view: '', base: () => { zoom()(); bigFan(); cable(); cover(); shroud(); }, moves: [{ draw: louvres, d: [0, 0, 40], up: true, fade: true, t: [0.45, 0.95], arrow: [286, 130, 10] }, { draw: spud(238, 70, 20, -1), from: [-44, 0, 0], t: [0.05, 0.35] }], rings: [[240, 70, 20]] },
  carter: { base: () => { zoom()(); bigFan(); cable(); cover(); shroud(); }, screws: { B: [[95, 53, 17], [113, 165, 17]], C: [[206, 36, 17]], D: [[224, 148, 17]] } },
  carter2: { base: () => { zoom()(); bigFan(); cable(); cover(); }, moves: [{ draw: shroud, d: [0, 0, 46], up: true, fade: true, arrow: [284, 130, 10] }] },
  cache: { base: () => { zoom()(); bigFan(); cable(); conn(); }, moves: [{ draw: cover, d: [0, 0, 36], up: true, fade: true, t: [0.45, 0.95], arrow: [40, 176, 10] }, { draw: spud(108, 178, 12), from: [48, 0, 0], t: [0.05, 0.35] }] },
  ventilo: { base: () => { zoom(true)(); }, moves: [{ draw: bigFan, d: [0, 0, 46], up: true, fade: true, t: [0.5, 0.95], arrow: [284, 130, 10] }, { draw: () => { cable(); conn(); }, d: [0, 0, 26], up: true, fade: true, t: [0.05, 0.45], arrow: [66, 190, 10] }] },
};
for (const k of ['grille', 'carter', 'carter2', 'cache', 'ventilo']) ps5[k].view = 'Zoom sur le ventilateur. Son câble sort en bas à gauche.';
function screwSide(x, y, z) { K.flatScrew(x, y, z, 7, 26); }
