import type { CleanTask } from './types';

/** Conseils de nettoyage tirés du guide iFixit 202681 (Xbox Series S), valables pour tout ventilateur ou coque. */
export const CLEAN_SOURCE = {
  label: 'iFixit, nettoyage intérieur (guide 202681)',
  url: 'https://www.ifixit.com/Guide/How+to+Open+and+Clean+an+Xbox+Series+S/202681',
};

export const cleanFan: CleanTask = {
  id: 'fan',
  title: 'Dépoussière le ventilateur',
  text: "Retire les amas de poussière à la pince ou aux doigts. Bloque les pales avec un doigt, puis chasse le reste avec une poire soufflante ou de l'air comprimé léger. Si les pales sont grasses, passe une lingette à l'alcool isopropylique.",
};

export const cleanShell: CleanTask = {
  id: 'shell',
  title: 'Nettoie la coque et les grilles',
  text: "Brosse les aérations avec une brosse antistatique ou une brosse à dents propre, souffle la poussière, puis essuie l'intérieur avec un chiffon microfibre. Pour une tache, humidifie à peine le chiffon à l'alcool isopropylique.",
};

export const cleanFins: CleanTask = {
  id: 'fins',
  title: 'Brosse les ailettes du radiateur',
  text: "Passe doucement la brosse entre les ailettes, dans les deux sens, puis souffle la poussière décollée. Ne touche pas à la pâte ou au mastic thermique resté en place.",
};

export const OFF_WARNING = 'Éteins complètement l’appareil et débranche tous les câbles avant de commencer.';
export const BATTERY_WARNING =
  'Batterie lithium : ne la plie pas, ne la perce pas. Si elle est gonflée, arrête-toi et confie l’appareil à un professionnel.';
export const PSU_WARNING =
  'Retire le bloc d’alimentation entier, sans jamais ouvrir son boîtier : ses condensateurs peuvent rester chargés.';
export const PSU_BARE_WARNING =
  'La carte d’alimentation est à nu dans cette console. Débranche-la, attends plusieurs minutes et ne touche pas cette carte : ses condensateurs peuvent rester chargés.';
export const JIS_WARNING = 'Les vis JIS s’abîment avec un mauvais tournevis. Utilise un embout JIS en bon état et appuie bien droit.';
export const OLD_PLASTIC = 'Le plastique ancien casse facilement. Ne force pas sur les clips ni sur les languettes.';
export const BATTERY_LOW = 'Décharge la batterie sous 25 % avant d’ouvrir : une batterie chargée est plus dangereuse si elle est percée.';

export const IPA = 'Alcool isopropylique 90 % ou plus';
export const CLOTH = 'Chiffon microfibre';
export const AIR = 'Poire soufflante';
export const BRUSH = 'Brosse antistatique';
export const SPUDGER = 'Spatule en plastique';
export const PICKS = 'Médiators';
export const TWEEZERS = 'Pince fine';
export const NO_TIME = 'Durée non donnée par la source';

export const cleanPad: CleanTask = {
  id: 'boutons',
  title: 'Nettoie la coque et les boutons',
  text: 'Souffle la poussière autour des sticks et des boutons. Essuie les pièces en plastique avec un chiffon microfibre à peine humide d’alcool isopropylique, puis laisse sécher.',
};
export const cleanInside: CleanTask = {
  id: 'interieur',
  title: 'Dépoussière ce qui est accessible',
  text: 'Souffle la poussière sans toucher aux cartes électroniques. Décolle les amas avec une brosse antistatique, puis souffle de nouveau.',
};
