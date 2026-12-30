import * as K from '../kit.js';
const { slab, box, cyl, ring, tube, wires, flat, fan, circ, rr, text, parts, screw, perf, rib, emboss, plug } = K;
// Console à l'endroit, avant en bas.
const tray = (low = 0) => {
  box(70, 6, 180, 188, 0, 6, 'black2', 3, 1);
  for (const x of [70, 246]) box(x, 10, 4, 180, 6, 14 - low, 'black', 1, 0.4);
  for (let i = 0; i < 40; i++) for (const x of [69, 249]) box(x, 14 + i * 4.4, 2, 2, 8, 11 - low, 'dark', 0.3, 0.2);
  box(70, 6, 180, 5, 6, 15 - low, 'black', 1, 0.5); box(70, 188, 180, 6, 4, 16 - low, 'black', 1, 0.5);
  if (!low) { box(168, 193, 9, 1.4, 12, 4, 'chrome', 0.3, 0.1); box(182, 193, 9, 1.4, 12, 4, 'chrome', 0.3, 0.1); }
};
const Z = 21; // dessus du blindage
const topHalf = (x, w, mat, name) => { box(x, 8, w, 184, 23, 15, mat, 1.5, 1); box(x, 8, w, 186, 6, 13, 'black', 1.5, 1); box(x + 2, 12, w - 4, 176, 19, 5, 'black2', 1, 0.5); if (name) text(x + w - 30, 184, 22, 6, 38, name, { fg: '#5c5e66', size: 0.95 }); };
const matteTop = () => { box(144, 8, 104, 182, 23, 15, 'black', 1.5, 1); };
const glossTop = () => { box(72, 8, 71, 182, 23, 15, 'black', 1.5, 1); };
const base = () => { slab('M70 6 H250 V196 H70 Z', 0, 17, 'black', 1.2); box(74, 12, 172, 178, 17, 1.6, 'black2', 1, 0.5); };
const hddCage = () => {
  slab('M80 104 H138 V160 H128 L122 172 H104 L98 160 H84 L74 166 V156 L80 150 Z', Z, 1.6, 'satin', 0.4);
  perf('M88 112 H130 L118 130 H100 Z', 1.3, 3.6, Z + 1.6); perf('M86 133 H132 V152 H86 Z', 1.3, 3.6, Z + 1.6);
  for (let i = 0; i < 13; i++) box(83 + i * 4.2, 99, 2.2, 5, Z + 0.2, 1, 'hole', 0.6, 0.2); rib([[84, 116], [94, 130]], 0.7, Z + 1.7, 'satin'); rib([[134, 116], [124, 130]], 0.7, Z + 1.7, 'satin'); box(77, 116, 4, 10, Z + 1, 1, 'hole', 0.6, 0.2);
};
const hdd = () => { box(84, 118, 50, 66, Z - 9, 7, 'steelL', 2); text(90, 146, 38, 30, Z - 2, '500 GB\nSATA', { bg: '#eceeee', fg: '#333', bar: true }); hddCage(); };
const shield = () => {
  slab('M75 12 H245 V188 H142 V103 H75 Z', Z - 1, 2, 'satin', 0.5);
  box(84, 9, 44, 4, Z - 2, 1.6, 'pcb', 0.5); box(74, 30, 5, 26, Z - 0.4, 1.6, 'pcb', 0.5, 0.2); box(238, 138, 7, 8, Z - 0.4, 1.6, 'pcb', 0.5, 0.2); box(141, 172, 8, 14, Z - 0.6, 1.4, 'amber', 0.5, 0.2);
  perf('M108 60 L133 28 V94 Z', 1.4, 3.8, Z + 1, 'pcbD'); perf('M170 30 H200 L206 40 H232 L238 54 H178 Z', 1.6, 4.4, Z + 1, 'pcbD'); perf('M200 158 H240 V180 H196 Z', 1.6, 4.4, Z + 1, 'pcbD');
  slab('M182 178 L188 160 L196 158 V180 Z', Z + 0.8, 0.4, 'pcbD', 0.1);
  rib([[82, 90], [106, 62], [82, 34]], 0.8, Z + 0.8, 'satin'); rib([[142, 22], [142, 100]], 0.7, Z + 0.8, 'satin'); [118, 128, 138].forEach((y) => rib([[150, y], [176, y]], 0.8, Z + 0.8, 'satin')); [[150, 34], [150, 48], [150, 62], [150, 76]].forEach(([x, y]) => rib([[x, y], [x + 14, y]], 0.8, Z + 0.8, 'satin'));
  [[186, 118], [200, 118], [214, 118], [184, 132], [198, 132]].forEach(([x, y]) => emboss(x, y, 9, 8, Z + 0.7, 'satin')); [[84, 24], [120, 16], [178, 178], [226, 184]].forEach(([x, y]) => box(x, y, 12, 1.4, Z + 0.8, 0.5, 'copper', 0.4, 0.1));
  hddCage();
};
const shieldHoles = [[81, 15], [137, 15], [240, 15], [240, 66], [81, 80], [81, 104], [240, 122], [138, 143], [76, 164], [150, 183], [202, 183], [240, 182]];
const cross = () => {
  slab('M179 62 Q184 57 191 62 L217 76 L238 99 Q240 107 232 108 L203 96 Z', Z + 1.4, 2, 'steelL', 0.7);
  slab('M190 69 L214 80 L228 97 L206 91 Z', Z + 3, 0.8, 'satin', 0.4); [[185, 66], [233, 103]].forEach(([x, y]) => torus(x, y));
};
const torus = (x, y) => K.torus(x, y, 5.4, 0.6, Z + 3.6, 'steel');
const board = () => {
  slab('M78 14 H242 V186 H144 V104 H78 Z', 14, 2, 'pcb', 0.3);
  const e = [[78, 14, 164, 3], [78, 14, 3, 90], [239, 14, 3, 172], [144, 183, 98, 3], [144, 104, 3, 82], [78, 101, 66, 3]]; e.forEach(([x, y, w, h]) => box(x, y, w, h, 15.9, 0.35, 'amber', 0.3, 0.1));
  const chips = [[176, 32], [192, 32], [208, 32], [224, 46], [224, 62], [176, 90], [192, 90], [208, 90]]; chips.forEach(([x, y]) => box(x, y, 12, 11, 16, 1.4, 'chip', 0.5, 0.3));
  box(184, 52, 30, 28, 16, 0.4, 'pcbD', 1, 0.1); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) box(189 + i * 3.6, 56 + j * 4, 1.8, 1.2, 16.3, 0.8, i % 2 ? 'ivory' : 'copper', 0.2, 0.1);
  box(150, 114, 34, 5, 16, 1.6, 'chip', 0.5, 0.2); parts(82, 20, 88, 78, 16, 46); parts(150, 124, 84, 54, 16, 44, chips.map(([x, y]) => [x, y, 12, 11]));
  box(116, 14, 18, 8, 16, 5, 'white', 0.6, 0.3); [[86, 24], [232, 26], [232, 120], [150, 176], [232, 176], [160, 108]].forEach(([x, y]) => { cyl(x, y, 3.2, 16, 0.4, 'gold'); cyl(x, y, 1.9, 16.3, 0.2, 'hole'); });
};
const heat = () => {
  slab('M76 12 H244 V188 H144 V104 H76 Z', 15, 2, 'steel', 0.5);
  rib([[84, 40], [116, 56], [88, 60], [122, 76], [88, 84]], 1, 17, 'steelL'); [[90, 20, 18, 14], [120, 40, 10, 9], [118, 24, 9, 8], [226, 40, 10, 10], [226, 88, 10, 10], [214, 26, 12, 8]].forEach((b) => emboss(...b, 16.7, 'steelL'));
  box(196, 66, 28, 26, 16.8, 1.2, 'steelL', 1, 0.4); box(199, 69, 22, 20, 18, 0.5, 'grey', 1, 0.2);
  perf('M146 92 H158 V184 H146 Z', 1.7, 4.6, 17.1); perf('M190 128 H240 V182 H184 Z', 2.2, 6, 17.1);
  tube([[150, 74, 18], [151, 88, 18], [172, 106, 18], [174, 130, 18], [174, 150, 18], [178, 164, 18]], 3, 'steelL'); tube([[176, 160, 18], [196, 146, 18], [204, 126, 18], [240, 116, 18]], 2.4, 'steelL');
  [[150, 86], [172, 106], [176, 161]].forEach(([x, y]) => cyl(x, y, 5, 18, 2.4, 'steel'));
};
const bay = () => { box(80, 110, 60, 72, 6, 3, 'black', 2, 0.6); for (let i = 0; i < 12; i++) box(84 + i * 4.6, 114, 0.7, 62, 9, 0.4, 'dark', 0.2, 0.1); };
// Ventilateur nu, avec sa plaque claire, à l'échelle k.
const blower = (x, y, k, z) => {
  const X = (v) => (x + (v - 181) * k).toFixed(1), Y = (v) => (y + (v - 73) * k).toFixed(1), q = (a, b) => `${X(a)} ${Y(b)}`;
  cyl(x, y, 46 * k, z - 10 * k, 1, 'black2'); fan(x, y, 45 * k, z - 9 * k, 10 * k, 27, 'black2', 0.44);
  slab(`M${q(181, 4)} Q${q(256, 8)} ${q(256, 80)} Q${q(252, 130)} ${q(236, 160)} Q${q(190, 172)} ${q(128, 144)} L${q(118, 126)} L${q(84, 122)} Q${q(78, 112)} ${q(88, 106)} L${q(116, 94)} Q${q(100, 10)} ${q(181, 4)} Z ${circ(x, y, 44 * k)}`, z, 2 * k, 'satin', 0.6 * k);
  [20, 110, 200, 290].forEach((a) => { const u = (r, t) => { const b = ((a + t) * Math.PI) / 180; return `${(x + Math.cos(b) * r * k).toFixed(1)} ${(y + Math.sin(b) * r * k).toFixed(1)}`; }; slab(`M${u(20, -10)} L${u(46, -5)} L${u(46, 5)} L${u(20, 10)} Z`, z, 1.8 * k, 'satin', 0.4 * k); });
  ring(x, y, 17 * k, 24 * k, z, 2 * k, 'satin', 0.4 * k); cyl(x, y, 18 * k, z, 2.6 * k, 'chip'); cyl(x, y, 5 * k, z + 2.6 * k, 0.3, 'black');
  if (k > 0.8) { slab('M116 60 Q124 12 200 10 V18 Q134 22 124 62 Z', z + 2, 2, 'foam', 0.4); [[222, 46], [222, 108], [150, 134], [176, 142]].forEach(([a, b]) => box(a, b, 12, 9, z + 2, 3, 'grey', 1, 0.5)); wires([[206, 78, z + 3], [236, 80, z + 4], [262, 76, z + 3], [280, 82, z]], ['wireR', 'wireW', 'wireK', 'wireK'], 2); box(232, 72, 11, 16, z + 4, 1, 'black', 1, 0.3); }
};
// Console retournée, arrière en bas.
const D = 22;
const downCase = () => {
  slab('M58 10 H262 V190 H58 Z', 0, 10, 'black', 1); for (const x of [58, 257]) box(x, 10, 5, 178, 10, 14, 'black', 1, 0.4); for (let i = 0; i < 40; i++) for (const x of [57, 261]) box(x, 14 + i * 4.3, 2, 2, 11, 12, 'dark', 0.3, 0.2);
  box(58, 8, 204, 4, 10, 14, 'black', 1, 0.4); for (const x of [74, 112, 176, 246]) box(x, 4, 4, 5, 10, 18, 'black', 1, 0.4);
  // grille arrière
  for (let i = 0; i < 42; i++) box(60 + i * 4.8, 186, 1.6, 6, 6, 17, 'black', 0.3, 0.2); box(58, 184, 204, 3, 20, 3.4, 'black', 0.6, 0.3); box(58, 190, 204, 3, 6, 3, 'black', 0.6, 0.3); box(58, 190, 204, 3, 14, 2.4, 'black', 0.6, 0.3);
};
const drive = () => {
  box(64, 20, 108, 112, 12, 12, 'black', 2, 1); box(66, 26, 32, 80, 24, 0.5, 'black2', 1, 0.2); text(92, 46, 20, 16, 24.6, 'CAUTION\nLASER', { bg: '#e5c516', fg: '#222', size: 0.6 }); box(108, 104, 34, 26, 24, 0.5, 'paper', 1, 0.1);
  flat([[70, 112, 25], [90, 114, 26], [126, 116, 26], [146, 114, 26]], 6, 'pinkF'); box(144, 108, 26, 16, 24, 1, 'pcb', 1, 0.3); box(143, 111, 5, 6, 25, 1.6, 'blueF', 0.4, 0.2); box(138, 16, 28, 8, 24, 1, 'pcb', 1, 0.2);
  slab('M110 24 H170 V100 H118 L108 110 V130 H96 V104 L112 84 V48 Z', 24.6, 1.6, 'steelL', 0.5); rib([[128, 28], [128, 48], [104, 98], [104, 126]], 0.9, 26.3, 'steelL'); rib([[133, 28], [133, 50], [109, 100]], 0.7, 26.3, 'steelL');
  [[116, 30], [124, 30], [120, 40], [114, 64]].forEach(([x, y]) => screw(x, y, 26, 2.2, 'torx')); [[150, 84], [150, 40]].forEach(([x, y]) => box(x, y, 6, 5, 26.1, 0.3, 'hole', 0.5, 0.1));
};
const blowCase = () => {
  slab(`M182 20 H250 Q256 22 256 60 V108 H178 L172 90 V34 Q174 22 182 20 Z ${circ(216, 60, 27)}`, 12, 12, 'black', 1.2); cyl(216, 60, 27, 11, 1, 'hole'); fan(216, 60, 26, 13, 10, 27, 'black2', 0.4); cyl(216, 60, 11, 23, 0.6, 'dark'); rib([[178, 88], [254, 88]], 0.6, 24, 'black2');
};
const psu = () => {
  slab('M62 132 V178 Q62 182 66 182 H254 Q258 182 258 178 V104 H164 L142 132 Z', 10, 15, 'black', 1.2); slab('M62 110 H146 L128 134 H62 Z', 10, 15, 'black', 1.2);
  rib([[166, 106], [144, 136], [144, 180]], 0.7, 25, 'dark'); rib([[224, 106], [224, 140], [234, 156], [256, 164]], 0.7, 25, 'dark'); text(166, 106, 44, 5, 25, 'Alimentation secteur', { fg: '#777a82', size: 0.8 });
  box(230, 181, 20, 3, 12, 9, 'gloss', 1, 0.3); box(234, 183.4, 4, 0.7, 15, 4, 'hole', 0.4, 0.1); box(242, 183.4, 4, 0.7, 15, 4, 'hole', 0.4, 0.1); box(70, 160, 10, 5, 25, 0.5, 'paper', 0.5, 0.1); box(240, 160, 10, 5, 25, 0.5, 'steelL', 0.5, 0.1);
};
const low = () => {
  box(64, 108, 192, 76, 8, 3, 'steelL', 2, 0.6); emboss(188, 136, 40, 32, 10.8, 'steelL'); rib([[176, 116], [212, 128], [184, 130], [228, 122]], 1, 11, 'steelL'); [[150, 160], [160, 172], [238, 120]].forEach(([x, y]) => emboss(x, y, 10, 7, 10.8, 'steelL'));
  box(70, 134, 34, 14, 10.7, 0.7, 'pcb', 2, 0.2); box(70, 152, 26, 24, 10.7, 0.7, 'pcb', 2, 0.2); box(66, 112, 14, 20, 10.7, 0.7, 'pcbD', 1, 0.2); parts(72, 136, 30, 10, 11.3, 9); parts(72, 154, 22, 20, 11.3, 12); box(122, 160, 4, 18, 8, 12, 'chrome', 0.5, 0.2); box(130, 160, 4, 18, 8, 12, 'chrome', 0.5, 0.2);
  box(92, 140, 22, 12, 11, 3, 'ivory', 0.8, 0.4); box(146, 109, 28, 8, 11, 14, 'ivory', 0.8, 0.4); cyl(82, 148, 4, 11, 1.4, 'gold'); cyl(82, 148, 2, 12.4, 0.5, 'chrome');
};
const wifi = () => { slab('M58 -2 H104 V8 H98 V4 H90 V14 H82 V8 H74 V14 H58 Z', 22, 1.6, 'satin', 0.4); slab('M66 10 H78 V44 H66 Z', 23.6, 1.4, 'satin', 0.4); tube([[80, 10, 24], [84, 40, 27], [70, 80, 28], [66, 112, 28], [72, 136, 26], [82, 148, 14]], 0.9, 'wireK'); cyl(82, 148, 3.6, 13, 2.6, 'gold'); };
const ribbon = () => { flat([[160, 120, 27], [150, 130, 28], [130, 138, 24], [114, 146, 16], [104, 147, 14]], 13, 'pinkF'); slab('M128 124 L144 120 L150 132 L134 144 L124 138 Z', 27, 0.8, 'black', 0.2); box(103, 140, 5, 12, 14, 0.6, 'blueF', 0.4, 0.2); };
const inner = (o = {}) => () => { downCase(); low(); if (o.drive !== 0) drive(); blowCase(); if (o.psu) psu(); if (o.wifi !== 0) wifi(); };
const upright = 'Console à l’endroit, avant en bas de l’image.', inside = 'Console retournée, arrière en bas de l’image.';
const at = (list, z) => list.map((p) => [...p, z]);
export const ps4 = {
  disque: { view: upright, base: () => { base(); shield(); matteTop(); }, screws: { A: [[79, 160, Z + 2]] }, screwsAt: [0.3, 0.6],
    moves: [{ draw: hdd, d: [0, 40, 0], arrow: [58, 130, Z], t: [0.64, 0.97], fade: true }, { draw: glossTop, d: [-60, 0, 0], arrow: [58, 60, 40], t: [0.02, 0.28], fade: true }] },
  arriere: { tilt: 62, off: 26, view: 'Console retournée, face arrière vers toi.', base: () => {
    slab('M24 20 H296 V140 H24 Z', 40, 34, 'dark', 2); slab('M34 26 H286 V136 H34 Z', 30, 12, 'black2', 1); slab('M20 20 H300 V140 H20 Z', 0, 32, 'dark', 2); box(141, 22, 1.6, 118, 73.6, 0.8, 'hole', 0.3, 0.1);
    const slot = (x, z, w = 8, h = 20, m = 'hole') => box(x, 139.4, w, 1.2, z, h, m, 1, 0.3);
    for (let i = 0; i < 9; i++) slot(50 + i * 9.6, 47); for (let i = 0; i < 9; i++) slot(156 + i * 9.4, 47); slot(242, 46, 24, 22, 'gloss'); box(246, 141, 6, 0.8, 51, 11, 'hole', 1, 0.2); box(256, 141, 6, 0.8, 51, 11, 'hole', 1, 0.2);
    for (let i = 0; i < 11; i++) slot(30 + i * 9.8, 6); [[156, 12, 'chrome'], [176, 14, 'chrome'], [198, 16, 'chrome'], [222, 10, 'dark'], [240, 20, 'black2']].forEach(([x, w, m]) => { slot(x - 1, 8, w + 4, 17); box(x, 140.8, w, 0.8, 13, 8, m, 0.6, 0.2); }); slot(270, 6); slot(281, 6);
    for (let i = 0; i < 60; i++) box(38 + i * 4.1, 136, 1.2, 1.4, 32, 8, 'dark', 0.2, 0.1); [[36, 57], [148, 57], [284, 57], [146, 16]].forEach(([x, z]) => { slot(x - 6, z - 9, 12, 18, 'black2'); }); },
    // vis dans la face arrière : placées sur la tranche
    screws: { B: [[36, 141, 57], [148, 141, 57], [284, 141, 57], [146, 141, 16]] }, front: true },
  dessous: { view: inside, base: inner({ psu: 1 }), moves: [{ draw: () => { slab('M56 6 H264 V190 H56 Z', 26, 10, 'black', 1.2); box(143, 8, 1.4, 180, 35.8, 0.6, 'hole', 0.3, 0.1); }, d: [0, 0, 60], up: true, fade: true, arrow: [292, 116, 20] }] },
  alim: { view: inside, base: inner({ psu: 1 }), screws: { C: [[70, 114, 25], [250, 114, 25], [138, 168, 25]], D: [[74, 164, 25], [246, 164, 25]] }, moves: [{ draw: () => plug(46, 132, 24, 4, [[0, 0], [2, 12], [14, 20]]), d: [0, 0, 24], up: true, fade: true, arrow: [24, 146, 20], t: [0.02, 0.3] }] },
  alim2: { view: inside, base: inner(), moves: [{ draw: psu, d: [0, 0, 56], up: true, fade: true, arrow: [286, 156, 16] }], rings: [[68, 150, 25]] },
  wifi: { view: inside, base: inner({ wifi: 0 }), screws: { E: [[72, 40, 25]] }, moves: [{ draw: wifi, d: [0, 0, 44], up: true, fade: true, arrow: [36, 80, 20] }], rings: [[82, 148, 14]] },
  nappes: { view: inside, base: inner({ wifi: 0 }), moves: [{ draw: ribbon, d: [24, 20, 6], arrow: [140, 158, 24], t: [0.05, 0.55], fade: true }, { draw: () => plug(80, 146, 13, 4, [[0, 0], [-4, 12], [6, 24]]), d: [0, 0, 28], up: true, fade: true, arrow: [44, 160, 14], t: [0.6, 0.95] }], rings: [[159, 114, 25], [103, 146, 14]] },
  lecteur: { view: inside, base: inner({ drive: 0, wifi: 0 }), screws: { F: [[172, 26, 26], [64, 138, 26], [152, 130, 26]], G: [[122, 20, 26]] }, moves: [{ draw: drive, d: [0, 0, 56], up: true, fade: true, arrow: [36, 100, 20] }] },
  dessus: { view: upright, base: () => { tray(); shield(); cross(); }, screws: { H: [[130, 105, Z + 2], [133, 183, Z - 6]] }, moves: [{ draw: matteTop, d: [0, 0, 56], up: true, fade: true, arrow: [276, 116, 20] }] },
  blindage: { view: upright, base: () => { tray(); shield(); cross(); }, screws: { I: at(shieldHoles, Z + 1) } },
  pression: { view: upright, base: () => { tray(); shield(); cross(); }, screws: { J: [[185, 66, Z + 3], [233, 103, Z + 3]] }, alternate: true },
  carte: { view: upright, base: () => { tray(6); bay(); heat(); }, moves: [{ draw: board, d: [0, 0, 56], up: true, fade: true, t: [0.5, 0.95], arrow: [276, 90, 14] }, { draw: () => plug(238, 142, 16, 3, [[0, 0], [8, 8], [16, 6]]), d: [0, 0, 26], up: true, fade: true, t: [0.02, 0.42], arrow: [276, 160, 14] }] },
  radiateur: { view: upright, base: () => { tray(6); bay(); for (let i = 0; i < 6; i++) box(150 + i * 16, 14, 1.6, 96, 6, 4, 'black', 0.4, 0.2); for (let i = 0; i < 6; i++) box(148, 16 + i * 18, 96, 1.6, 6, 4, 'black', 0.4, 0.2); blower(212, 148, 0.52, 14); }, screws: { K: [[150, 86, 20], [172, 106, 20], [176, 161, 20]] }, moves: [{ draw: heat, d: [0, 0, 56], up: true, fade: true, arrow: [276, 90, 14] }] },
  ventilo: { view: 'Zoom sur l’avant droit de la console.', base: () => { box(16, -10, 288, 230, 0, 6, 'black', 3); for (let i = 0; i < 4; i++) { box(22, 10 + i * 46, 62, 2.4, 6, 6, 'black', 0.6, 0.3); box(24 + i * 18, 6, 2.4, 190, 6, 6, 'black', 0.6, 0.3); } for (let i = 0; i < 26; i++) box(286, 2 + i * 8, 14, 3, 6, 14, 'dark', 0.6, 0.3); box(90, 184, 200, 6, 6, 14, 'black', 1); cyl(181, 73, 74, 6, 0.6, 'black2'); cyl(181, 73, 46, 6.6, 0.4, 'grey'); [[89, 114], [225, 153]].forEach(([x, y]) => { cyl(x, y, 7, 6, 11, 'black'); cyl(x, y, 3, 17, 0.2, 'hole'); }); }, screws: { L: [[89, 114, 20], [225, 153, 20]] }, moves: [{ draw: () => blower(181, 73, 1, 18), d: [0, 0, 50], up: true, fade: true, arrow: [284, 120, 10] }] },
};
