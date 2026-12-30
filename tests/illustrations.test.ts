import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { guides } from '../src/data/index.ts';
import { genericScene } from '../src/illustrations/generic.ts';
import { scenes } from '../src/illustrations/index.ts';
import { H, W } from '../src/illustrations/types.ts';

const illustrated = ['ps5', 'ps4', 'switch', 'xbox-series-x', 'xbox-series-s', 'dualsense', 'joycon-gauche', 'manette-xbox'];

test('chaque étape des guides illustrés a son schéma', () => {
  for (const g of guides.filter((x) => illustrated.includes(x.id))) for (const s of g.steps) assert.ok(scenes[`${g.id}/${s.id}`], `${g.id}/${s.id}`);
});

for (const [key, scene] of Object.entries(scenes)) {
  test(`${key} : schéma cohérent avec le guide`, () => {
    const [guideId, stepId] = key.split('/');
    const step = guides.find((g) => g.id === guideId)?.steps.find((s) => s.id === stepId);
    assert.ok(step, 'étape inconnue');
    for (const [id, at] of Object.entries(scene.screws ?? {})) {
      const group = step.screws?.find((s) => s.id === id);
      assert.ok(group, `case ${id} absente de l’étape`);
      assert.equal(at.length, group.n, `nombre de vis ${id} dessinées`);
    }
    const points = [...Object.values(scene.screws ?? {}).flat(), ...(scene.rings ?? []), ...(scene.moves ?? []).flatMap((m) => (m.arrow ? [m.arrow] : []))];
    for (const [x, y] of points) assert.ok(x >= 0 && x <= W && y >= 0 && y <= H, `point hors du dessin : ${x}, ${y}`);
    for (const m of scene.moves ?? []) if (m.t) assert.ok(m.t[0] >= 0 && m.t[0] < m.t[1] && m.t[1] <= 1);
    if (scene.photos) assert.ok(scene.photos.startsWith('https://'));
    assert.ok(step.screws?.length || scene.moves?.length, 'rien ne bouge');
  });
}

test('toute étape a un schéma de geste, sans place de vis inventée', () => {
  for (const g of guides) for (const s of g.steps) {
    const scene = genericScene(g, s);
    assert.ok(scene.generic && scene.moves?.length);
    assert.equal(scene.screws, undefined);
  }
});

test('chaque image de schéma existe dans l’app', () => {
  const listed = readFileSync('src/illustrations/images.gen.ts', 'utf8');
  const all = [...Object.values(scenes), ...guides.flatMap((g) => g.steps.map((s) => genericScene(g, s)))];
  const names = new Set(all.flatMap((s) => [s.img, ...(s.moves ?? []).flatMap((m) => [m.img, m.back, m.shadow])]).filter((n) => n !== undefined));
  for (const h of ['croix', 'tri', 'torx', 'fente', 'gamebit', 'croix-or']) names.add(`vis-${h}`);
  for (const n of names) assert.ok(existsSync(`assets/etapes/${n}.webp`) && listed.includes(`'${n}'`), n);
});
