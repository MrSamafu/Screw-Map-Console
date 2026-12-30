import { gestes } from './gestes.js';
import { ps4 } from './ps4.js';
import { ps5 } from './ps5.js';
import { joycon, nswitch } from './nintendo.js';
import { seriesS, seriesX } from './xbox.js';
import { dualsense, manette } from './pads.js';
const pre = (g, o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`${g}/${k}`, v]));
export const all = { ...pre('ps5', ps5), ...pre('ps4', ps4), ...pre('switch', nswitch), ...pre('joycon-gauche', joycon), ...pre('xbox-series-x', seriesX), ...pre('xbox-series-s', seriesS), ...pre('dualsense', dualsense), ...pre('manette-xbox', manette), ...pre('geste', gestes) };
