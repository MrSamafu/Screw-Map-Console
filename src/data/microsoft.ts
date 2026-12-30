import { CLEAN_SOURCE, OFF_WARNING, PSU_WARNING, cleanFan, cleanShell } from './common.ts';
import type { Guide } from './types';

const T8 = 'Torx sécurité T8';
const T10 = 'Torx sécurité T10';

export const seriesX: Guide = {
  id: 'xbox-series-x',
  name: 'Xbox Series X',
  kind: 'console',
  maker: 'Microsoft',
  model: 'Xbox Series X noire avec lecteur de disques. Pas la version tout numérique ni la version 2 To, qui ont leur propre guide.',
  level: 'Moyen',
  time: '15 à 30 min',
  tools: [T8, 'Spatule en plastique', 'Pince fine à bout rond'],
  supplies: ['Poire soufflante', 'Brosse antistatique', 'Chiffon microfibre'],
  warnings: [OFF_WARNING, 'Les autocollants qui cachent les vis gardent une trace quand on les décolle. Pense à ta garantie.'],
  steps: [
    {
      id: 'stickers', title: 'Découvre les deux vis cachées',
      text: 'Retire l’autocollant près de la base. Décolle ensuite juste un coin du grand autocollant arrière, en le chauffant un peu au sèche-cheveux si besoin.', back: 'Recolle les autocollants.',
    },
    {
      id: 'vis', title: 'Dévisse le panneau arrière', tool: 'T8', text: 'Retire les deux vis du panneau.', back: 'Remets les deux vis du panneau.',
      screws: [{ id: 'A', n: 2, mm: 7.4, head: 'torx', driver: T8, where: 'Panneau arrière, sous les autocollants' }],
    },
    {
      id: 'panneau', title: 'Retire le panneau arrière',
      text: 'Fais levier avec la spatule à gauche puis à droite de la base. Tire le panneau pour libérer les longs bords, puis bascule-le pour dégager le bord du haut.',
      back: 'Engage le bord du haut dans la fente, puis appuie le long des bords jusqu’aux clics.',
    },
    {
      id: 'visventilo', title: 'Dévisse le ventilateur', tool: 'T8', text: 'Retire les trois vis. L’une a une tête large et plate.',
      warn: 'Marque la vis à tête plate sur ta photo.', back: 'Remets les trois vis, celle à tête plate à sa place d’origine.',
      screws: [
        { id: 'B', n: 1, mm: 10.5, head: 'torx', driver: T8, where: 'Ventilateur, tête large et plate' },
        { id: 'C', n: 2, mm: 8.8, head: 'torx', driver: T8, where: 'Ventilateur' },
      ],
    },
    {
      id: 'ventilo', title: 'Débranche et sors le ventilateur', text: 'Tire le connecteur vers le haut par ses bords, puis fais coulisser le ventilateur hors de son logement.',
      warn: 'Ne tire pas sur les fils.', back: 'Glisse le ventilateur dans son seul sens possible, Master Chief face à toi. Passe le câble sous son petit guide, puis rebranche-le.',
    },
  ],
  clean: [cleanFan, cleanShell],
  sources: [{ label: 'iFixit, ventilateur de la Series X (guide 141741)', url: 'https://www.ifixit.com/Guide/Xbox+Series+X+Fan+Replacement/141741' }, CLEAN_SOURCE],
};

export const seriesS: Guide = {
  id: 'xbox-series-s',
  name: 'Xbox Series S',
  kind: 'console',
  maker: 'Microsoft',
  model: 'Xbox Series S.',
  level: 'Moyen',
  time: '20 à 40 min',
  tools: [T8, T10, 'Spatule en plastique', 'Pince fine'],
  supplies: ['Poire soufflante', 'Brosse antistatique', 'Chiffon microfibre'],
  warnings: [OFF_WARNING, PSU_WARNING, 'Protège le mastic thermique du châssis, de l’alimentation et de la carte mère.'],
  steps: [
    {
      id: 'caches', title: 'Dévisse le panneau arrière', tool: 'T8', text: 'Décolle les deux caches blancs dans les coins du bas, puis retire les deux vis.', back: 'Remets les deux vis et leurs caches blancs.',
      screws: [{ id: 'A', n: 2, mm: 10, head: 'torx', driver: T8, where: 'Coins du bas du panneau arrière' }],
    },
    {
      id: 'dessous', title: 'Retire le panneau du dessous', text: 'Fais-le glisser vers l’arrière jusqu’à la butée, puis soulève-le bien droit.', back: 'Pose le panneau du dessous, puis fais-le glisser vers l’avant.',
    },
    {
      id: 'chassis', title: 'Dévisse le châssis', tool: 'T10', text: 'Retire les sept longues vis qui tiennent le châssis dans la coque.', back: 'Remets les sept longues vis.',
      screws: [{ id: 'B', n: 7, mm: 51, head: 'torx', driver: T10, where: 'Châssis' }],
    },
    {
      id: 'coque', title: 'Sépare la coque du châssis',
      text: 'Écarte les deux coins arrière du bas en faisant glisser le panneau arrière vers le bas. Écarte ensuite le coin en bas à gauche et fais pivoter le châssis dehors.',
      warn: 'Ne tire pas le châssis d’un seul coup, la coque peut casser.', back: 'Fais pivoter le châssis dans la coque, clips de l’avant en premier.',
    },
    {
      id: 'alimvis', title: 'Dévisse l’alimentation', tool: 'T10', text: 'Retire les sept vis de l’alimentation.', back: 'Remets les sept vis de l’alimentation.',
      screws: [{ id: 'C', n: 7, mm: 11.3, head: 'torx', driver: T10, where: 'Alimentation' }],
    },
    {
      id: 'alim', title: 'Retire le châssis supérieur et l’alimentation', text: 'Retourne la console et soulève le châssis supérieur. Soulève ensuite l’alimentation bien droit pour la débrancher de la carte mère.',
      warn: PSU_WARNING, back: 'Enfonce l’alimentation bien droit dans son connecteur, puis repose le châssis supérieur.',
    },
    {
      id: 'ventilovis', title: 'Dévisse le ventilateur', tool: 'T10', text: 'Retire les deux vis du ventilateur.', warn: 'Le ventilateur est maintenant libre. Tiens-le en retournant la console.', back: 'Remets les deux vis du ventilateur.',
      screws: [{ id: 'D', n: 2, mm: 11.3, head: 'torx', driver: T10, where: 'Ventilateur' }],
    },
    {
      id: 'ventilo', title: 'Débranche et sors le ventilateur', text: 'Retourne la console. Dégage le connecteur aux doigts, avec la spatule s’il résiste, puis soulève le ventilateur.',
      warn: 'Ne tire pas sur les fils.', back: 'Repose le ventilateur et rebranche son connecteur.',
    },
  ],
  clean: [cleanFan, cleanShell, { id: 'alim', title: 'Dépoussière l’extérieur de l’alimentation', text: 'Brosse les aérations du boîtier fermé, puis souffle la poussière, sans toucher au mastic thermique.' }],
  sources: [{ label: 'iFixit, ventilateur de la Series S (guide 141302)', url: 'https://www.ifixit.com/Guide/Xbox+Series+S+Fan+Replacement/141302' }, CLEAN_SOURCE],
};

export const xboxPad: Guide = {
  id: 'manette-xbox',
  name: 'Manette Xbox Series',
  kind: 'manette',
  maker: 'Microsoft',
  model: 'Manette sans fil modèle 1914, référence écrite dans le logement des piles.',
  level: 'Moyen',
  time: '20 à 35 min',
  tools: [T8, 'Outil d’ouverture en plastique', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Alcool isopropylique', 'Chiffon microfibre', 'Poire soufflante'],
  warnings: ['Éteins la manette et débranche son câble.', 'Les caches des poignées demandent de la force. Garde les doigts hors de la trajectoire de l’outil.'],
  steps: [
    { id: 'piles', title: 'Retire les piles', text: 'Fais glisser le couvercle et sors les piles.', back: 'Remets les piles en respectant + et −, puis le couvercle.' },
    {
      id: 'poignees', title: 'Déclipse les deux caches de poignée',
      text: 'Insère l’outil entre le cache gauche et le bord intérieur bas de la coque. Avance le long du bord en faisant levier, un doigt sur le cache pour qu’il ne saute pas. Répète à droite.',
      back: 'Appuie fermement le long des bords de chaque cache jusqu’aux clics.',
    },
    {
      id: 'vis', title: 'Retire les cinq vis', tool: 'T8', text: 'L’une est cachée sous l’autocollant du logement des piles : décolle-le juste assez. Il y a trois vis vers le haut et deux en bas.', back: 'Remets les cinq vis, puis recolle l’autocollant.',
      screws: [{ id: 'A', n: 5, mm: 9.3, head: 'torx', driver: T8, where: '3 vers le haut, 2 en bas' }],
    },
    { id: 'facade', title: 'Soulève la façade', text: 'Retire la façade bien droit.', back: 'Repose la façade bien droit.' },
    {
      id: 'milieu', title: 'Sors le bloc central', text: 'Glisse la spatule dans la fente rectangulaire près de la gâchette haute gauche et tourne. Répète à droite, puis soulève le bloc.',
      back: 'Passe les contacts des piles à travers la coque arrière, puis enfonce le bloc.',
    },
  ],
  clean: [{ id: 'boutons', title: 'Nettoie la façade et les boutons', text: 'Essuie la façade et le tour des boutons avec un chiffon microfibre à peine humide d’alcool isopropylique. Souffle la poussière autour des sticks, puis laisse sécher.' }, cleanShell],
  sources: [
    { label: 'iFixit, coque arrière de la manette 1914 (guide 160496)', url: 'https://www.ifixit.com/Guide/Xbox+Series+X%7CS+Controller+(Model+1914)+Back+Housing+Replacement/160496' },
    CLEAN_SOURCE,
  ],
};
