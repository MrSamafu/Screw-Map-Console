import { seriesS, seriesX, xboxPad } from './microsoft.ts';
import { joyconLeft, switchGuide } from './nintendo.ts';
import { dualsense, ps4, ps5 } from './sony.ts';
import type { Guide } from './types';

export const guides: Guide[] = [ps5, ps4, switchGuide, seriesX, seriesS, dualsense, joyconLeft, xboxPad];

export const guideById = (id: string) => guides.find((g) => g.id === id);
export const screwsOf = (g: Guide) => g.steps.flatMap((s) => s.screws ?? []);
export const screwCount = (g: Guide) => screwsOf(g).reduce((sum, s) => sum + s.n, 0);
