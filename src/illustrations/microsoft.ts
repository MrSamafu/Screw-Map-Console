import { c, enter, fan, l, label, lift, p, pick, plug, r, type Scene, slide, spudger } from './shapes.ts';

const X = 'https://www.ifixit.com/Guide/Xbox+Series+X+Fan+Replacement/141741#s';
const S = 'https://www.ifixit.com/Guide/Xbox+Series+S+Fan+Replacement/141302#s';
const PAD = 'https://www.ifixit.com/Guide/Xbox+Series+X%7CS+Controller+(Model+1914)+Back+Housing+Replacement/160496#s';

const rear = 'Console debout, vue de l’arrière. La base est en bas.';
const vents = [112 - 82, 0].flatMap((dx) => [0, 1, 2].map((i) => l(`M${122 + dx * 1.6} ${130 + i * 9} H${142 + dx * 1.6}`, 'hole', 5)));
const rearPanel = [r(114, 6, 92, 186, 'black', 4), ...vents, r(152, 128, 16, 8, 'metal', 1), r(152, 140, 16, 8, 'metal', 1), r(152, 154, 16, 10, 'metal', 1)];
const bigSticker = r(119, 106, 84, 15, 'paper', 2);
const smallSticker = r(142, 178, 42, 7, 'paper', 3);
const towerIn = [r(110, 4, 100, 190, 'black', 6), r(118, 12, 84, 174, 'metal', 3), r(126, 26, 68, 10, 'dark', 2), r(150, 40, 20, 140, 'white', 2)];
// Zoom sur le haut de la Series X ouverte : le ventilateur est sous la grille verte.
const xTop = 'Zoom sur le haut de la console, vue de l’arrière.';
const xBody = [p('M56 200 V12 Q56 4 64 4 H256 Q264 4 264 12 V200 Z', 'black'), r(72, 14, 176, 10, 'pcb', 3), r(112, 120, 82, 80, 'metal', 3)];
const xFan = [r(72, 34, 176, 44, 'dark', 4), c(232, 48, 7, 'black'), p('M62 82 H258 V104 H212 L190 90 H130 L108 104 H62 Z', 'dark')];

// Series S vue de dessous, arrière en bas : le motif en X est à droite.
const sBottom = 'Dessous vers toi, arrière de la console en bas du dessin.';
const sShell = [r(40, 34, 240, 132, 'white', 6)];
const xMark = (x: number, y: number, k: number) => [r(x - 34 * k, y - 34 * k, 68 * k, 68 * k, 'metal', 8), l(`M${x - 22 * k} ${y - 22 * k} L${x + 22 * k} ${y + 22 * k} M${x + 22 * k} ${y - 22 * k} L${x - 22 * k} ${y + 22 * k}`, 'white', 9 * k)];
const sPlate = [p('M52 42 H256 Q264 42 264 50 V148 Q264 160 250 160 H52 Z', 'metal'), ...xMark(203, 87, 1)];
const sPsu = [r(50, 44, 92, 104, 'black', 5), label(96, 100, 'PS')];
const sTop = 'Console remise à l’endroit, avant vers toi.';
const sFan = fan(206, 94, 46);

const pad = 'M96 38 Q160 28 224 38 Q254 44 270 104 Q286 170 256 172 Q240 172 218 136 Q160 130 102 136 Q80 172 64 172 Q34 170 50 104 Q66 44 96 38 Z';
const gripL = [p('M64 74 Q50 104 46 140 Q46 172 64 172 Q80 170 98 140 Q78 118 64 74 Z', 'dark')];
const gripR = [p('M256 74 Q270 104 274 140 Q274 172 256 172 Q240 170 222 140 Q242 118 256 74 Z', 'dark')];
const bay = [r(122, 54, 76, 58, 'hole', 4)];
const cells = [r(128, 59, 64, 20, 'battery', 8), r(128, 87, 64, 20, 'battery', 8)];
const front = [p(pad, 'white'), c(112, 72, 14, 'black'), c(188, 104, 14, 'black'), c(208, 72, 5, 'dark'), c(220, 62, 5, 'dark'), c(232, 72, 5, 'dark'), c(220, 82, 5, 'dark'), c(134, 104, 10, 'dark')];

export const microsoft: Record<string, Scene> = {
  'xbox-series-x/stickers': { view: rear, base: [...rearPanel, c(160, 113, 5, 'pcb'), c(160, 181, 4, 'pcb')], moves: [lift([smallSticker], [96, 190], [0.05, 0.45], [0, -16]), { parts: [bigSticker], rot: 38, origin: [203, 113], t: [0.5, 0.95] }], rings: [[126, 113]], photos: `${X}284057` },
  'xbox-series-x/vis': { view: `${rear} La vis du milieu est sous le grand autocollant.`, base: rearPanel, screws: { A: [[160, 113], [160, 180]] }, photos: `${X}284060` },
  'xbox-series-x/panneau': { view: rear, base: towerIn, moves: [lift(rearPanel, [240, 130], [0.45, 0.95]), enter(spudger(86, 184, -1), [28, 0]), enter(spudger(234, 184), [-28, 0])], rings: [[120, 184], [200, 184]], photos: `${X}284061` },
  'xbox-series-x/visventilo': { view: xTop, base: [...xBody, ...xFan], screws: { B: [[163, 100]], C: [[250, 94], [70, 94]] }, photos: `${X}284066` },
  'xbox-series-x/ventilo': { view: xTop, base: xBody, moves: [lift(xFan, [288, 100], [0.5, 0.95]), lift([l('M204 90 Q206 112 184 130', 'black', 5), r(170, 126, 26, 16, 'white', 3)], [222, 146], [0.05, 0.42], [0, -20])], photos: `${X}284067` },

  'xbox-series-s/caches': { view: 'Console vue de l’arrière.', base: [r(30, 62, 260, 60, 'white', 4), r(97, 98, 14, 12, 'hole', 1), r(124, 102, 14, 7, 'hole', 1), r(150, 102, 14, 7, 'hole', 1), r(174, 102, 14, 7, 'hole', 2), r(200, 102, 28, 6, 'hole', 1), r(248, 98, 16, 9, 'hole', 4)], screws: { A: [[42, 114], [278, 114]] }, moves: [lift([c(42, 114, 8, 'paper'), c(278, 114, 8, 'paper')], [70, 160], [0.02, 0.35], [0, -20])], photos: `${S}282886` },
  'xbox-series-s/dessous': { view: sBottom, base: [...sShell, ...sPlate], moves: [slide([...sShell, ...[52, 252].flatMap((x) => [r(x, 42, 16, 6, 'metal', 2), r(x, 152, 16, 6, 'metal', 2)])], [0, 30], [298, 80])], photos: `${S}282898` },
  'xbox-series-s/chassis': { view: sBottom, base: [...sShell, ...sPlate], screws: { B: [[139, 50], [246, 50], [58, 84], [136, 108], [90, 154], [130, 154], [248, 152]] }, photos: `${S}282899` },
  'xbox-series-s/coque': { view: `${sBottom} Écarte d’abord les deux coins entourés.`, base: sShell, moves: [{ parts: sPlate, rot: -12, d: [10, -8], scale: 1.05, origin: [264, 42], t: [0.45, 0.95] }], rings: [[46, 160], [274, 160]], photos: `${S}282900` },
  'xbox-series-s/alimvis': { view: 'Zoom sur la gauche du châssis. Dessous vers toi, arrière en bas.', base: [p('M20 4 H320 V194 H20 Z', 'metal'), r(26, 72, 44, 60, 'white', 6), ...xMark(256, 80, 1.5)], screws: { C: [[62, 17], [30, 36], [68, 70], [29, 146], [70, 146], [38, 180], [72, 180]] }, photos: `${S}282933` },
  'xbox-series-s/alim': { view: sTop, base: [...sShell, r(48, 42, 224, 116, 'pcb', 4), ...sFan], moves: [lift(sPsu, [24, 130], [0.52, 0.95]), lift([p('M40 34 H280 V166 H40 Z M252 94 A46 46 0 1 0 160 94 A46 46 0 1 0 252 94 Z', 'metal')], [298, 120], [0.05, 0.45])], photos: `${S}282934` },
  'xbox-series-s/ventilovis': { view: sBottom, base: sPlate, screws: { D: [[256, 87], [178, 150]] }, photos: `${S}282936` },
  'xbox-series-s/ventilo': { view: sTop, base: [...sShell, r(48, 42, 224, 116, 'pcb', 4), r(84, 118, 30, 28, 'black', 2)], moves: [lift(sFan, [298, 120], [0.5, 0.95]), lift(plug(136, 128), [164, 154], [0.05, 0.42], [0, -20])], photos: `${S}282937` },

  'manette-xbox/piles': { view: 'Manette vue de dos.', base: [p(pad, 'white'), ...bay], moves: [lift(cells, [106, 104], [0.5, 0.95]), slide([r(120, 52, 80, 62, 'dark', 6)], [0, -44], [214, 96], [0.05, 0.42])], photos: `${PAD}337560` },
  'manette-xbox/poignees': { view: 'Manette vue de dos.', base: [p(pad, 'white'), ...bay], moves: [lift(gripL, [24, 116], [0.3, 0.6]), lift(gripR, [296, 116], [0.65, 0.95]), enter(pick(110, 158), [-14, -14], [0.02, 0.25])], rings: [[94, 140], [226, 140]], photos: `${PAD}337844` },
  'manette-xbox/vis': { view: 'Manette vue de dos, caches de poignée retirés.', base: [p(pad, 'white'), ...bay], screws: { A: [[68, 78], [160, 86], [252, 78], [64, 158], [256, 158]] }, photos: `${PAD}337567` },
  'manette-xbox/facade': { view: 'Manette vue de face.', base: [p(pad, 'dark'), r(110, 52, 100, 68, 'pcb', 6)], moves: [lift(front, [160, 186])], photos: `${PAD}337569` },
  'manette-xbox/milieu': { view: 'Manette vue de dos. L’outil se glisse en haut du logement des piles.', base: [p(pad, 'white'), ...bay], moves: [slide([p('M84 44 Q92 22 122 28 H198 Q228 22 236 44 Q198 34 160 34 Q122 34 84 44 Z', 'dark')], [0, -20], [268, 46], [0.45, 0.95]), enter(spudger(96, 58, -1), [28, 0]), enter(spudger(224, 58), [-28, 0])], rings: [[130, 58], [190, 58]], photos: `${PAD}337570` },
};
