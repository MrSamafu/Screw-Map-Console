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
