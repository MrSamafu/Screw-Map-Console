import { c, enter, fan, l, label, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const PS5 = 'https://www.ifixit.com/Guide/PlayStation+5+Fan+Replacement/141723';
const PS4 = 'https://www.ifixit.com/Guide/PlayStation+4+Fan+Replacement/24722';
const DS = 'https://www.ifixit.com/Guide/Sony+DualSense+Controller+Battery+Replacement/142053';

const under = [r(40, 58, 240, 84, 'white', 36), r(40, 82, 240, 36, 'black', 6)];
const stand = [c(160, 100, 46, 'dark'), c(160, 100, 34, 'black')];
const portsRight = [r(100, 14, 120, 172, 'black', 14), r(212, 130, 8, 14, 'metal', 1), r(212, 150, 8, 10, 'metal', 1)];
const portsLeft = [r(100, 14, 120, 172, 'black', 14), r(100, 130, 8, 14, 'metal', 1), r(100, 150, 8, 10, 'metal', 1)];
const plate = [p('M94 12 Q160 2 228 14 L223 186 Q160 196 97 186 Z', 'white')];
const ps5Fan = fan(160, 66, 36);
const grille = [r(112, 22, 96, 90, 'dark', 12), ...[36, 50, 64, 78, 92].map((y) => l(`M122 ${y} H198`, 'metal', 2))];
const shroud = [r(110, 20, 100, 94, 'dark', 22), c(160, 66, 26, 'hole')];
const wires = [l('M176 98 q8 18 4 34')];
const ps5View = 'Grand côté de la console, ports USB et Ethernet à gauche.';

const ps4Shell = [r(46, 30, 228, 140, 'black', 6)];
const ps4Open = [r(46, 30, 228, 140, 'dark', 6), r(56, 40, 208, 120, 'metal', 3)];
const psu = [r(126, 44, 128, 50, 'black', 4), l('M140 58 H240 M140 70 H240', 'dark', 3)];
const drive = [r(66, 44, 92, 80, 'metal', 4), c(112, 84, 28, 'white'), c(112, 84, 7, 'hole')];
const board = [r(60, 44, 200, 112, 'pcb', 4), r(138, 82, 44, 36, 'black', 2)];
const upside = 'Console retournée, dessous vers toi.';

const pad = 'M92 40 Q160 26 228 40 Q262 48 276 110 Q288 172 262 176 Q244 178 224 138 Q160 128 96 138 Q76 178 58 176 Q32 172 44 110 Q58 48 92 40 Z';
const sticks = [c(126, 112, 14, 'black'), c(194, 112, 14, 'black')];
const trim = [p('M104 92 Q160 84 216 92 Q224 116 222 138 Q160 128 98 138 Q96 116 104 92 Z', 'dark')];

export const sony: Record<string, Scene> = {
  'ps5/socle': { view: 'Console retournée, dessous vers toi.', base: under, screws: { A: [[160, 100]] }, moves: [lift(stand, [224, 92])], photos: `${PS5}#s284356` },
  'ps5/bouchon': {
    view: 'Le socle à gauche, le dessous de la console à droite.',
    base: [r(196, 58, 110, 84, 'white', 30), r(196, 82, 110, 36, 'black', 6), c(250, 100, 8, 'hole')],
    moves: [
      { parts: [c(84, 100, 48, 'dark'), c(84, 100, 36, 'black'), c(84, 122, 8, 'hole')], rot: -50, origin: [84, 100], t: [0.75, 0.97] },
      { parts: [c(84, 122, 7, 'metal')], d: [166, -22], arrow: [104, 118], t: [0.05, 0.35] },
      { parts: [r(80, 172, 8, 22, 'metal', 2)], d: [0, -56], fade: true, t: [0.42, 0.7] },
    ],
    photos: `${PS5}#s284361`,
  },
  'ps5/gauche': { view: 'Grand côté gauche, console debout.', base: portsRight, moves: [slide(plate, [0, 56], [240, 80])], rings: [[112, 26]], photos: `${PS5}#s283985` },
  'ps5/droite': { view: ps5View, base: portsLeft, moves: [slide(plate, [0, 56], [240, 80])], rings: [[208, 26]], photos: `${PS5}#s283985` },
  'ps5/grille': { view: ps5View, base: [...portsLeft, ...shroud], moves: [lift(grille, [90, 80], [0.45, 0.95]), enter(spudger(230, 30), [-30, 0])], rings: [[202, 30]], photos: `${PS5}#s303204` },
  'ps5/carter': { view: ps5View, base: [...portsLeft, ...shroud], photos: `${PS5}#s283987` },
  'ps5/carter2': { view: ps5View, base: [...portsLeft, ...ps5Fan], moves: [lift(shroud, [90, 80])], photos: `${PS5}#s283988` },
  'ps5/cache': { view: ps5View, base: [...portsLeft, ...ps5Fan, ...wires], moves: [lift([r(164, 104, 34, 24, 'black', 4)], [240, 130], [0.45, 0.95]), enter(spudger(232, 116), [-34, 0])], photos: `${PS5}#s283989` },
  'ps5/ventilo': { view: ps5View, base: portsLeft, moves: [lift(plug(180, 128), [206, 132], [0.05, 0.45], [0, -20]), lift(ps5Fan, [90, 80], [0.5, 0.95])], photos: `${PS5}#s283991` },

  'ps4/disque': {
    view: 'Console à l’endroit, vue de dessus.', base: [...ps4Shell, r(60, 62, 48, 76, 'metal', 3)],
    screws: { A: [[84, 122]] }, screwsAt: [0.3, 0.6],
    moves: [lift([r(66, 70, 36, 60, 'dark', 2)], [140, 130], [0.64, 0.97]), slide([r(46, 30, 78, 140, 'dark', 6)], [-46, 0], [64, 184], [0.02, 0.28])], photos: PS4,
  },
  'ps4/arriere': { view: 'Console retournée, face arrière vers toi.', base: [r(36, 62, 248, 76, 'black', 6), r(110, 74, 100, 10, 'hole', 2)], screws: { B: [[136, 118], [184, 118], [54, 118], [266, 118]] }, photos: PS4 },
  'ps4/dessous': { view: upside, base: [...ps4Open, ...psu], moves: [lift([...ps4Shell, l('M80 60 H240 M80 140 H240', 'dark', 3)], [290, 116])], photos: PS4 },
  'ps4/alim': { view: upside, base: [...ps4Open, ...board, ...psu], moves: [lift(plug(96, 74), [70, 84], [0.02, 0.3], [0, -20])], photos: PS4 },
  'ps4/alim2': { view: upside, base: [...ps4Open, ...board], moves: [lift(psu, [290, 90])], rings: [[132, 68]], photos: PS4 },
  'ps4/wifi': { view: upside, base: [...ps4Open, ...board], screws: { E: [[86, 142]] }, moves: [lift([r(68, 134, 36, 18, 'white', 3), l('M104 142 Q150 140 160 128'), c(160, 128, 5, 'metal')], [120, 126])], photos: PS4 },
  'ps4/nappes': {
    view: 'Les deux nappes, puis le câble du lecteur.', base: [...ps4Open, ...board, ...drive, r(150, 56, 14, 26, 'white', 2), r(206, 56, 14, 26, 'white', 2)],
    moves: [slide([r(164, 58, 26, 22, 'cable', 1), r(188, 58, 6, 22, 'black', 1)], [16, -18], [178, 50], [0.05, 0.3]), slide([r(220, 58, 26, 22, 'cable', 1), r(244, 58, 6, 22, 'black', 1)], [16, -18], [234, 50], [0.35, 0.6]), lift(plug(200, 128), [226, 138], [0.65, 0.95], [0, -20])],
    rings: [[157, 69], [213, 69]], photos: PS4,
  },
  'ps4/lecteur': { view: upside, base: [...ps4Open, ...board], moves: [lift(drive, [176, 100])], photos: PS4 },
  'ps4/dessus': { view: 'Arrière de la console en haut du dessin, avant en bas.', base: ps4Open, moves: [lift([...ps4Shell, r(46, 30, 78, 140, 'dark', 6)], [290, 116])], photos: PS4 },
  'ps4/blindage': { view: 'Blindage métallique, vu de dessus.', base: [...ps4Open, r(66, 48, 188, 104, 'white', 6), r(134, 78, 52, 44, 'metal', 4)], photos: PS4 },
  'ps4/pression': { view: 'Plaque de pression, au centre du blindage.', base: [...ps4Open, r(66, 48, 188, 104, 'white', 6), p('M110 88 H210 L204 112 H116 Z', 'dark')], screws: { J: [[124, 100], [196, 100]] }, alternate: true, photos: PS4 },
  'ps4/carte': { view: 'Avant de la console en bas du dessin.', base: ps4Open, moves: [lift(board, [290, 130], [0.5, 0.95]), lift(plug(224, 70), [250, 84], [0.02, 0.42], [0, -20])], photos: PS4 },
  'ps4/radiateur': { view: 'Coque ouverte, vue de dessus.', base: [r(46, 30, 228, 140, 'dark', 6), ...fan(206, 100, 40)], moves: [lift([r(62, 46, 100, 108, 'metal', 4), l('M78 60 V140 M92 60 V140 M106 60 V140 M120 60 V140 M134 60 V140 M148 60 V140', 'white', 3)], [174, 60])], photos: PS4 },
  'ps4/ventilo': { view: 'Coque ouverte, vue de dessus.', base: [r(46, 30, 228, 140, 'dark', 6)], moves: [lift([r(108, 48, 104, 104, 'metal', 10), ...fan(160, 100, 46)], [236, 116])], photos: PS4 },

  'dualsense/garniture': {
    view: 'Manette vue de face.', base: [p(pad, 'white'), r(120, 46, 80, 36, 'white', 8)],
    moves: [lift(trim, [160, 176], [0.45, 0.95]), enter(pick(240, 154), [-24, -20])], rings: [[216, 132], [104, 132]], photos: DS,
  },
  'dualsense/l1r1': {
    view: 'Manette vue de face, L1 à gauche et R1 à droite.', base: [r(80, 34, 42, 18, 'black', 6), r(198, 34, 42, 18, 'black', 6), p(pad, 'white'), r(120, 46, 80, 36, 'white', 8), ...sticks],
    moves: [slide([r(78, 26, 46, 14, 'dark', 6), label(101, 37, 'L1')], [0, -20], [66, 34], [0.05, 0.45]), slide([r(196, 26, 46, 14, 'dark', 6), label(219, 37, 'R1')], [0, -20], [254, 34], [0.5, 0.9])], photos: DS,
  },
  'dualsense/vis': { view: 'Manette vue de dos.', base: [r(78, 26, 46, 18, 'hole', 6), r(196, 26, 46, 18, 'hole', 6), p(pad, 'white')], screws: { A: [[66, 150], [254, 150]], B: [[101, 42], [219, 42]] }, photos: DS },
  'dualsense/coque': {
    view: 'Manette posée sur ses sticks, dos vers toi.', base: [p(pad, 'dark'), r(124, 62, 72, 48, 'battery', 4)],
    moves: [lift([p(pad, 'white')], [160, 184], [0.45, 0.95]), enter(spudger(8, 140, -1), [36, -30], [0.05, 0.4]), enter(spudger(312, 140), [-36, -30], [0.05, 0.4])], rings: [[146, 128], [174, 128]], photos: DS,
  },
  'dualsense/batterie': { view: 'Coque arrière retirée, dos vers toi.', base: [p(pad, 'dark'), r(112, 48, 96, 68, 'pcb', 4)], moves: [lift([r(120, 56, 66, 50, 'battery', 4)], [104, 92], [0.5, 0.95]), lift(plug(198, 82), [226, 90], [0.05, 0.42], [0, -20])], photos: DS },
};
