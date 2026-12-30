import { c, enter, fan, l, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const X = 'https://www.ifixit.com/Guide/Xbox+Series+X+Fan+Replacement/141741';
const S = 'https://www.ifixit.com/Guide/Xbox+Series+S+Fan+Replacement/141302';
const PAD = 'https://www.ifixit.com/Guide/Xbox+Series+X%7CS+Controller+(Model+1914)+Back+Housing+Replacement/160496';

const rear = 'Console debout, vue de l’arrière. La base est en bas.';
const tower = [r(94, 8, 132, 184, 'black', 6)];
const towerIn = [r(94, 8, 132, 184, 'dark', 6), r(104, 18, 112, 164, 'metal', 3)];
const rearPanel = [r(100, 14, 120, 172, 'black', 4), ...[28, 36, 44].map((y) => l(`M112 ${y} H208`, 'hole', 3))];
const xFan = [r(112, 24, 96, 96, 'dark', 8), ...fan(160, 72, 42)];

const sBottom = 'Dessous vers toi, arrière de la console en haut du dessin.';
const sShell = [r(56, 26, 208, 148, 'white', 8)];
const sIn = [r(56, 26, 208, 148, 'white', 8), r(66, 36, 188, 128, 'metal', 4)];
const sPsu = [r(76, 46, 84, 108, 'black', 4), l('M88 62 H148 M88 78 H148 M88 94 H148', 'dark', 3)];

const pad = 'M96 38 Q160 28 224 38 Q254 44 270 104 Q286 170 256 172 Q240 172 218 136 Q160 130 102 136 Q80 172 64 172 Q34 170 50 104 Q66 44 96 38 Z';
const gripL = [p('M64 74 Q50 104 46 140 Q46 172 64 172 Q80 170 98 140 Q78 118 64 74 Z', 'dark')];
const gripR = [p('M256 74 Q270 104 274 140 Q274 172 256 172 Q240 170 222 140 Q242 118 256 74 Z', 'dark')];
const bay = [r(126, 54, 68, 72, 'hole', 6)];
const cells = [r(132, 62, 56, 22, 'battery', 8), r(132, 94, 56, 22, 'battery', 8)];
const front = [p(pad, 'white'), c(112, 72, 14, 'black'), c(188, 104, 14, 'black'), c(208, 72, 5, 'dark'), c(220, 62, 5, 'dark'), c(232, 72, 5, 'dark'), c(220, 82, 5, 'dark'), c(134, 104, 10, 'dark')];

export const microsoft: Record<string, Scene> = {
  'xbox-series-x/stickers': { view: rear, base: rearPanel, moves: [lift([r(112, 158, 30, 16, 'paper', 2)], [84, 178], [0.05, 0.45], [0, -16]), { parts: [r(116, 62, 88, 66, 'paper', 2)], rot: -14, origin: [204, 128], t: [0.5, 0.95] }], photos: X },
  // La seconde vis est sous le grand autocollant, sans position plus précise dans la source.
  'xbox-series-x/vis': { view: rear, base: [...rearPanel, r(116, 62, 88, 66, 'paper', 2)], screws: { A: [[127, 166]] }, photos: X },
  'xbox-series-x/panneau': { view: rear, base: [...towerIn, ...xFan], moves: [lift(rearPanel, [250, 130], [0.45, 0.95]), enter(spudger(70, 180, -1), [26, 0]), enter(spudger(250, 180), [-26, 0])], rings: [[108, 180], [212, 180]], photos: X },
  'xbox-series-x/visventilo': { view: rear, base: [...towerIn, ...xFan], photos: X },
  'xbox-series-x/ventilo': { view: rear, base: [...tower, ...towerIn.slice(1)], moves: [lift(plug(160, 140), [190, 150], [0.05, 0.42], [0, -20]), lift(xFan, [250, 100], [0.5, 0.95])], photos: X },

  'xbox-series-s/caches': { view: 'Console vue de l’arrière.', base: [r(36, 56, 248, 88, 'white', 6), r(76, 72, 168, 36, 'hole', 3)], screws: { A: [[52, 130], [268, 130]] }, moves: [lift([c(52, 130, 9, 'paper'), c(268, 130, 9, 'paper')], [86, 134], [0.02, 0.35], [0, -20])], photos: S },
  'xbox-series-s/dessous': { view: sBottom, base: sIn, moves: [slide([...sShell, c(160, 100, 50, 'paper')], [0, -34], [286, 120])], photos: S },
  'xbox-series-s/chassis': { view: sBottom, base: sIn, photos: S },
  'xbox-series-s/coque': { view: sBottom, base: sShell, moves: [{ parts: [r(66, 36, 188, 128, 'metal', 4), ...fan(196, 100, 36)], rot: -12, d: [16, -10], scale: 1.05, origin: [254, 36], t: [0.45, 0.95] }], rings: [[62, 32], [258, 32], [62, 168]], photos: S },
  'xbox-series-s/alimvis': { view: 'Châssis sorti de la coque.', base: [r(56, 26, 208, 148, 'metal', 6), ...sPsu], photos: S },
  'xbox-series-s/alim': { view: 'Châssis retourné.', base: [r(56, 26, 208, 148, 'metal', 6), r(64, 34, 192, 132, 'pcb', 4)], moves: [lift(sPsu, [40, 120], [0.52, 0.95]), lift([r(56, 26, 208, 148, 'metal', 6), r(170, 50, 76, 100, 'hole', 6)], [288, 120], [0.05, 0.45])], photos: S },
  'xbox-series-s/ventilovis': { view: 'Châssis avec le ventilateur.', base: [r(56, 26, 208, 148, 'metal', 6), ...fan(180, 100, 48)], photos: S },
  'xbox-series-s/ventilo': { view: 'Console retournée à nouveau.', base: [r(56, 26, 208, 148, 'metal', 6), r(64, 34, 192, 132, 'pcb', 4)], moves: [lift(plug(100, 110), [128, 122], [0.05, 0.42], [0, -20]), lift(fan(190, 100, 46), [286, 120], [0.5, 0.95])], photos: S },

  'manette-xbox/piles': { view: 'Manette vue de dos.', base: [p(pad, 'white'), ...bay], moves: [lift(cells, [108, 112], [0.5, 0.95]), slide([r(124, 52, 72, 76, 'dark', 6)], [0, -44], [212, 96], [0.05, 0.42])], photos: PAD },
  'manette-xbox/poignees': { view: 'Manette vue de dos.', base: [p(pad, 'white'), ...bay], moves: [lift(gripL, [24, 116], [0.3, 0.6]), lift(gripR, [296, 116], [0.65, 0.95]), enter(pick(110, 158), [-14, -14], [0.02, 0.25])], rings: [[94, 140], [226, 140]], photos: PAD },
  'manette-xbox/vis': { view: 'Manette vue de dos, caches de poignée retirés.', base: [p(pad, 'white'), ...bay], screws: { A: [[100, 62], [160, 72], [220, 62], [76, 146], [244, 146]] }, photos: PAD },
  'manette-xbox/facade': { view: 'Manette vue de face.', base: [p(pad, 'dark'), r(110, 52, 100, 68, 'pcb', 6)], moves: [lift(front, [160, 186])], photos: PAD },
  'manette-xbox/milieu': { view: 'Façade retirée.', base: [p(pad, 'white')], moves: [lift([p('M100 44 Q160 34 220 44 L224 122 Q160 116 96 122 Z', 'dark'), r(114, 56, 92, 52, 'pcb', 4)], [160, 186], [0.45, 0.95]), enter(spudger(66, 54, -1), [28, 0]), enter(spudger(254, 54), [-28, 0])], rings: [[102, 54], [218, 54]], photos: PAD },
};
