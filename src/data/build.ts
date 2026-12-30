import type { Guide, ScrewGroup, Step } from './types';

/** Un lot de vis : nombre, longueur (null si la source ne la donne pas), empreinte, embout, position. */
export type Lot = [n: number, mm: number | null, head: ScrewGroup['head'], driver: string, where: string];
export type Draft = Omit<Step, 'screws'> & { lots?: Lot[] };

export const st = (id: string, title: string, text: string, back: string, more: { tool?: string; warn?: string; lots?: Lot[] } = {}): Draft => ({ id, title, text, back, ...more });

/** Donne une lettre à chaque lot, dans l'ordre du démontage. */
export function guide(g: Omit<Guide, 'steps'> & { steps: Draft[] }): Guide {
  let next = 0;
  return {
    ...g,
    steps: g.steps.map(({ lots, ...step }) => ({
      ...step,
      ...(lots && {
        screws: lots.map(([n, mm, head, driver, where]) => ({
          id: String.fromCharCode(65 + next++), n, ...(mm !== null && { mm }), head, driver, where,
        })),
      }),
    })),
  };
}

export const ifixit = (label: string, id: number, slug: string) => ({ label: `iFixit, ${label} (guide ${id})`, url: `https://www.ifixit.com/Guide/${slug}/${id}` });
