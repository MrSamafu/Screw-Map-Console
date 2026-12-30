import { c, enter, fan, l, label, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const PS5 = 'https://www.ifixit.com/Guide/PlayStation+5+Fan+Replacement/141723#s';
const PS5_CLEAN = 'https://www.ifixit.com/Guide/How+to+Clean+Dust+out+of+a+PlayStation+5/141735#s';
const PS4 = 'https://www.ifixit.com/Guide/PlayStation+4+Fan+Replacement/24722#s';
const DS = 'https://www.ifixit.com/Guide/Sony+DualSense+Controller+Battery+Replacement/142053#s';

// PS5 couchée, dos vers le bas du dessin.
const under = [r(40, 58, 240, 84, 'white', 36), r(40, 82, 240, 36, 'black', 6)];
const stand = [c(160, 100, 46, 'dark'), c(160, 100, 40, 'black'), r(174, 98, 16, 22, 'hole', 2)];
const lying = (portsRight: boolean) => [
  r(50, 34, 220, 140, 'black', 16), r(50, 158, 220, 14, 'dark', 2),
  ...[0, 1, 2, 3].map((i) => r(portsRight ? 250 - i * 16 : 60 + i * 16, 162, 10, 6, 'metal', 1)),
];
const plate = p('M44 30 Q160 18 276 30 L280 158 Q160 166 40 158 Z', 'white');
// Zoom sur le ventilateur, console couchée. Le câble part en bas à gauche.
const zoom = [p('M0 6 H214 Q246 10 246 50 V196 H0 Z', 'black')];
const ps5Fan = fan(159, 101, 66);
const wires = [l('M124 158 q-10 6 -14 22')];
const finned = [p('M170 2 H222 Q254 8 254 48 V196 H234 V64 Q230 26 170 20 Z', 'dark'), l('M192 6 L190 18 M212 8 L206 22 M230 16 L218 30 M242 30 L228 42 M250 48 L236 56 M252 72 H236 M252 92 H236 M252 112 H236 M252 132 H236 M252 152 H236 M252 172 H236', 'metal', 2)];
const shroud = [
  l('M108 64 L95 53 M196 48 L206 36 M126 154 L113 165 M210 140 L224 148', 'metal', 14), c(159, 101, 66, 'metal'),
  ...[0, 60, 120, 180, 240, 300].map((a) => c(159 + 42 * Math.cos((a * Math.PI) / 180), 101 + 42 * Math.sin((a * Math.PI) / 180), 13, 'hole')), c(159, 101, 20, 'white'),
];
const fanView = 'Zoom sur le ventilateur. Son câble sort en bas à gauche.';

// PS4 à l'endroit, avant en bas : le disque dur est devant à gauche.
const up = [r(72, 8, 176, 184, 'dark', 4)];
const ps4Upright = 'Console à l’endroit, avant en bas du dessin.';
const gloss = r(72, 8, 72, 184, 'black', 4);
const matte = r(144, 8, 104, 184, 'black', 4);
const hdd = [r(80, 106, 58, 64, 'metal', 3), ...[116, 126, 136, 146].map((y) => l(`M92 ${y} H126`, 'dark', 2))];
const shield = [r(76, 12, 168, 176, 'metal', 4), l('M176 34 H232 M176 42 H236 M190 164 H232 M190 172 H232', 'pcb', 5), p('M104 52 L130 26 V98 Z', 'pcb'), ...hdd];
const press = [p('M180 60 L196 62 L230 88 L236 106 L222 104 L188 78 Z', 'white')];
const board = [r(78, 14, 164, 172, 'pcb', 3), r(186, 62, 44, 44, 'black', 2)];
// PS4 retournée, arrière en bas : alimentation derrière, lecteur devant à gauche.
const down = [r(60, 12, 200, 176, 'dark', 5)];
const inside = 'Console retournée, arrière en bas du dessin.';
const drive = [r(68, 26, 102, 104, 'metal', 4), c(116, 72, 24, 'white'), c(116, 72, 6, 'hole')];
const flat = fan(214, 60, 34);
const psu = [r(62, 104, 196, 74, 'black', 4), l('M142 176 V140 L160 108', 'dark', 3)];
const lowerBoard = [r(66, 108, 188, 72, 'metal', 3), r(72, 134, 40, 34, 'pcb', 2)];

const pad = 'M92 40 Q160 26 228 40 Q262 48 276 110 Q288 172 262 176 Q244 178 224 138 Q160 128 96 138 Q76 178 58 176 Q32 172 44 110 Q58 48 92 40 Z';
const sticks = [c(126, 112, 14, 'black'), c(194, 112, 14, 'black')];
const trim = [p('M104 92 Q160 84 216 92 Q224 116 222 138 Q160 128 98 138 Q96 116 104 92 Z', 'dark')];

const ps5: [string, Omit<Scene, 'photos'>, string][] = [
  ['socle', { view: 'Console retournée, dessous vers toi.', base: under, screws: { A: [[160, 100]] }, moves: [lift(stand, [224, 92])] }, `${PS5}284356`],
  ['bouchon', {
    view: 'Le dessous du socle à gauche, le dessous de la console à droite.',
    base: [r(196, 58, 110, 84, 'white', 30), r(196, 82, 110, 36, 'black', 6), c(250, 100, 8, 'hole')],
    moves: [
      { parts: [c(84, 100, 54, 'dark'), c(84, 100, 48, 'black'), c(84, 100, 6, 'hole'), r(102, 98, 28, 34, 'hole', 3)], rot: -50, origin: [84, 100], t: [0.75, 0.97] },
      { parts: [c(110, 108, 6, 'dark')], d: [140, -8], arrow: [146, 92], t: [0.38, 0.7] },
      { parts: [r(119, 162, 7, 24, 'metal', 2)], d: [0, -60], fade: true, t: [0.05, 0.32] },
    ],
  }, `${PS5}284361`],
  ['gauche', { view: 'Console couchée, façade gauche au-dessus. Prises vers toi, à droite.', base: lying(true), moves: [slide([plate, label(66, 148, 'PS')], [44, 0], [138, 100])], rings: [[56, 144]] }, `${PS5_CLEAN}284041`],
  ['droite', { view: 'Console couchée, façade droite au-dessus. Prises vers toi, à gauche.', base: lying(false), moves: [slide([plate], [-44, 0], [182, 100])], rings: [[264, 144]] }, `${PS5}283985`],
  ['grille', { view: fanView, base: [...zoom, ...shroud], moves: [lift(finned, [284, 116], [0.45, 0.95]), enter(spudger(184, 66, -1), [44, 0])], rings: [[232, 66]] }, `${PS5}303204`],
  // Rouge, orange et jaune sur la photo : 23,3 mm, 11,4 mm et 31 mm.
  ['carter', { view: fanView, base: [...zoom, ...wires, ...shroud], screws: { B: [[95, 53], [113, 165]], C: [[206, 36]], D: [[224, 148]] } }, `${PS5}283987`],
  ['carter2', { view: fanView, base: [...zoom, ...wires, ...ps5Fan], moves: [lift(shroud, [284, 116])] }, `${PS5}283988`],
  ['cache', { view: fanView, base: [...zoom, ...ps5Fan, ...wires], moves: [lift([p('M88 160 L130 152 L136 174 L96 186 Z', 'dark')], [66, 184], [0.45, 0.95]), enter(spudger(186, 168), [-46, 0])] }, `${PS5}283989`],
  ['ventilo', { view: fanView, base: zoom, moves: [lift(ps5Fan, [284, 116], [0.5, 0.95]), lift([...wires, r(98, 174, 24, 14, 'white', 3)], [84, 188], [0.05, 0.45], [0, -20])] }, `${PS5}283991`],
];

const ps4: [string, Omit<Scene, 'photos'>, string][] = [
  ['disque', {
    view: ps4Upright, base: [...up, matte], screws: { A: [[79, 160]] }, screwsAt: [0.3, 0.6],
    moves: [slide(hdd, [0, 40], [58, 130], [0.64, 0.97]), slide([gloss], [-46, 0], [58, 60], [0.02, 0.28])],
  }, '272739'],
  ['arriere', {
    view: 'Console retournée, face arrière vers toi.', base: [r(26, 58, 268, 36, 'black', 3), r(34, 94, 252, 10, 'dark', 1), r(26, 104, 268, 36, 'black', 3), ...[62, 80, 98, 116, 170, 188, 206, 224].map((x) => r(x, 66, 12, 20, 'hole', 2)), r(158, 114, 20, 10, 'metal', 1), r(188, 112, 18, 14, 'metal', 1), r(216, 114, 22, 10, 'metal', 1)],
    screws: { B: [[42, 76], [146, 76], [278, 76], [140, 121]] },
  }, '273414'],
  ['dessous', { view: inside, base: [...down, ...drive, ...flat, ...psu], moves: [lift([r(56, 8, 208, 184, 'black', 5), l('M144 10 V190', 'dark', 3)], [292, 116])] }, '273415'],
  ['alim', {
    view: inside, base: [...down, ...drive, ...flat, ...lowerBoard, ...psu], screws: { C: [[70, 114], [250, 114], [138, 168]], D: [[74, 164], [246, 164]] },
    moves: [lift(plug(50, 138), [24, 146], [0.02, 0.3], [0, -20])],
  }, '275173'],
  ['alim2', { view: inside, base: [...down, ...drive, ...flat, ...lowerBoard], moves: [lift(psu, [286, 156])], rings: [[68, 142]] }, '275174'],
  ['wifi', {
    view: inside, base: [...down, ...drive, ...flat, ...lowerBoard], screws: { E: [[72, 40]] },
    moves: [lift([r(60, 8, 40, 20, 'white', 2), l('M74 26 Q60 90 82 148', 'black', 3), c(82, 148, 5, 'metal')], [36, 80])], rings: [[82, 148]],
  }, '275321'],
  ['nappes', {
    view: inside, base: [...down, ...drive, ...flat, ...lowerBoard, r(146, 108, 26, 12, 'white', 2), r(92, 146, 22, 12, 'white', 2)],
    moves: [slide([l('M158 122 L108 146', 'cable', 12)], [22, 20], [140, 150], [0.05, 0.55]), lift(plug(78, 140), [48, 156], [0.6, 0.95], [0, -20])], rings: [[159, 114], [103, 152]],
  }, '273509'],
  ['lecteur', { view: inside, base: [...down, ...flat, ...lowerBoard], screws: { F: [[172, 26], [64, 138], [152, 130]], G: [[122, 20]] }, moves: [lift(drive, [36, 100])] }, '273514'],
  ['dessus', { view: ps4Upright, base: [...up, ...shield], screws: { H: [[130, 105], [133, 183]] }, moves: [lift([matte], [276, 116])] }, '275215'],
  ['blindage', {
    view: ps4Upright, base: [...up, ...shield, ...press],
    screws: { I: [[81, 15], [137, 15], [240, 15], [240, 66], [81, 80], [81, 104], [240, 122], [138, 143], [76, 164], [150, 183], [202, 183], [240, 182]] },
  }, '275217'],
  ['pression', { view: ps4Upright, base: [...up, ...shield, ...press], screws: { J: [[185, 66], [233, 103]] }, alternate: true }, '275218'],
  ['carte', { view: ps4Upright, base: up, moves: [lift(board, [276, 90], [0.5, 0.95]), lift(plug(240, 144), [272, 156], [0.02, 0.42], [0, -20])] }, '275221'],
  ['radiateur', {
    view: ps4Upright, base: [...up, ...fan(212, 150, 28)], screws: { K: [[150, 86], [172, 106], [176, 161]] },
    moves: [lift([p('M76 12 H244 V116 H186 V188 H144 V104 H76 Z', 'metal'), l('M152 74 V96 L176 118 V172', 'white', 6)], [276, 90])],
  }, '275226'],
  ['ventilo', { view: 'Zoom sur l’avant droit de la console.', base: [r(24, 2, 272, 196, 'dark', 4)], screws: { L: [[89, 114], [225, 153]] }, moves: [lift([p('M181 4 Q256 8 254 80 Q252 130 236 162 Q190 170 128 140 L80 120 Q82 100 108 96 Q100 10 181 4 Z', 'white'), ...fan(181, 73, 56)], [276, 110])] }, '275228'],
];

const dualsense: [string, Omit<Scene, 'photos'>, string][] = [
  ['garniture', {
    view: 'Manette vue de face.', base: [p(pad, 'white'), r(120, 46, 80, 36, 'white', 8)],
    moves: [lift(trim, [160, 176], [0.45, 0.95]), { parts: sticks, t: [0, 1] }, enter(pick(240, 154), [-24, -20])], rings: [[216, 132], [104, 132]],
  }, '285180'],
  ['l1r1', {
    view: 'Manette vue de face, L1 à gauche et R1 à droite.', base: [r(80, 34, 42, 18, 'black', 6), r(198, 34, 42, 18, 'black', 6), p(pad, 'white'), r(120, 46, 80, 36, 'white', 8), ...sticks],
    moves: [slide([r(78, 26, 46, 14, 'dark', 6), label(101, 37, 'L1')], [0, -20], [66, 34], [0.05, 0.45]), slide([r(196, 26, 46, 14, 'dark', 6), label(219, 37, 'R1')], [0, -20], [254, 34], [0.5, 0.9])],
  }, '285259'],
  ['vis', { view: 'Manette vue de dos. Les vis B sont au ras de L2 et R2.', base: [r(78, 22, 40, 24, 'black', 8), r(202, 22, 40, 24, 'black', 8), p(pad, 'white')], screws: { A: [[62, 162], [258, 162]], B: [[114, 46], [206, 46]] } }, '389398'],
  ['coque', {
    view: 'Manette posée sur ses sticks, dos vers toi.', base: [p(pad, 'dark'), r(112, 48, 96, 68, 'pcb', 4), r(120, 56, 66, 50, 'battery', 4)],
    moves: [lift([p(pad, 'white')], [160, 188], [0.45, 0.95]), enter(spudger(8, 140, -1), [36, -30], [0.05, 0.4]), enter(spudger(312, 140), [-36, -30], [0.05, 0.4])], rings: [[138, 130], [182, 130]],
  }, '389400'],
  ['batterie', { view: 'Coque arrière retirée, dos vers toi.', base: [p(pad, 'dark'), r(112, 48, 96, 68, 'pcb', 4)], moves: [lift([r(120, 56, 66, 50, 'battery', 4)], [104, 96], [0.5, 0.95]), lift(plug(198, 66), [226, 80], [0.05, 0.42], [0, -20])] }, '285269'],
];

export const sony: Record<string, Scene> = Object.fromEntries([
  ...ps5.map(([id, s, photos]) => [`ps5/${id}`, { ...s, photos }]),
  ...ps4.map(([id, s, step]) => [`ps4/${id}`, { ...s, photos: PS4 + step }]),
  ...dualsense.map(([id, s, step]) => [`dualsense/${id}`, { ...s, photos: DS + step }]),
]);
