import { seriesS, seriesX, xboxPad } from './microsoft.ts';
import { joyconLeft, switchGuide } from './nintendo.ts';
import { nintendoMore } from './nintendo2.ts';
import { others } from './others.ts';
import { playstation } from './playstation.ts';
import { dualsense, ps4, ps5 } from './sony.ts';
import type { Guide } from './types';
import { xboxes } from './xbox.ts';

/** Ordre d'affichage : par marque, du plus récent au plus ancien. */
const [switch2, ...olderNintendo] = nintendoMore;
export const guides: Guide[] = [
  ps5, ...playstation.slice(0, 2), ps4, dualsense, ...playstation.slice(2),
  switch2, switchGuide, joyconLeft, ...olderNintendo,
  seriesX, seriesS, xboxPad, ...xboxes,
  ...others,
];

export const guideById = (id: string) => guides.find((g) => g.id === id);
export const screwsOf = (g: Guide) => g.steps.flatMap((s) => s.screws ?? []);
export const screwCount = (g: Guide) => screwsOf(g).reduce((sum, s) => sum + s.n, 0);
