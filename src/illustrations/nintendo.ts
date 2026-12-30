import { c, enter, l, label, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const SW = 'https://www.ifixit.com/Guide/Nintendo+Switch+Fan+Replacement/113058';
const JC = 'https://www.ifixit.com/Guide/Left+Joy-Con+Joystick+Replacement/113182';

const back = 'Console vue de dos.';
const body = [r(60, 44, 200, 112, 'black', 6)];
const inside = [r(60, 44, 200, 112, 'dark', 6), r(68, 52, 184, 96, 'pcb', 4)];
const shield = [r(70, 54, 180, 92, 'metal', 4), l('M84 70 H236 M84 130 H236', 'white', 2)];
const joy = (x: number, left: boolean) => [p(left ? `M${x + 26} 44 H${x + 14} Q${x} 44 ${x} 62 V138 Q${x} 156 ${x + 14} 156 H${x + 26} Z` : `M${x} 44 H${x + 12} Q${x + 26} 44 ${x + 26} 62 V138 Q${x + 26} 156 ${x + 12} 156 H${x} Z`, 'metal'), c(x + 13, 62, 4, 'black')];

// Joy-Con gauche ouvert : le rail est du côté de la charnière.
const shell = 'M196 14 H150 Q116 14 116 52 V148 Q116 186 150 186 H196 Z';
const cover = [p(shell, 'metal')];
const jc = [p(shell, 'dark'), r(196, 20, 10, 160, 'black', 2), p('M190 24 H154 Q126 24 126 54 V146 Q126 176 154 176 H190 Z', 'pcb')];
const stick = [c(156, 62, 22, 'black'), c(156, 62, 12, 'dark')];
const cell = [r(136, 94, 48, 58, 'battery', 4)];
const midframe = [p('M190 86 H132 V170 Q138 176 154 176 H190 Z', 'white')];
const open = 'Joy-Con ouvert, vu de l’intérieur.';

export const nintendo: Record<string, Scene> = {
  'switch/joycon': { view: back, base: body, moves: [slide([...joy(34, true), ...joy(260, false)], [0, -56], [304, 130])], rings: [[47, 62], [273, 62]], photos: SW },
  'switch/dos': { view: back, base: body, photos: SW },
  'switch/tranches': { view: 'Console vue par la tranche.', base: [label(160, 40, 'Tranche du haut'), r(50, 50, 220, 26, 'black', 5), label(160, 118, 'Tranche du bas'), r(50, 128, 220, 26, 'black', 5)], screws: { B: [[160, 63], [110, 141], [210, 141]] }, photos: SW },
  'switch/cotes': { view: 'Les deux côtés, là où se fixent les Joy-Con.', base: [label(100, 18, 'Un côté'), r(84, 26, 32, 154, 'black', 5), r(92, 32, 16, 142, 'metal', 2), label(220, 18, 'L’autre côté'), r(204, 26, 32, 154, 'black', 5), r(212, 32, 16, 142, 'metal', 2)], screws: { C: [[100, 103], [220, 103]] }, photos: SW },
  'switch/bequille': { view: 'Zoom sur la béquille, au dos de la console.', base: [r(40, 14, 240, 172, 'black', 8), r(120, 40, 80, 120, 'hole', 6), r(132, 52, 40, 30, 'metal', 2)], screws: { D: [[160, 124]] }, moves: [slide([r(122, 42, 76, 116, 'dark', 5)], [0, -70], [220, 116], [0.02, 0.35])], photos: SW },
  'switch/panneau': { view: `${back} Le volet des cartouches est ouvert.`, base: [...inside, ...shield, r(196, 30, 44, 14, 'metal', 3)], moves: [lift([...body, l('M80 146 H240', 'dark', 3)], [284, 124])], rings: [[110, 156], [210, 156]], photos: SW },
  'switch/microsd': { view: 'Zoom sur le lecteur microSD.', base: [r(30, 14, 260, 172, 'metal', 6), r(140, 92, 40, 24, 'black', 2)], screws: { E: [[130, 66]] }, moves: [lift([r(112, 48, 96, 72, 'dark', 5), r(146, 58, 50, 36, 'hole', 2), r(144, 98, 32, 14, 'white', 2)], [228, 104])], photos: SW },
  'switch/blindage': { view: back, base: [...inside, ...shield], photos: SW },
  'switch/plaque': { view: back, base: [...inside, r(130, 78, 50, 40, 'paper', 6)], moves: [lift(shield, [284, 124], [0.4, 0.95]), enter(spudger(36, 100, -1), [32, 0])], photos: SW },
  'switch/batterie': { view: back, base: [...inside, r(80, 88, 104, 52, 'battery', 4), l('M184 112 H206', 'cable', 6)], moves: [lift([r(200, 102, 24, 20, 'white', 3)], [240, 118], [0.4, 0.9], [0, -24]), enter(spudger(262, 112), [-34, 0])], photos: SW },

  'joycon-gauche/dos': { view: 'Joy-Con vu de dos.', base: [r(196, 20, 10, 160, 'black', 2), ...cover], photos: JC },
  'joycon-gauche/ouvrir': { view: 'Joy-Con vu de dos. Le bord du rail sert de charnière.', base: [...jc, ...stick, ...cell], moves: [{ parts: cover, flip: -0.9, origin: [200, 100], t: [0.5, 0.95] }, enter(pick(128, 178), [-20, -90], [0.05, 0.45])], rings: [[136, 180]], photos: JC },
  'joycon-gauche/debranche': { view: open, base: [...jc, ...stick, ...cell], moves: [lift(plug(168, 88), [216, 106], undefined, [0, -24])], photos: JC },
  'joycon-gauche/batterie': { view: open, base: [...jc, ...stick, ...midframe], moves: [lift(cell, [220, 130], [0.45, 0.95]), enter(pick(84, 150), [40, -16])], photos: JC },
  'joycon-gauche/cadre': { view: open, base: [...jc, ...stick, ...midframe], photos: JC },
  'joycon-gauche/zl': {
    view: open, base: [...jc, ...stick, r(142, 118, 26, 12, 'white', 2)],
    moves: [slide([r(149, 104, 12, 16, 'cable', 1)], [0, -14], [178, 126], [0.6, 0.95]), { parts: midframe, flip: -0.9, origin: [130, 130], t: [0.05, 0.5] }], rings: [[155, 124]], photos: JC,
  },
  'joycon-gauche/nappes': {
    view: open, base: [...jc, ...stick, r(142, 98, 26, 10, 'white', 2), r(142, 142, 26, 10, 'white', 2)],
    moves: [slide([l('M176 34 Q180 70 158 100', 'cable', 8)], [22, -10], [204, 80], [0.05, 0.45]), slide([l('M150 82 V142', 'cable', 10)], [-10, -18], [110, 130], [0.5, 0.9])], rings: [[155, 103], [155, 147]], photos: JC,
  },
  'joycon-gauche/visstick': { view: open, base: [...jc, r(130, 36, 52, 52, 'metal', 6), ...stick], screws: { C: [[134, 40], [178, 84]] }, photos: JC },
  'joycon-gauche/stick': { view: open, base: [...jc, c(156, 62, 26, 'hole')], moves: [lift([r(130, 36, 52, 52, 'metal', 6), ...stick], [222, 84])], photos: JC },
};
