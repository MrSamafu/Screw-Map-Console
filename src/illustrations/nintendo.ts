import { c, enter, fan, l, label, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const SW = 'https://www.ifixit.com/Guide/Nintendo+Switch+Fan+Replacement/113058#s';
const JC = 'https://www.ifixit.com/Guide/Left+Joy-Con+Joystick+Replacement/113182#s';

// Switch vue de dos : béquille en bas à gauche, ventilateur au centre, batterie à droite.
const back = 'Console vue de dos.';
const body = [r(60, 44, 200, 114, 'black', 6), r(74, 90, 24, 66, 'dark', 4)];
const inside = [r(60, 44, 200, 114, 'dark', 6), r(66, 50, 188, 102, 'pcb', 4), ...fan(144, 83, 17)];
const shield = [p('M66 50 H254 V152 H66 Z M166 83 A22 22 0 1 0 122 83 A22 22 0 1 0 166 83 Z', 'metal'), ...fan(144, 83, 17), l('M100 142 H146 M162 142 H208', 'black', 7)];
const joy = (x: number, left: boolean) => [p(left ? `M${x + 26} 44 H${x + 14} Q${x} 44 ${x} 62 V140 Q${x} 158 ${x + 14} 158 H${x + 26} Z` : `M${x} 44 H${x + 12} Q${x + 26} 44 ${x + 26} 62 V140 Q${x + 26} 158 ${x + 12} 158 H${x} Z`, 'metal'), c(x + 13, 62, 4, 'black')];
const rail = (x: number) => [r(x, 26, 32, 154, 'black', 5), r(x + 8, 32, 16, 142, 'metal', 2), ...[56, 84, 126, 164].map((y) => c(x + 16, y, 4, 'dark'))];

// Joy-Con gauche vu de dos : le rail est à gauche, ZL en haut.
const shell = 'M124 14 H168 Q204 14 204 52 V148 Q204 186 168 186 H124 Z';
const railBar = r(114, 20, 10, 160, 'black', 2);
const cover = [p(shell, 'metal'), railBar];
// Le panneau arrière s'ouvre avec le rail, reliés par deux nappes.
const opened = [p('M88 14 H44 Q8 14 8 52 V148 Q8 186 44 186 H88 Z', 'metal'), r(88, 20, 10, 160, 'black', 2), l('M96 82 H128', 'cable', 8), l('M96 152 H128', 'cable', 6)];
const jc = [p(shell, 'dark'), p('M130 82 H196 V156 H130 Z', 'pcb'), r(136, 162, 58, 16, 'white', 3), p('M130 20 H166 Q188 22 196 40 H130 Z', 'black')];
const stick = [r(140, 44, 42, 36, 'metal', 3), c(161, 62, 7, 'white')];
const cell = [r(140, 58, 52, 82, 'battery', 4)];
const midframe = [r(134, 48, 64, 98, 'white', 4), r(140, 58, 52, 82, 'paper', 3)];
const open = 'Joy-Con ouvert, vu de dos, ZL en haut. Le panneau reste à gauche.';

export const nintendo: Record<string, Scene> = {
  'switch/joycon': { view: back, base: body, moves: [slide([...joy(34, true), ...joy(260, false)], [0, -56], [304, 130])], rings: [[47, 62], [273, 62]], photos: `${SW}279123` },
  'switch/dos': { view: back, base: body, screws: { A: [[68, 50], [252, 50], [68, 152], [252, 152]] }, photos: `${SW}279126` },
  'switch/tranches': {
    view: 'Zooms. En haut, la vis est entre le volume et la grille. En bas, les vis encadrent la prise USB-C.',
    base: [label(160, 40, 'Tranche du haut'), r(20, 48, 280, 30, 'black', 5), r(32, 57, 52, 12, 'dark', 6), r(182, 55, 92, 16, 'hole', 8), label(160, 118, 'Tranche du bas'), r(20, 126, 280, 30, 'black', 5), r(144, 134, 32, 14, 'metal', 7)],
    screws: { B: [[160, 63], [112, 141], [208, 141]] }, photos: `${SW}279127`,
  },
  'switch/cotes': { view: 'Les deux rails des Joy-Con. Retire seulement la vis centrale de chaque côté.', base: [label(100, 18, 'Un côté'), ...rail(84), label(220, 18, 'L’autre côté'), ...rail(204)], screws: { C: [[100, 105], [220, 105]] }, photos: `${SW}279128` },
  'switch/bequille': {
    view: 'Zoom en bas à gauche, console vue de dos.', base: [p('M60 0 H320 V176 H70 Q60 176 60 166 Z', 'black'), r(84, 10, 66, 160, 'hole', 4), r(90, 142, 54, 26, 'metal', 2)], screws: { D: [[117, 155]] },
    moves: [slide([r(86, 12, 62, 156, 'dark', 5)], [0, -40], [184, 110], [0.02, 0.35], false)], photos: `${SW}279130`,
  },
  'switch/panneau': { view: `${back} Le volet des cartouches est ouvert, en haut à gauche.`, base: [...inside, ...shield, r(74, 30, 32, 14, 'dark', 3)], moves: [lift(body, [284, 124])], rings: [[110, 158], [210, 158]], photos: `${SW}279131` },
  'switch/microsd': {
    view: 'Zoom en bas à gauche, console vue de dos.', base: [p('M40 0 H320 V186 H50 Q40 186 40 176 Z', 'metal')], screws: { E: [[104, 106]] },
    moves: [lift([r(86, 52, 134, 100, 'cable', 5), r(138, 66, 72, 78, 'black', 3), r(136, 40, 44, 24, 'dark', 2)], [250, 116])], rings: [[158, 50]], photos: `${SW}216025`,
  },
  'switch/blindage': { view: `${back} Ventilateur au centre.`, base: [r(60, 44, 200, 114, 'dark', 6), ...shield], screws: { F: [[72, 51], [248, 47], [157, 106], [252, 141], [94, 153], [226, 153]] }, photos: `${SW}216028` },
  'switch/plaque': { view: back, base: inside, moves: [lift(shield, [284, 124], [0.4, 0.95]), enter(spudger(36, 100, -1), [32, 0])], photos: `${SW}216029` },
  'switch/batterie': { view: `${back} Le connecteur est en bas, sous la batterie.`, base: [...inside, r(172, 54, 78, 70, 'battery', 4), l('M186 124 Q184 140 162 140', 'cable', 6)], moves: [lift([r(138, 130, 24, 18, 'white', 3)], [118, 148], [0.4, 0.9], [0, -24]), enter(spudger(206, 150), [-46, -6])], photos: `${SW}216409` },

  'joycon-gauche/dos': { view: 'Joy-Con vu de dos, rail à gauche et ZL en haut.', base: [p('M130 20 Q180 -4 214 40 L204 60 L150 30 Z', 'black'), ...cover, c(142, 36, 6, 'black')], screws: { A: [[134, 24], [186, 48], [184, 164], [132, 178]] }, photos: `${JC}216312` },
  'joycon-gauche/ouvrir': {
    view: 'Joy-Con vu de dos, rail à gauche. Le rail part avec le panneau.', base: [l('M100 82 H128', 'cable', 8), l('M100 152 H128', 'cable', 6), ...jc, ...stick, ...midframe, ...cell],
    moves: [{ parts: cover, flip: -0.95, origin: [106, 100], t: [0.5, 0.95] }, enter(pick(176, 172), [24, -96], [0.05, 0.45])], rings: [[178, 184]], photos: `${JC}216313`,
  },
  'joycon-gauche/debranche': { view: open, base: [...opened, ...jc, ...stick, ...midframe, ...cell], moves: [lift(plug(166, 152), [222, 164], undefined, [0, -24])], photos: `${JC}216315` },
  'joycon-gauche/batterie': { view: open, base: [...opened, ...jc, ...stick, ...midframe], moves: [lift(cell, [226, 116], [0.45, 0.95]), enter(pick(226, 66), [-40, 8])], photos: `${JC}216318` },
  'joycon-gauche/cadre': { view: `${open} Les trois vis à retirer sont dorées.`, base: [...opened, ...jc, ...stick, ...midframe], screws: { B: [[180, 118], [150, 90], [191, 154]] }, photos: `${JC}216321` },
  'joycon-gauche/zl': {
    view: 'Joy-Con ouvert, vu de dos. Le cadre se retourne vers la droite.', base: [...opened, ...jc, ...stick, r(156, 90, 14, 16, 'white', 2)],
    moves: [slide([r(170, 93, 24, 10, 'cable', 1)], [26, 0], [172, 120], [0.6, 0.95]), { parts: midframe, flip: -0.95, origin: [206, 100], t: [0.05, 0.5] }], rings: [[161, 98]], photos: `${JC}216322`,
  },
  'joycon-gauche/nappes': {
    view: 'Joy-Con ouvert, vu de dos. Nappe du bouton − d’abord, stick ensuite.', base: [...opened, ...jc, ...stick, r(142, 90, 14, 14, 'white', 2), r(180, 92, 14, 14, 'white', 2)],
    moves: [slide([l('M182 74 Q196 80 188 98', 'battery', 8)], [16, -14], [208, 84], [0.5, 0.9]), slide([l('M138 46 Q176 66 150 96', 'cable', 7)], [-20, -14], [128, 116], [0.05, 0.45])], rings: [[149, 97], [187, 99]], photos: `${JC}241830`,
  },
  'joycon-gauche/visstick': { view: open, base: [...opened, ...jc, ...stick], screws: { C: [[136, 46], [178, 84]] }, photos: `${JC}241729` },
  'joycon-gauche/stick': { view: open, base: [...opened, ...jc, c(161, 62, 19, 'hole')], moves: [lift(stick, [222, 84])], photos: `${JC}241730` },
};
