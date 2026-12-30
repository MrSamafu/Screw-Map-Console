import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guides, screwCount, screwsOf } from '../src/data/index.ts';
import { backward, forward, missing, setAll, start, stepAt, toggle } from '../src/lib/progress.ts';

// Totaux recalculés à la main depuis les guides sources.
const totals: Record<string, number> = {
  ps5: 5, ps4: 36, switch: 17, 'xbox-series-x': 5, 'xbox-series-s': 18, dualsense: 4, 'joycon-gauche': 9, 'manette-xbox': 5,
  'ps5-slim': 4, 'ps5-pro': 4, 'ps4-slim': 48, 'ps4-pro': 47, ps3: 7, 'ps3-slim': 15, 'ps3-super-slim': 35, ps2: 10, 'ps2-slim': 9, ps1: 10,
  psp: 7, 'ps-vita': 10, 'ps-vita-slim': 7, 'dualshock-4': 4, 'dualshock-4-v2': 4, 'dualshock-3': 5, 'dualshock-2': 7,
  'xbox-one-x': 20, 'xbox-one-s': 9, 'xbox-one': 10, 'xbox-360-s': 13, 'xbox-360': 6, xbox: 9, 'manette-xbox-one': 5, 'manette-xbox-360': 7,
  'switch-oled': 16, 'switch-lite': 12, 'switch-2': 21, 'wii-u': 14, wii: 15, gamecube: 6, n64: 34, snes: 13, nes: 20,
  'new-3ds-xl': 8, '3ds': 10, 'ds-lite': 7, 'gba-sp': 6, gba: 7, gbc: 9, 'game-boy-pocket': 6, 'game-boy': 16,
  'joycon-2-gauche': 4, 'joycon-droit': 9, 'manette-switch-pro': 6, 'wii-u-gamepad': 12, wiimote: 4, 'manette-gamecube': 6, 'manette-n64': 12, 'manette-snes': 5,
  'steam-deck': 13, 'steam-deck-oled': 12, 'rog-ally': 10, dreamcast: 8, saturn: 5, 'mega-drive': 6,
};

for (const g of guides) {
  test(`${g.name} : données cohérentes`, () => {
    assert.equal(screwCount(g), totals[g.id]);
    const cases = screwsOf(g).map((s) => s.id);
    assert.deepEqual(cases, [...cases].sort(), 'cases dans l’ordre alphabétique');
    assert.equal(new Set(cases).size, cases.length);
    assert.equal(new Set(g.steps.map((s) => s.id)).size, g.steps.length);
    for (const s of g.steps) assert.ok(s.title && s.text && s.back);
    assert.ok(g.sources.every((s) => s.url.startsWith('https://')));
  });

  test(`${g.name} : le remontage suit l’ordre inverse et remet tout`, () => {
    let p = start();
    const down: string[] = [];
    while (p.phase === 'demontage') {
      const s = stepAt(g, p)!;
      down.push(s.id);
      for (const v of s.screws ?? []) p = setAll(p, v, true);
      p = forward(g, p);
    }
    p = forward(g, p);
    const up: string[] = [];
    while (p.phase === 'remontage') {
      const s = stepAt(g, p)!;
      up.push(s.id);
      for (const v of s.screws ?? []) p = setAll(p, v, true);
      p = forward(g, p);
    }
    assert.equal(p.phase, 'fini');
    assert.deepEqual(up, down.reverse());
    assert.equal(screwsOf(g).reduce((n, s) => n + missing(p, s), 0), 0);
  });
}

test('identifiants de guides uniques', () => {
  assert.equal(new Set(guides.map((g) => g.id)).size, guides.length);
  assert.equal(guides.length, Object.keys(totals).length);
});

test('une vis sortie et non remise est signalée', () => {
  const g = guides[0];
  const s = screwsOf(g)[1];
  let p = setAll(start(), s, true);
  assert.equal(missing(p, s), 2);
  p = toggle({ ...p, phase: 'remontage' }, s, 0);
  assert.equal(missing(p, s), 1);
});

test('revenir en arrière défait avancer', () => {
  const g = guides[0];
  let p = start();
  for (let i = 0; i < g.steps.length + 3; i++) {
    const n = forward(g, p);
    const b = backward(g, n);
    assert.deepEqual([b.phase, b.index], [p.phase, p.index]);
    p = n;
  }
});
