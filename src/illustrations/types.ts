/** Repère des schémas : 320 de large, 200 de haut. */
export const W = 320;
export const H = 200;
export type Pt = [x: number, y: number];

/** Une pièce qui bouge pendant l'étape. Les images portent un nom d'images.gen.ts. */
export type Move = {
  img: string;
  /** L'autre face, à sa place finale, quand la pièce se retourne. */
  back?: string;
  shadow?: string;
  /** Déplacement total. */
  d?: Pt;
  /** Décalage de départ : la pièce ou l'outil vient se mettre en place. */
  from?: Pt;
  /** -1 retourne la pièce comme une page, autour de « origin ». */
  flip?: number;
  rot?: number;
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
  /** Position de l'appareil dans l'image. */
  view: string;
  img: string;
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
  /** Vis dorées, quand la source les distingue par leur couleur. */
  gold?: boolean;
  /** Fenêtre de sortie des vis, si l'ordre par défaut ne convient pas. */
  screwsAt?: [number, number];
  /** Geste seulement, déduit du texte : l'image ne montre pas l'appareil. */
  generic?: boolean;
  /** Page qui montre les photos de cette étape. */
  photos?: string;
};
