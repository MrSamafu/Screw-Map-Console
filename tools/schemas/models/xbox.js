import * as K from '../kit.js';
const { slab, box, cyl, ring, tube, wires, flat, fan, circ, rr, text, parts, screw, perf, rib, emboss } = K;
const deg = (x, y, r, a) => `${(x + Math.cos((a * Math.PI) / 180) * r).toFixed(1)} ${(y + Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`;
/** Ventilateur axial à grandes pales larges. */
const axial = (x, y, r, z, n = 7) => { for (let i = 0; i < n; i++) { const a = (i * 360) / n; slab(`M${deg(x, y, r * 0.3, a)} Q${deg(x, y, r * 0.7, a - 14)} ${deg(x, y, r, a + 2)} A${r} ${r} 0 0 1 ${deg(x, y, r, a + 44)} Q${deg(x, y, r * 0.7, a + 26)} ${deg(x, y, r * 0.3, a + 34)} Z`, z + (i % 2) * 0.5, 1.6, 'dark', 0.6); } cyl(x, y, r * 0.34, z - 1, 5, 'black', r * 0.32); cyl(x, y, r * 0.24, z + 4, 0.3, 'dark'); };
// Series X couchée sur sa façade : l'arrière est vers la personne, la base en bas.
const PZ = 40;
const tower = () => { slab(`${rr(108, 2, 104, 192, 5)} ${rr(112, 6, 96, 184, 3)}`, 0, PZ, 'black', 1.6); box(108, 2, 104, 192, 0, 4, 'black', 5); box(116, 192, 88, 5, 4, 30, 'black2', 2, 1); };
const vents = [[117, 127, 29, 52], [174, 127, 29, 52]];
const hole = (x, y, w, h, z = PZ, r = 1) => box(x, y, w, h, z - 0.3, 0.5, 'hole', r, 0.1);
const panel = (bare) => () => {
  box(112.6, 6.6, 94.8, 182.8, PZ - 5, 5, 'black', 3, 0.8);
  vents.forEach(([x, y, w, h]) => perf(`M${x} ${y} H${x + w} V${y + h} H${x} Z`, 2.15, 4.9, PZ));
  hole(150, 16, 20, 4, PZ, 2);
  slab(rr(118, 105, 85, 16, 2), PZ - 0.2, 0.4, 'black2', 0.1); if (bare) { cyl(160, 113, 3.6, PZ, 0.5, 'dark'); cyl(160, 113, 2.4, PZ + 0.4, 0.2, 'green'); cyl(160, 181, 3.6, PZ, 0.5, 'dark'); cyl(160, 181, 2.4, PZ + 0.4, 0.2, 'green'); }
  // prises
  [129, 142].forEach((y) => { box(163, y, 5, 10, PZ - 0.2, 0.7, 'chrome', 0.6, 0.2); hole(164, y + 1, 3, 8, PZ + 0.6); }); box(162, 156, 8, 9, PZ - 0.2, 0.7, 'chrome', 0.6, 0.2); hole(163, 157, 6, 7, PZ + 0.6); hole(161.5, 168, 6, 9, PZ, 3);
  hole(152, 140, 4, 20); box(151, 164, 5, 11, PZ - 0.2, 0.7, 'chrome', 1, 0.2); hole(152, 165, 3, 9, PZ + 0.6);
};
const bigSt = () => { slab(rr(118.6, 105.6, 84, 14.8, 2), PZ + 0.8, 0.5, 'grey', 0.15); text(121, 107, 44, 12, PZ + 1.3, 'Console de jeux\nModèle 1882   12 V', { fg: '#e4e5e8', size: 0.6 }); text(172, 107, 28, 12, PZ + 1.3, 'N/S 0000', { fg: '#1d1e22', bg: '#a9acb5', bar: true }); };
const smallSt = () => slab(rr(143, 176.5, 34, 9, 4.4), PZ + 0.8, 0.5, 'grey', 0.15);
const guts = () => {
  tower(); box(113, 7, 94, 182, 4, 10, 'black2', 2); box(118, 12, 84, 6, 14, 14, 'black', 1); box(116, 24, 88, 24, 14, 18, 'black', 2, 1); box(120, 40, 80, 4, 32, 1.6, 'foam', 0.8, 0.3); slab('M116 50 H204 V60 H180 L172 56 H148 L140 60 H116 Z', 18, 12, 'black', 1);
  box(122, 64, 42, 40, 12, 16, 'steel', 6, 2); box(140, 74, 40, 62, 16, 13, 'steelL', 3, 1.2); box(144, 78, 32, 10, 29, 0.6, 'steel', 1, 0.2); for (let i = 0; i < 15; i++) box(166 + i * 2.3, 100, 1.1, 60, 12, 16, 'copper', 0.2, 0.1); box(116, 140, 46, 44, 12, 14, 'black', 2, 1); emboss(122, 146, 34, 30, 26, 'steel'); box(168, 166, 36, 18, 14, 12, 'pcb', 1, 0.3); parts(169, 167, 34, 16, 26, 12);
  flat([[130, 66, 29], [131, 90, 30], [128, 112, 28], [138, 128, 30]], 8, 'pinkF'); flat([[164, 92, 31], [168, 120, 31], [178, 134, 31], [196, 138, 29]], 9, 'steelL'); slab('M182 62 L190 62 L194 104 L186 150 L178 150 L185 104 Z', 28, 5, 'black', 1); K.plug(150, 70, 29, 4, [[0, 0], [-10, -8], [-14, -14]]);
};
// Zoom sur le haut ouvert.
const top = () => {
  slab(`M54 -4 H266 V230 H54 Z M62 4 V224 H258 V4 Z`, 0, 44, 'black', 2); box(54, -4, 212, 230, 0, 5, 'black', 2); for (let i = 0; i < 28; i++) box(72 + i * 6.4, 10, 3.6, 5, 5, 26, 'green', 1.4, 0.6); box(62, 5, 196, 4, 5, 34, 'black2', 0.6); slab(rr(146, 14, 34, 9, 4.5) + rr(149, 16, 28, 5, 2.5), 14, 20, 'black', 0.8);
  box(66, 104, 76, 110, 6, 18, 'steel', 14, 5); box(112, 122, 84, 84, 14, 17, 'steelL', 5, 2); [[126, 152], [144, 152], [162, 152]].forEach(([x, y]) => emboss(x, y, 10, 24, 30.6, 'steelL')); for (let i = 0; i < 20; i++) box(200 + i * 2.8, 116, 1.3, 100, 8, 20, 'copper', 0.2, 0.1); box(112, 112, 88, 8, 14, 15, 'pcb', 1, 0.3); parts(114, 113, 84, 6, 29, 14);
  flat([[96, 96, 30], [94, 124, 32], [92, 160, 30], [90, 210, 30]], 13, 'pinkF'); flat([[194, 118, 33], [196, 150, 34], [216, 168, 34], [252, 172, 32]], 15, 'steelL'); slab('M206 112 L220 112 L224 160 L214 220 H200 L210 160 Z', 31, 8, 'black', 1.5); box(172, 112, 24, 12, 26, 4, 'ivory', 1, 0.5);
};
const xFan = () => { box(66, 32, 188, 44, 10, 26, 'black', 3, 1.4); box(76, 62, 170, 9, 36, 2, 'foam', 1.5, 0.5); cyl(228, 48, 8, 35.8, 0.8, 'black2'); ring(228, 48, 5, 6, 36.4, 0.4, 'dark'); slab('M62 76 H258 V102 H222 L196 88 L180 86 L178 104 Q163 114 148 104 L146 86 L130 88 L104 102 H62 Z', 20, 12, 'black', 1.4); rib([[78, 82], [118, 82]], 1, 32, 'dark'); rib([[204, 82], [246, 82]], 1, 32, 'dark'); [[250, 94], [70, 94]].forEach(([x, y]) => { cyl(x, y, 6, 30, 3, 'black'); cyl(x, y, 2.6, 33, 0.2, 'hole'); }); cyl(163, 100, 10, 30, 3, 'black'); cyl(163, 100, 3, 33, 0.2, 'hole'); [[104, 92], [222, 92]].forEach(([x, y]) => cyl(x, y, 4, 31.8, 0.3, 'hole')); };
const xWire = () => { K.plug(184, 118, 32, 4, [[0, 0], [16, -6], [18, -20], [6, -28]]); };
const xTop = 'Zoom sur le haut de la console, vue de l’arrière.', rear = 'Console debout, vue de l’arrière. La base est en bas.';
export const seriesX = {
  stickers: { tilt: 22, off: 8, view: rear, base: () => { tower(); panel(true)(); }, moves: [{ draw: smallSt, d: [0, 0, 26], up: true, fade: true, t: [0.05, 0.45], arrow: [92, 184, 20] }, { draw: bigSt, d: [34, -24, 10], rot: 24, origin: [203, 113, PZ], t: [0.5, 0.95], arrow: [226, 96, 20] }], rings: [[126, 113, PZ]] },
  vis: { tilt: 22, off: 8, view: `${rear} La vis du milieu est sous le grand autocollant.`, base: () => { tower(); panel(true)(); }, screws: { A: [[160, 113, PZ + 1], [160, 181, PZ + 1]] } },
  panneau: { tilt: 22, off: 8, view: rear, base: guts, moves: [{ draw: panel(true), d: [0, 0, 60], up: true, fade: true, t: [0.45, 0.95], arrow: [242, 130, 20] }, { draw: () => K.spudger(114, 184, PZ, -1), from: [-36, 0, 0], t: [0.05, 0.35] }, { draw: () => K.spudger(206, 184, PZ, 1), from: [36, 0, 0], t: [0.05, 0.35] }], rings: [[118, 184, PZ], [202, 184, PZ]] },
  visventilo: { off: 22, view: xTop, base: () => { top(); xFan(); xWire(); }, screws: { B: [[163, 100, 34]], C: [[250, 94, 34], [70, 94, 34]] } },
  ventilo: { off: 22, view: xTop, base: top, moves: [{ draw: xFan, d: [0, 0, 56], up: true, fade: true, t: [0.5, 0.95], arrow: [288, 130, 20] }, { draw: xWire, d: [0, 0, 26], up: true, fade: true, t: [0.05, 0.42], arrow: [232, 148, 30] }] },
};
// Series S retournée, arrière en bas.
const Z = 30;
const sBox = () => { slab(`${rr(38, 32, 244, 136, 5)} ${rr(45, 39, 230, 122, 3)}`, 0, 36, 'white', 1.6); box(38, 32, 244, 136, 0, 5, 'white', 5); for (let i = 0; i < 20; i++) for (const x of [45, 272]) box(x, 46 + i * 5.4, 3, 2.4, 12, 22, 'black2', 0.6, 0.3); };
const xMark = (x, y, k, z) => { slab(`M${x - 34 * k} ${y - 24 * k} L${x - 24 * k} ${y - 34 * k} H${x + 24 * k} L${x + 34 * k} ${y - 24 * k} V${y + 34 * k} H${x - 34 * k} Z`, z, 1.3, 'steel', 0.6); const a = 23 * k, w = 7 * k, q = 4 * k; slab(`M${x - a} ${y - a + w} L${x - a + w} ${y - a} Q${x} ${y + q * 1.2} ${x + a - w} ${y - a} L${x + a} ${y - a + w} Q${x - q * 1.2} ${y} ${x + a} ${y + a - w} L${x + a - w} ${y + a} Q${x} ${y - q * 1.2} ${x - a + w} ${y + a} L${x - a} ${y + a - w} Q${x + q * 1.2} ${y} ${x - a} ${y - a + w} Z`, z + 1.2, 1.6 * k, 'steelL', 0.8 * k); [[-26, -26], [26, -26], [-26, 26], [26, 26]].forEach(([dx, dy]) => screw(x + dx * k, y + dy * k, z + 1.2, 2.6 * k, 'torx', 'black')); };
const sPlate = () => {
  slab('M52 44 H254 Q264 44 264 54 V146 Q264 158 252 158 H52 Z', 6, Z - 6, 'steel', 2); xMark(203, 87, 1, Z);
  box(56, 90, 24, 36, Z, 1.6, 'steel', 3, 0.8); box(59, 94, 18, 28, Z + 1.4, 1.2, 'steelL', 2, 0.6); [[122, 62, 14, 26], [140, 62, 18, 26], [104, 94, 22, 36], [144, 94, 15, 36]].forEach((b) => emboss(...b, Z, 'steel')); rib([[96, 48], [118, 48], [118, 72], [106, 80], [58, 80]], 1, Z, 'steelL'); rib([[102, 134], [248, 134]], 1.4, Z, 'steelL'); rib([[248, 134], [248, 142], [102, 142], [102, 134]], 0.6, Z, 'steelL');
  box(54, 142, 26, 12, Z, 1, 'steelL', 2, 0.5); [[60, 148], [73, 148]].forEach(([x, y]) => cyl(x, y, 2.2, Z + 1, 0.2, 'hole')); box(252, 60, 10, 6, Z, 0.6, 'steelL', 1, 0.2); [[178, 150], [216, 150]].forEach(([x, y]) => cyl(x, y, 5, Z, 0.6, 'steelL'));
};
const chHoles = [[139, 50], [246, 50], [58, 84], [136, 108], [90, 154], [130, 154], [248, 152]];
const sHoles = () => chHoles.forEach(([x, y]) => { cyl(x, y, 4.6, Z, 0.6, 'steelL'); cyl(x, y, 2.4, Z + 0.5, 0.2, 'hole'); });
const cover = () => { box(40, 34, 240, 132, 36, 4, 'white', 4, 1.2); perf('M252 42 H274 V158 H252 Z', 1.25, 3.9, 40); [[48, 40], [236, 40], [48, 154], [236, 154]].forEach(([x, y]) => box(x, y, 13, 4.4, 39.8, 1.2, 'white2', 2.2, 0.5)); };
const bottom = 'Dessous vers toi, arrière de la console en bas de l’image.', sUp = 'Console remise à l’endroit, avant vers toi.';
const sBoard = () => {
  box(38, 40, 244, 122, 0, 4, 'steel', 4); box(38, 38, 244, 6, 4, 34, 'white', 1.5); perf('M150 0 Z', 1, 4, 0); box(46, 44, 228, 112, 4, 2, 'pcb', 2, 0.3); parts(48, 48, 96, 100, 6, 70, [[84, 116, 34, 30]]); box(86, 118, 28, 27, 6, 2, 'chip', 1, 0.4); [[70, 108], [120, 110], [56, 140], [76, 60]].forEach(([x, y]) => K.cap(x, y, 4, 6)); box(56, 50, 34, 16, 6, 9, 'steelL', 1.5, 0.6); box(60, 53, 24, 9, 15, 1.4, 'putty', 3, 0.6);
  box(158, 50, 100, 100, 6, 9, 'steel', 2); for (let i = 0; i < 40; i++) box(160 + i * 2.4, 52, 1.1, 96, 15, 8, 'steelL', 0.2, 0.1); [64, 76, 122, 134].forEach((y) => tube([[156, y, 13], [180, y + 3, 24], [236, y - 3, 24], [260, y, 13]], 2.4, 'copper'));
  slab('M40 156 H150 V160 H40 Z', 4, 34, 'black', 0.4); text(60, 160, 40, 0.1, 30, ' ', {}); box(150, 154, 116, 4, 4, 22, 'steelL', 1); box(264, 150, 16, 10, 4, 34, 'pcb', 0.6, 0.3);
};
const front = () => { box(62, 160, 22, 1, 14, 10, 'amber', 0.6, 0.2); box(104, 160, 20, 1, 12, 14, 'paper', 0.6, 0.2); box(46, 160, 12, 3, 6, 6, 'chrome', 0.6, 0.3); [[72, 19], [94, 10], [136, 22]].forEach(([x, z]) => box(x, 160.6, 3, 1, z, 3, 'gold', 1.4, 0.2)); };
const sFan = () => { slab(`${rr(156, 48, 104, 102, 5)} ${circ(208, 99, 46)}`, 22, 14, 'black', 1.4); ring(208, 99, 46, 50, 22, 20, 'black', 1); [30, 150, 270].forEach((a) => rib([[...deg(208, 99, 14, a).split(' ').map(Number)], [...deg(208, 99, 46, a).split(' ').map(Number)]], 1.6, 24, 'black')); axial(208, 99, 44, 32); };
const psu = () => { box(48, 48, 98, 104, 6, 34, 'black', 3, 1.6); text(62, 76, 60, 24, 40, 'ALIM', { fg: '#101114', size: 0.95 }); [[54, 54], [138, 54], [138, 118]].forEach(([x, y]) => cyl(x, y, 5, 39.8, 0.4, 'black2')); cyl(116, 128, 8, 39.8, 0.6, 'dark'); perf('M60 152 Z', 1, 4, 0); box(52, 52, 24, 12, 40, 2, 'foam', 1.5, 0.5); };
const topCh = () => { slab(`M40 40 H266 L278 60 V148 L266 160 H40 Z ${circ(208, 99, 45)}`, 42, 9, 'steel', 2); slab(`M156 52 L176 46 H242 L260 60 V140 L246 152 H170 L154 132 Z ${circ(208, 99, 45)}`, 50.6, 1.4, 'black', 0.5); K.cyl(208, 99, 45, 49.6, 0.6, 'dark'); perf(circ(208, 99, 44), 1.5, 3.9, 50.2); slab('M56 70 H104 V128 H56 Z M64 78 V94 H96 V78 Z M64 100 V120 H96 V100 Z', 50.6, 1.4, 'steelL', 0.5); box(118, 42, 6, 116, 50.6, 4, 'black', 1.5, 0.8); [[140, 58], [140, 140], [264, 146]].forEach(([x, y]) => { cyl(x, y, 7, 50.6, 0.8, 'steelL'); cyl(x, y, 2.6, 51.4, 0.2, 'hole'); }); };
export const seriesS = {
  caches: { tilt: 0, view: 'Console vue de l’arrière.', base: () => { box(26, 58, 268, 66, 0, 30, 'white', 3, 1.4); box(30, 61, 260, 49, 29.6, 1, 'white', 1.5, 0.4); box(28, 110.4, 264, 0.8, 29.8, 0.5, 'grey', 0.2, 0.1); const s = (x, y, w, h, fr = 'chrome') => { box(x, y, w, h, 30.2, 0.8, fr, 0.8, 0.3); box(x + 1.4, y + 1.4, w - 2.8, h - 2.8, 30.9, 0.4, 'hole', 0.6, 0.1); };
    s(94, 95, 16, 13); s(122, 100, 15, 7); s(148, 100, 15, 7); s(174, 100, 16, 7); s(202, 101, 32, 6.4, 'black'); perf('M203 86 H233 V97 H203 Z', 1.4, 4, 30.6); box(250, 96, 17, 9, 30.4, 0.6, 'gloss', 4.5, 0.2); cyl(255, 100.5, 1.8, 31, 0.2, 'hole'); cyl(262, 100.5, 1.8, 31, 0.2, 'hole'); box(274, 100, 7, 4, 30.4, 0.6, 'hole', 0.6, 0.2); text(204, 65, 52, 15, 30.6, 'Console de jeux · modèle 1883', { fg: '#b3b6c0', size: 0.4 }); text(260, 74, 26, 12, 30.6, 'N/S', { fg: '#444', bar: true });
    [[42, 114], [278, 114]].forEach(([x, y]) => { cyl(x, y, 5, 30, 0.4, 'white2'); cyl(x, y, 3, 30.4, 0.2, 'hole'); }); }, screws: { A: [[42, 114, 31], [278, 114, 31]] }, moves: [{ draw: () => { [42, 278].forEach((x) => box(x - 11, 110.6, 22, 7, 31, 0.8, 'white', 1, 0.3)); }, d: [0, 26, 0], up: true, fade: true, t: [0.02, 0.35], arrow: [76, 146] }] },
  dessous: { view: bottom, base: () => { sBox(); sPlate(); sHoles(); }, moves: [{ draw: cover, d: [0, 30, 8], fade: true, arrow: [300, 80, 20] }] },
  chassis: { view: bottom, base: () => { sBox(); sPlate(); sHoles(); }, screws: { B: chHoles.map((p) => [...p, Z + 1]) } },
  coque: { view: `${bottom} Écarte d’abord les deux coins entourés.`, base: sBox, moves: [{ draw: () => { sPlate(); sHoles(); }, d: [6, -10, 40], rot: -6, origin: [264, 42, Z], t: [0.45, 0.95], arrow: [150, 176, 20] }], rings: [[46, 160, 36], [274, 160, 36]] },
  alimvis: { view: 'Zoom sur la gauche du châssis. Dessous vers toi, arrière en bas.', base: () => { slab('M14 -4 H340 V204 H14 Z', 0, 26, 'steel', 3); box(18, -14, 26, 14, 8, 14, 'black', 2); box(26, 66, 46, 62, 26, 2.4, 'steel', 5, 1.2); box(32, 74, 34, 46, 28, 1.8, 'steelL', 3, 0.8); slab('M20 4 H120 V42 L104 56 H24 Z', 25.8, 1.2, 'steelL', 0.6); [[132, 26, 28, 44], [166, 26, 28, 44], [110, 76, 40, 58], [158, 76, 36, 58]].forEach((b) => box(...b, 26, 1.6, 'steel', 3, 0.8)); cyl(176, 105, 8, 27.4, 0.8, 'steelL'); cyl(176, 105, 3, 28.2, 0.2, 'hole'); xMark(266, 84, 1.5, 26); rib([[104, 152], [330, 152]], 2.2, 26, 'steelL'); box(24, 138, 60, 54, 25.8, 1, 'steelL', 4, 0.6); [[62, 17], [30, 36], [68, 70], [29, 146], [70, 146], [38, 180], [72, 180]].forEach(([x, y]) => { cyl(x, y, 6, 26.6, 1, 'steelL'); cyl(x, y, 3, 27.5, 0.2, 'hole'); }); [[42, 164], [68, 164]].forEach(([x, y]) => cyl(x, y, 3, 26.8, 0.2, 'hole')); }, screws: { C: [[62, 17, 28], [30, 36, 28], [68, 70, 29], [29, 146, 28], [70, 146, 28], [38, 180, 28], [72, 180, 28]] } },
  alim: { off: 24, view: sUp, base: () => { sBoard(); front(); sFan(); }, moves: [{ draw: psu, d: [0, 0, 50], up: true, fade: true, t: [0.52, 0.95], arrow: [22, 130, 10] }, { draw: topCh, d: [0, 0, 44], up: true, fade: true, t: [0.05, 0.45], arrow: [298, 130, 10] }] },
  ventilovis: { view: bottom, base: () => { sPlate(); sHoles(); }, screws: { D: [[256, 87, Z + 1], [178, 150, Z + 1]] } },
  ventilo: { off: 24, view: sUp, base: () => { sBoard(); front(); }, moves: [{ draw: sFan, d: [0, 0, 50], up: true, fade: true, t: [0.5, 0.95], arrow: [298, 130, 10] }, { draw: () => K.plug(136, 124, 8, 4, [[0, 0], [10, 2], [20, -10], [24, -24]]), d: [0, 0, 26], up: true, fade: true, t: [0.05, 0.42], arrow: [110, 150, 10] }] },
};
