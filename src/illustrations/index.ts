import type { Guide, Step } from '../data/types.ts';
import { genericScene } from './generic.ts';
import { microsoft } from './microsoft.ts';
import { nintendo } from './nintendo.ts';
import type { Scene } from './shapes.ts';
import { sony } from './sony.ts';

/** Schémas indexés par « idDuGuide/idDeLÉtape ». Une étape sans schéma montre seulement le geste. */
export const scenes: Record<string, Scene> = { ...sony, ...nintendo, ...microsoft };
export const sceneOf = (guide: Guide, step: Step): Scene => scenes[`${guide.id}/${step.id}`] ?? genericScene(guide, step);

/** Vis dont la source ne donne pas la place, par case. */
export const unplaced = (scene: Scene, step: Step) =>
  (step.screws ?? []).map((s) => ({ s, n: s.n - (scene.screws?.[s.id]?.length ?? 0) })).filter((x) => x.n > 0);
