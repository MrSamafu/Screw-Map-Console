import type { Guide, Step } from '../data/types.ts';
import { genericScene } from './generic.ts';
import { rendered } from './scenes.gen.ts';
import type { Scene } from './types.ts';

/** Schémas indexés par « idDuGuide/idDeLÉtape ». Une étape sans schéma montre seulement le geste. */
export const scenes: Record<string, Scene> = Object.fromEntries(Object.entries(rendered).filter(([k]) => !k.startsWith('geste/')));
export const sceneOf = (guide: Guide, step: Step): Scene => scenes[`${guide.id}/${step.id}`] ?? genericScene(guide, step);

/** Vis dont la source ne donne pas la place, par case. */
export const unplaced = (scene: Scene, step: Step) =>
  (step.screws ?? []).map((s) => ({ s, n: s.n - (scene.screws?.[s.id]?.length ?? 0) })).filter((x) => x.n > 0);
