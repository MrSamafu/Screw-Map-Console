/** Vocabulaire de dessin des schémas. Repère : 320 de large, 200 de haut. */
export const W = 320;
export const H = 200;

export type Ink = 'white' | 'black' | 'dark' | 'metal' | 'pcb' | 'battery' | 'cable' | 'hole' | 'paper' | 'tool' | 'none';
export type Shape =
  | { k: 'r'; x: number; y: number; w: number; h: number; r: number; f: Ink }
  | { k: 'c'; x: number; y: number; r: number; f: Ink }
  | { k: 'p'; d: string; f: Ink }
  | { k: 'l'; d: string; w: number; f: Ink }
  | { k: 't'; x: number; y: number; s: string };

export type Pt = [x: number, y: number];

/** Une pièce qui bouge pendant l'étape. */
export type Move = {
  parts: Shape[];
  /** Déplacement total. */
  d?: Pt;
  scale?: number;
  /** Échelle horizontale finale : -1 retourne la pièce comme une page. */
  flip?: number;
  rot?: number;
  /** Point fixe de la rotation, du zoom ou du retournement. */
  origin?: Pt;
  /** La pièce s'efface une fois sortie. */
  fade?: boolean;
  /** Départ de la flèche. Elle suit « d ». */
  arrow?: Pt;
  /** La pièce se soulève vers la personne : la flèche part d'un rond. */
  up?: boolean;
  /** Fenêtre dans l'animation, de 0 à 1. */
  t?: [number, number];
};

export type Scene = {
  /** Position de l'appareil dans le dessin. */
  view: string;
  base: Shape[];
  moves?: Move[];
  /** Endroits où appuyer, pincer ou faire levier. */
  rings?: Pt[];
  /**
   * Vis dont la source donne la zone, dans son texte ou sur ses photos. Celles qui manquent par rapport au guide
   * s'affichent à part, avec la mention « place non précisée » : ne jamais deviner.
   */
  screws?: Record<string, Pt[]>;
  /** Les vis se desserrent d'un demi-tour chacune, en alternant. */
  alternate?: boolean;
  /** Fenêtre de sortie des vis, si l'ordre par défaut ne convient pas. */
  screwsAt?: [number, number];
  /** Schéma du geste seulement, déduit du texte : il ne montre pas l'appareil. */
  generic?: boolean;
  /** Page qui montre les photos de cette étape. */
  photos?: string;
};

export const r = (x: number, y: number, w: number, h: number, f: Ink, rad = 4): Shape => ({ k: 'r', x, y, w, h, r: rad, f });
export const c = (x: number, y: number, rad: number, f: Ink): Shape => ({ k: 'c', x, y, r: rad, f });
export const p = (d: string, f: Ink): Shape => ({ k: 'p', d, f });
export const l = (d: string, f: Ink = 'cable', w = 4): Shape => ({ k: 'l', d, w, f });
export const label = (x: number, y: number, s: string): Shape => ({ k: 't', x, y, s });

export const fan = (x: number, y: number, rad: number): Shape[] => [
  c(x, y, rad, 'dark'),
  ...[0, 60, 120, 180, 240, 300].map((a) => {
    const at = (deg: number, q: number) => `${(x + Math.cos((deg * Math.PI) / 180) * rad * q).toFixed(1)} ${(y + Math.sin((deg * Math.PI) / 180) * rad * q).toFixed(1)}`;
    return l(`M${at(a, 0.32)} Q${at(a + 12, 0.65)} ${at(a + 40, 0.86)}`, 'metal', 3);
  }),
  c(x, y, rad * 0.28, 'black'),
];
/** Connecteur avec un bout de câble qui descend. */
export const plug = (x: number, y: number): Shape[] => [l(`M${x} ${y} q4 14 -6 24`), r(x - 11, y - 7, 22, 14, 'white', 3)];
/** Spatule dont la pointe est en x, y. Elle vient de la droite, ou de la gauche si dir vaut -1. */
export const spudger = (x: number, y: number, dir: 1 | -1 = 1): Shape[] => [
  p(`M${x} ${y} L${x + 16 * dir} ${y - 5} L${x + 74 * dir} ${y - 5} L${x + 74 * dir} ${y + 5} L${x + 16 * dir} ${y + 5} Z`, 'tool'),
];
export const pick = (x: number, y: number): Shape[] => [p(`M${x} ${y} Q${x + 24} ${y + 6} ${x + 22} ${y + 26} Q${x + 2} ${y + 26} ${x} ${y} Z`, 'tool')];

/** Une pièce soulevée vers la personne : elle monte un peu, grandit et s'efface. */
export const lift = (parts: Shape[], arrow: Pt, t?: [number, number], d: Pt = [0, -30]): Move => ({ parts, d, scale: 1.08, fade: true, up: true, arrow, t });
export const slide = (parts: Shape[], d: Pt, arrow: Pt, t?: [number, number], fade = true): Move => ({ parts, d, arrow, t, fade });
/** L'outil entre en place, sans flèche. */
export const enter = (parts: Shape[], d: Pt, t: [number, number] = [0.05, 0.35]): Move => ({ parts, d, t });
