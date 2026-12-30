import assert from 'node:assert/strict';
import { test } from 'node:test';
import { guides, screwCount, screwsOf } from '../src/data/index.ts';
import { backward, forward, missing, setAll, start, stepAt, toggle } from '../src/lib/progress.ts';

// Totaux recalculés à la main depuis les guides sources.
const totals: Record<string, number> = {
  ps5: 5, ps4: 36, switch: 17, 'xbox-series-x': 5, 'xbox-series-s': 18, dualsense: 4, 'joycon-gauche': 9, 'manette-xbox': 5,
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
