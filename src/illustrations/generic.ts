import type { Guide, Step } from '../data/types.ts';
import { rendered } from './scenes.gen.ts';
import type { Scene } from './types.ts';

/**
 * Geste pour une étape qui n'a pas sa propre image.
 * Il illustre l'action lue dans le texte (débrancher, faire levier, soulever, dévisser)
 * sur un objet neutre, jamais l'appareil : aucune position n'est inventée.
 */
export function genericScene(guide: Guide, step: Step): Scene {
  const words = `${step.title}. ${step.text}`.toLowerCase();
  const has = (re: RegExp) => re.test(words);
  const photos = guide.sources.find((s) => s.url.includes('ifixit.com'))?.url;
  const scene = (id: string, view: string): Scene => ({ ...rendered[`geste/${id}`], generic: true, view, photos });

  // Le titre dit l'action principale. Le texte ne sert que de repli.
  const title = step.title.toLowerCase();
  const says = (re: RegExp) => re.test(title);
  if (says(/nappe/) || (says(/débranche/) && has(/nappe/) && !has(/connecteur/))) return scene('nappe', 'Geste : dégager une nappe de son connecteur.');
  if (says(/débranche|connecteur|câble/) && !says(/cache/)) return scene('debranche', 'Geste : tenir le connecteur, pas les fils.');
  if (step.screws?.length) return scene('visse', 'Geste : dévisser en appuyant bien droit.');
  if (says(/retourne/)) return scene('retourne', 'Geste : retourner la pièce sans tirer sur les câbles.');
  if (says(/déclipse|décolle|ouvre|sépare|écarte/) || has(/levier|spatule|médiator|clips/)) return scene(has(/médiator/) ? 'mediator' : 'spatule', 'Geste : dégager le bord avec l’outil, puis soulever.');
  return scene('souleve', 'Geste : retirer la pièce sans forcer.');
}
