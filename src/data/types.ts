/** Un lot de vis identiques retirées à la même étape : une case du plateau. */
export type ScrewGroup = {
  id: string;
  n: number;
  /** Longueur en mm. Absente quand la source ne la donne pas. */
  mm?: number;
  head: 'croix' | 'tri' | 'torx' | 'fente' | 'gamebit';
  driver: string;
  where: string;
};

export type Step = {
  id: string;
  title: string;
  text: string;
  /** Ce qu'il faut faire à cette étape au remontage. */
  back: string;
  tool?: string;
  warn?: string;
  screws?: ScrewGroup[];
};

export type CleanTask = { id: string; title: string; text: string };

export type Guide = {
  id: string;
  name: string;
  kind: 'console' | 'portable' | 'manette';
  maker: 'Sony' | 'Nintendo' | 'Microsoft' | 'Sega' | 'Valve' | 'Asus';
  /** Versions couvertes et moyen de vérifier la sienne. */
  model: string;
  level: 'Facile' | 'Moyen' | 'Avancé';
  time: string;
  tools: string[];
  supplies: string[];
  warnings: string[];
  steps: Step[];
  clean: CleanTask[];
  sources: { label: string; url: string }[];
};
