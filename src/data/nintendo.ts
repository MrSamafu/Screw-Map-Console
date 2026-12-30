import { BATTERY_WARNING, CLEAN_SOURCE, OFF_WARNING, cleanFan, cleanShell } from './common.ts';
import type { Guide } from './types';

const JIS = 'JIS 00';

export const switchGuide: Guide = {
  id: 'switch',
  name: 'Nintendo Switch',
  kind: 'portable',
  maker: 'Nintendo',
  model: 'Modèles HAC-001 (2017) et HAC-001(-01) (2019), référence écrite au dos. Pas la Switch Lite, OLED ou Switch 2.',
  level: 'Moyen',
  time: '30 min à 1 h',
  tools: ['Tournevis tri-wing Y00', 'Tournevis JIS 00', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Mastic thermique (K5 Pro ou équivalent)', 'Alcool isopropylique 90 % ou plus', 'Chiffon microfibre', 'Poire soufflante'],
  warnings: [
    OFF_WARNING,
    BATTERY_WARNING,
    'Les petites vis JIS s’abîment vite : appuie fermement et utilise un embout en bon état.',
    'La plaque métallique est collée par un mastic thermique. Il faut le remplacer au remontage, une pâte thermique normale ne comble pas l’espace.',
  ],
  steps: [
    {
      id: 'joycon', title: 'Retire les deux Joy-Con',
      text: 'Maintiens le petit bouton rond au dos de chaque Joy-Con et fais-le glisser vers le haut jusqu’à ce qu’il se libère.',
      back: 'Fais glisser chaque Joy-Con vers le bas dans son rail jusqu’au clic.',
    },
    {
      id: 'dos', title: 'Dévisse le dos', tool: 'Y00',
      text: 'Pose la console écran vers le bas sur un chiffon. Retire les quatre vis qui tiennent le panneau arrière.',
      back: 'Revisse les quatre vis du panneau arrière.',
      screws: [{ id: 'A', n: 4, mm: 6.3, head: 'tri', driver: 'Tri-wing Y00', where: 'Panneau arrière' }],
    },
    {
      id: 'tranches', title: 'Dévisse le haut et le bas', tool: JIS,
      text: 'Retire une vis sur la tranche du haut et deux sur la tranche du bas.',
      warn: 'Ces trois vis s’abîment facilement. Appuie bien droit.',
      back: 'Remets une vis sur la tranche du haut et deux sur celle du bas.',
      screws: [{ id: 'B', n: 3, mm: 2.5, head: 'croix', driver: JIS, where: '1 en haut, 2 en bas' }],
    },
    {
      id: 'cotes', title: 'Dévisse les côtés', tool: JIS,
      text: 'Retire la vis centrale de chaque côté.',
      back: 'Remets une vis au centre de chaque côté.',
      screws: [{ id: 'C', n: 2, mm: 3.8, head: 'croix', driver: JIS, where: '1 au centre de chaque côté' }],
    },
    {
      id: 'bequille', title: 'Dévisse sous la béquille', tool: JIS,
      text: 'Ouvre la béquille, retire la carte microSD s’il y en a une, puis la vis cachée dans le logement. Referme la béquille.',
      back: 'Ouvre la béquille, remets la petite vis, puis la carte microSD.',
      screws: [{ id: 'D', n: 1, mm: 1.6, head: 'croix', driver: JIS, where: 'Logement de la béquille' }],
    },
    {
      id: 'panneau', title: 'Soulève le panneau arrière',
      text: 'Ouvre d’abord le volet des cartouches, puis soulève le panneau bien droit en partant du bas.',
      warn: 'Ne le fais pas basculer vers le haut : les languettes du haut cassent.',
      back: 'Volet des cartouches ouvert, engage les languettes du haut puis repose le panneau à plat.',
    },
    {
      id: 'microsd', title: 'Retire le lecteur microSD', tool: JIS,
      text: 'Retire la vis du lecteur, puis soulève son connecteur bien droit avec la spatule.',
      back: 'Décolle le bloc de mousse du lecteur, aligne le connecteur et appuie sans forcer. Recolle la mousse, puis remets la vis.',
      screws: [{ id: 'E', n: 1, mm: 3.1, head: 'croix', driver: JIS, where: 'Lecteur microSD' }],
    },
    {
      id: 'blindage', title: 'Dévisse la plaque métallique', tool: JIS,
      text: 'Retire les six vis de la plaque. Si une mousse est collée près de la sortie du ventilateur, décolle-la doucement.',
      back: 'Remets les six vis de la plaque, et la mousse près de la sortie du ventilateur.',
      screws: [{ id: 'F', n: 6, mm: 3, head: 'croix', driver: JIS, where: 'Plaque métallique' }],
    },
    {
      id: 'plaque', title: 'Décolle la plaque métallique',
      text: 'Fais levier le long du bord avec la spatule. Une résistance est normale, c’est le mastic thermique.',
      back: 'Nettoie l’ancien mastic rose, pose du mastic neuf au même endroit, puis remets la plaque.',
    },
    {
      id: 'batterie', title: 'Débranche la batterie',
      text: 'Soulève le connecteur plat bien droit avec la spatule. Le ventilateur est maintenant accessible.',
      warn: 'Débranche-la avant tout nettoyage à l’intérieur.',
      back: 'Quand l’alcool a entièrement séché, rebranche la batterie en appuyant bien droit.',
    },
  ],
  clean: [cleanFan, cleanShell],
  sources: [
    { label: 'iFixit, ventilateur de la Switch (guide 113058), étapes 1 à 15', url: 'https://www.ifixit.com/Guide/Nintendo+Switch+Fan+Replacement/113058' },
    CLEAN_SOURCE,
  ],
};

export const joyconLeft: Guide = {
  id: 'joycon-gauche',
  name: 'Joy-Con gauche',
  kind: 'manette',
  maker: 'Nintendo',
  model: 'Joy-Con gauche de la première Switch. Pas le Joy-Con droit ni ceux de la Switch 2.',
  level: 'Moyen',
  time: 'Durée non donnée par la source',
  tools: ['Tournevis tri-wing Y00', 'Tournevis Phillips 00', 'Médiators', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Alcool isopropylique', 'Chiffon microfibre', 'Poire soufflante'],
  warnings: ['Détache le Joy-Con de la console avant de commencer.', BATTERY_WARNING, 'Trois nappes très fines traversent la manette. Ne tire jamais dessus.'],
  steps: [
    {
      id: 'dos', title: 'Dévisse le dos', tool: 'Y00',
      text: 'Retire les quatre vis du panneau arrière.', back: 'Referme la coque, puis remets les quatre vis.',
      screws: [{ id: 'A', n: 4, mm: 6.2, head: 'tri', driver: 'Tri-wing Y00', where: 'Panneau arrière' }],
    },
    {
      id: 'ouvrir', title: 'Ouvre la coque comme un livre',
      text: 'Glisse un médiator dans la fente du bas, à l’opposé de L et ZL, puis remonte le long du côté. Rail tourné à l’opposé de toi, ouvre comme un livre.',
      warn: 'Deux câbles relient encore le rail à la carte. N’enfonce pas trop le médiator et ne sépare pas les deux moitiés.',
      back: 'Replie légèrement la nappe SL/SR sous le logement de la batterie pour ne pas la pincer, puis clipse la coque.',
    },
    {
      id: 'debranche', title: 'Débranche la batterie',
      text: 'Soulève le connecteur bien droit avec la spatule.', back: 'Appuie sur le connecteur de la batterie, bien droit.',
    },
    {
      id: 'batterie', title: 'Décolle la batterie',
      text: 'La batterie est collée. Décolle-la peu à peu avec un médiator.',
      warn: 'Ne la plie pas et ne la perce pas.', back: 'Repose la batterie dans son logement.',
    },
    {
      id: 'cadre', title: 'Dévisse le cadre central', tool: 'Phillips 00',
      text: 'Retire les trois vis dorées, sans enlever le cadre pour l’instant.', back: 'Remets les trois vis dorées du cadre.',
      screws: [{ id: 'B', n: 3, mm: 3.5, head: 'croix', driver: 'Phillips 00', where: 'Cadre central, vis dorées' }],
    },
    {
      id: 'zl', title: 'Libère le cadre et la nappe ZL',
      text: 'Retourne le cadre dans le sens opposé au panneau arrière. Relève le verrou du connecteur ZL, puis sors la nappe à la pince.',
      warn: 'La nappe ZL est fragile et relie encore le cadre à la carte.',
      back: 'Verrou relevé, glisse la nappe ZL, rabats le verrou, puis repose le cadre.',
    },
    {
      id: 'nappes', title: 'Débranche les nappes du bouton − et du stick',
      text: 'Relève chaque verrou et sors la nappe du bouton −, qui passe sur le stick, puis celle du stick.',
      back: 'Rebranche la nappe du stick, puis celle du bouton −, et rabats chaque verrou.',
    },
    {
      id: 'visstick', title: 'Dévisse le stick', tool: 'Phillips 00',
      text: 'Retire les deux vis du stick.', back: 'Remets les deux vis du stick.',
      screws: [{ id: 'C', n: 2, mm: 3.5, head: 'croix', driver: 'Phillips 00', where: 'Stick' }],
    },
    {
      id: 'stick', title: 'Sors le stick',
      text: 'Soulève le stick hors de son logement sans déplacer le joint noir très fin autour du trou.',
      back: 'Repose le stick dans son logement, joint noir bien en place.',
    },
  ],
  clean: [
    { id: 'stick', title: 'Nettoie autour du stick', text: 'Souffle la poussière du logement et du joint. Essuie la coque avec un chiffon microfibre à peine humide d’alcool isopropylique, puis laisse sécher.' },
    { id: 'calibrer', title: 'Prévois le calibrage', text: 'Une fois la manette remontée, calibre le stick dans les paramètres de la Switch.' },
  ],
  sources: [{ label: 'iFixit, stick du Joy-Con gauche (guide 113182)', url: 'https://www.ifixit.com/Guide/Left+Joy-Con+Joystick+Replacement/113182' }, CLEAN_SOURCE],
};
