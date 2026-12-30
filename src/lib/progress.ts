import type { Guide, ScrewGroup, Step } from '../data/types';

export type Phase = 'demontage' | 'nettoyage' | 'remontage' | 'fini';
/** Repère posé sur une photo : x et y vont de 0 à 1, g est la case de la vis. */
export type Mark = { x: number; y: number; g: string };
export type Photo = { file: string; ratio: number; marks: Mark[] };
export type Progress = {
  phase: Phase;
  index: number;
  /** Vis sorties, puis vis remises, une valeur par vis de chaque case. */
  out: Record<string, boolean[]>;
  back: Record<string, boolean[]>;
  cleaned: Record<string, boolean>;
  photos: Record<string, Photo>;
  notes: Record<string, string>;
  updatedAt: number;
};

export const start = (): Progress => ({
  phase: 'demontage', index: 0, out: {}, back: {}, cleaned: {}, photos: {}, notes: {}, updatedAt: Date.now(),
});

/** Au remontage, on parcourt les étapes dans l'ordre inverse. */
export const stepAt = (g: Guide, p: Progress): Step | undefined =>
  p.phase === 'demontage' ? g.steps[p.index] : p.phase === 'remontage' ? g.steps[g.steps.length - 1 - p.index] : undefined;

export const flags = (rec: Record<string, boolean[]>, s: ScrewGroup) => Array.from({ length: s.n }, (_, i) => rec[s.id]?.[i] ?? false);
export const count = (rec: Record<string, boolean[]>, s: ScrewGroup) => flags(rec, s).filter(Boolean).length;

/** Vis sorties et pas encore remises. */
export const missing = (p: Progress, s: ScrewGroup) => flags(p.out, s).filter((o, i) => o && !p.back[s.id]?.[i]).length;

export function toggle(p: Progress, s: ScrewGroup, i: number): Progress {
  const key = p.phase === 'remontage' ? 'back' : 'out';
  const list = flags(p[key], s);
  list[i] = !list[i];
  const next = { ...p, [key]: { ...p[key], [s.id]: list } };
  // Remettre une vis prouve qu'elle était sortie, même si elle n'avait pas été cochée.
  if (key === 'back' && list[i] && !p.out[s.id]?.[i]) {
    const out = flags(p.out, s);
    out[i] = true;
    next.out = { ...p.out, [s.id]: out };
  }
  return next;
}

export function setAll(p: Progress, s: ScrewGroup, value: boolean): Progress {
  let next = p;
  const key = p.phase === 'remontage' ? 'back' : 'out';
  flags(p[key], s).forEach((v, i) => { if (v !== value) next = toggle(next, s, i); });
  return next;
}

export function forward(g: Guide, p: Progress): Progress {
  const last = g.steps.length - 1;
  if (p.phase === 'demontage') return p.index < last ? { ...p, index: p.index + 1 } : { ...p, phase: 'nettoyage', index: 0 };
  if (p.phase === 'nettoyage') return { ...p, phase: 'remontage', index: 0 };
  if (p.phase === 'remontage') return p.index < last ? { ...p, index: p.index + 1 } : { ...p, phase: 'fini', index: 0 };
  return p;
}

export function backward(g: Guide, p: Progress): Progress {
  const last = g.steps.length - 1;
  if (p.phase === 'demontage') return p.index > 0 ? { ...p, index: p.index - 1 } : p;
  if (p.phase === 'nettoyage') return { ...p, phase: 'demontage', index: last };
  if (p.phase === 'remontage') return p.index > 0 ? { ...p, index: p.index - 1 } : { ...p, phase: 'nettoyage', index: 0 };
  return { ...p, phase: 'remontage', index: last };
}

/** Avancement de 0 à 1 sur l'ensemble du parcours. */
export function ratio(g: Guide, p: Progress): number {
  const n = g.steps.length;
  const done = p.phase === 'demontage' ? p.index : p.phase === 'nettoyage' ? n : p.phase === 'remontage' ? n + 1 + p.index : 2 * n + 1;
  return done / (2 * n + 1);
}
