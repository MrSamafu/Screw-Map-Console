import type { Guide, Step } from '../data/types.ts';
import { enter, l, lift, type Move, pick, plug, r, type Scene, type Shape, slide, spudger } from './shapes.ts';

/**
 * Schéma du geste pour une étape qui n'a pas son propre dessin.
 * Il illustre l'action lue dans le texte (débrancher, faire levier, soulever, dévisser)
 * et jamais l'appareil : aucune position n'est inventée.
 */
export function genericScene(guide: Guide, step: Step): Scene {
  const words = `${step.title}. ${step.text}`.toLowerCase();
  const has = (re: RegExp) => re.test(words);
  const photos = guide.sources.find((s) => s.url.includes('ifixit.com'))?.url;
  const scene = (view: string, base: Shape[], moves: Move[]): Scene => ({ generic: true, view, base, moves, photos });

  // Le titre dit l'action principale. Le texte ne sert que de repli.
  const title = step.title.toLowerCase();
  const says = (re: RegExp) => re.test(title);
  if (says(/nappe/) || (says(/débranche/) && has(/nappe/) && !has(/connecteur/))) {
    return scene('Geste : dégager une nappe de son connecteur.', [r(70, 40, 180, 120, 'pcb', 6), r(130, 104, 60, 16, 'white', 3)], [slide([r(140, 58, 40, 50, 'cable', 2)], [0, -34], [212, 100])]);
  }
  if (says(/débranche|connecteur|câble/) && !says(/cache/)) {
    return scene('Geste : tenir le connecteur, pas les fils.', [r(70, 40, 180, 120, 'pcb', 6), r(144, 92, 32, 20, 'hole', 3)], [lift(plug(160, 102), [206, 116])]);
  }
  if (step.screws?.length) {
    return scene('Geste : dévisser en appuyant bien droit.', [r(60, 132, 200, 40, 'metal', 6), r(154, 132, 12, 34, 'hole', 2)], [
      { parts: [r(146, 122, 28, 10, 'dark', 3), r(155, 132, 10, 30, 'metal', 2), l('M156 140 L164 143 M156 147 L164 150 M156 154 L164 157', 'dark', 1.5)], d: [0, -36], arrow: [204, 122], t: [0.1, 0.9] },
      { parts: [r(157, 82, 6, 40, 'metal', 1), r(148, 30, 24, 54, 'tool', 8)], d: [0, -36], t: [0.1, 0.9] },
    ]);
  }
  const plate = [r(80, 60, 160, 80, 'white', 10)];
  const under = [r(70, 50, 180, 100, 'dark', 12)];
  if (says(/retourne/)) {
    return scene('Geste : retourner la pièce sans tirer sur les câbles.', under, [{ parts: [...plate, r(96, 74, 40, 14, 'metal', 3)], flip: -0.95, origin: [160, 100], t: [0.15, 0.85] }]);
  }
  if (says(/déclipse|décolle|ouvre|sépare|écarte/) || has(/levier|spatule|médiator|clips/)) {
    const tool = has(/médiator/) ? enter(pick(282, 104), [-46, 0]) : enter(spudger(278, 100), [-42, 0]);
    return scene('Geste : dégager le bord avec l’outil, puis soulever.', under, [lift(plate, [50, 116], [0.42, 0.95]), tool]);
  }
  return scene('Geste : retirer la pièce sans forcer.', under, [lift(plate, [272, 116])]);
}
