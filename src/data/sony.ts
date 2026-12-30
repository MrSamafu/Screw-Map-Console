import { BATTERY_WARNING, CLEAN_SOURCE, OFF_WARNING, PSU_WARNING, cleanFan, cleanFins, cleanShell } from './common.ts';
import type { Guide } from './types';

const T8 = 'Torx sécurité T8';
const PH0 = 'Phillips 0';

export const ps5: Guide = {
  id: 'ps5',
  name: 'PlayStation 5',
  kind: 'console',
  maker: 'Sony',
  model: 'Première PS5, grand format, avec ou sans lecteur. Pas la PS5 Slim ni la PS5 Pro, dont l’intérieur est différent.',
  level: 'Moyen',
  time: '10 à 30 min',
  tools: ['Torx sécurité T8 et T9', 'Tournevis plat 2,5 mm ou une pièce', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Aspirateur à embout fin', 'Poire soufflante', 'Chiffon microfibre'],
  warnings: [
    OFF_WARNING,
    'Prévois les embouts T8 et T9 : la source cite les deux pour les vis du ventilateur. N’insiste pas avec un embout qui a du jeu.',
    'Tire toujours sur le connecteur, jamais sur les fils.',
  ],
  steps: [
    {
      id: 'socle', title: 'Retire le socle', tool: 'Pièce ou plat',
      text: 'Console debout : retourne-la et retire la vis du socle. Console couchée : pose-la face avant vers le bas et soulève le socle, il n’y a pas de vis.',
      back: 'Remets le socle. En position debout, revisse la vis du socle.',
      screws: [{ id: 'A', n: 1, mm: 26.5, head: 'fente', driver: 'Plat ou pièce', where: 'Socle, position debout seulement' }],
    },
    {
      id: 'bouchon', title: 'Range la vis dans le socle',
      text: 'La vis du socle a un logement prévu dessous. Sors le petit bouchon de ce logement et enfonce-le dans le trou de la console. Tourne le socle dans le sens inverse des aiguilles pour refermer.',
      back: 'Pour remettre la console debout, enlève le bouchon du trou et range-le dans le socle.',
    },
    {
      id: 'gauche', title: 'Retire la façade gauche',
      text: 'Soulève le coin qui porte le logo PlayStation pour le déclipser, puis fais glisser la façade vers le bas de la console.',
      back: 'Repose la façade gauche et fais-la glisser vers le haut jusqu’au clic.',
    },
    {
      id: 'droite', title: 'Retire la façade droite',
      text: 'Tourne la console pour avoir les ports USB et Ethernet à gauche. Soulève le coin, puis fais glisser la façade vers le bas.',
      back: 'Repose la façade droite et fais-la glisser vers le haut jusqu’au clic.',
    },
    {
      id: 'grille', title: 'Déclipse la grille',
      text: 'Glisse le bout plat de la spatule sous la grille, dans l’espace au-dessus du ventilateur, et soulève.',
      back: 'Reclipse la grille en appuyant sur les bords.',
    },
    {
      id: 'carter', title: 'Dévisse le carter du ventilateur', tool: 'T9 (ou T8)',
      text: 'Retire les quatre vis. Il y a trois longueurs différentes, et la source ne précise pas leur position.',
      warn: 'Prends une photo et marque chaque vis avant de la ranger.',
      back: 'Remets chaque longueur à sa place d’après ta photo.',
      screws: [
        { id: 'B', n: 2, mm: 23.3, head: 'torx', driver: 'Torx sécurité T9', where: 'Carter, vis moyennes' },
        { id: 'C', n: 1, mm: 11.4, head: 'torx', driver: 'Torx sécurité T9', where: 'Carter, vis courte' },
        { id: 'D', n: 1, mm: 31, head: 'torx', driver: 'Torx sécurité T9', where: 'Carter, vis longue' },
      ],
    },
    {
      id: 'carter2', title: 'Soulève le carter', text: 'Retire le carter bien droit.', back: 'Repose le carter bien droit sur le ventilateur.',
    },
    {
      id: 'cache', title: 'Retire le cache des fils',
      text: 'Glisse la spatule sous le cache noir, au-dessus des fils, puis décolle-le aux doigts.',
      warn: 'Fais levier sur le cache, jamais sur les fils.', back: 'Remets le cache noir par-dessus les fils.',
    },
    {
      id: 'ventilo', title: 'Débranche et sors le ventilateur',
      text: 'Saisis les bords du connecteur et tire vers le haut, puis soulève le ventilateur.',
      back: 'Repose le ventilateur et rebranche son connecteur.',
    },
  ],
  clean: [
    { id: 'bacs', title: 'Aspire les deux bacs à poussière', text: 'Passe l’aspirateur avec un embout fin sur les deux orifices qui recueillent la poussière, visibles une fois les façades retirées.' },
    cleanFan, cleanShell,
  ],
  sources: [
    { label: 'iFixit, ventilateur de la PS5 (guide 141723)', url: 'https://www.ifixit.com/Guide/PlayStation+5+Fan+Replacement/141723' },
    { label: 'iFixit, dépoussiérer la PS5 (guide 141735)', url: 'https://www.ifixit.com/Guide/How+to+Clean+Dust+out+of+a+PlayStation+5/141735' },
    CLEAN_SOURCE,
  ],
};

export const ps4: Guide = {
  id: 'ps4',
  name: 'PlayStation 4',
  kind: 'console',
  maker: 'Sony',
  model: 'Première PS4, références CUH-10xxA et CUH-11xxA. Pas la PS4 Slim ni la PS4 Pro.',
  level: 'Avancé',
  time: '1 à 2 h',
  tools: [T8, 'Tournevis Phillips 0', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Pâte thermique neuve (obligatoire)', 'Alcool isopropylique 90 % ou plus', 'Brosse antistatique', 'Poire soufflante'],
  warnings: [
    OFF_WARNING, PSU_WARNING,
    'Ce démontage va jusqu’au processeur. Sans pâte thermique neuve au remontage, la console surchauffe.',
    'Ouvrir la console oblige à décoller les autocollants de garantie.',
  ],
  steps: [
    {
      id: 'disque', title: 'Retire le disque dur', tool: PH0,
      text: 'Pousse le couvercle brillant du dessus avec les pouces, sur le côté, puis soulève-le. Retire la vis du support et tire le disque dehors.',
      warn: 'Ne fais pas tomber le disque dur.', back: 'Glisse le disque dur, remets sa vis, puis le couvercle brillant.',
      screws: [{ id: 'A', n: 1, mm: 6.5, head: 'croix', driver: PH0, where: 'Support du disque dur' }],
    },
    {
      id: 'arriere', title: 'Dévisse l’arrière', tool: 'T8',
      text: 'Retourne la console, arrière face à toi. Décolle les deux autocollants du centre et les caches des coins, puis retire les quatre vis.',
      back: 'Remets les quatre vis arrière et leurs caches.',
      screws: [{ id: 'B', n: 4, mm: 7.2, head: 'torx', driver: T8, where: 'Arrière : 2 au centre, 2 dans les coins' }],
    },
    {
      id: 'dessous', title: 'Retire la coque du dessous',
      text: 'Soulève-la avec les pouces. Des clips la retiennent, il faut parfois forcer franchement.', back: 'Reclipse la coque du dessous en appuyant tout autour.',
    },
    {
      id: 'alim', title: 'Dévisse l’alimentation', tool: 'T8 et Phillips 0',
      text: 'Tire droit sur le câble de l’alimentation avec la pince pour le débrancher. Retire ensuite les cinq vis. Les deux longues tiennent aussi des supports.',
      back: 'Remets les cinq vis et les deux supports, puis rebranche le câble.',
      screws: [
        { id: 'C', n: 3, mm: 9.7, head: 'torx', driver: T8, where: 'Alimentation' },
        { id: 'D', n: 2, mm: 41, head: 'croix', driver: PH0, where: 'Alimentation, avec supports' },
      ],
    },
    {
      id: 'alim2', title: 'Sors l’alimentation',
      text: 'Soulève-la bien droit. Des broches à gauche la retiennent, il faut parfois s’y reprendre.',
      warn: PSU_WARNING, back: 'Aligne les broches de gauche avant d’appuyer.',
    },
    {
      id: 'wifi', title: 'Retire l’antenne Wi-Fi', tool: 'T8',
      text: 'Débranche le câble de la carte, sors-le de ses guides et de sous le câble du lecteur, puis retire la vis et l’antenne.',
      back: 'Remets l’antenne et sa vis, puis repasse le câble dans ses guides avant de le brancher.',
      screws: [{ id: 'E', n: 1, mm: 9.7, head: 'torx', driver: T8, where: 'Antenne Wi-Fi' }],
    },
    {
      id: 'nappes', title: 'Débranche les nappes et le câble du lecteur',
      text: 'Pour la nappe du lecteur puis celle de la carte mère, appuie sur le levier métallique et tire la languette noire. Débranche ensuite le câble du lecteur et sors-le de ses guides.',
      back: 'Rebranche le câble du lecteur, puis enfonce chaque nappe jusqu’au clic, sans toucher au levier.',
    },
    {
      id: 'lecteur', title: 'Retire le lecteur de disques', tool: 'T8 et Phillips 0',
      text: 'Retire les quatre vis, puis soulève le lecteur bien droit.', warn: 'Une des quatre vis est différente. Marque-la sur ta photo.',
      back: 'Repose le lecteur et remets ses quatre vis.',
      screws: [
        { id: 'F', n: 3, mm: 9.7, head: 'torx', driver: T8, where: 'Lecteur de disques' },
        { id: 'G', n: 1, mm: 6.2, head: 'croix', driver: PH0, where: 'Lecteur de disques, vis différente' },
      ],
    },
    {
      id: 'dessus', title: 'Retire la coque du dessus', tool: 'T8',
      text: 'Retire les deux vis, puis soulève la coque vers l’arrière. Les languettes de l’avant résistent.', back: 'Engage les languettes de l’avant, rabats la coque et remets les deux vis.',
      screws: [{ id: 'H', n: 2, mm: 9.7, head: 'torx', driver: T8, where: 'Coque du dessus' }],
    },
    {
      id: 'blindage', title: 'Dévisse le blindage supérieur', tool: 'T8',
      text: 'Retire les douze vis, sans enlever le blindage pour l’instant.', back: 'Remets les douze vis du blindage.',
      screws: [{ id: 'I', n: 12, mm: 9.7, head: 'torx', driver: T8, where: 'Blindage supérieur' }],
    },
    {
      id: 'pression', title: 'Desserre la plaque de pression', tool: PH0,
      text: 'Desserre les deux vis d’un demi-tour à la fois, en alternant. Retire ensuite la plaque, puis le blindage.',
      warn: 'Dévisser un côté entièrement avant l’autre peut abîmer le processeur.',
      back: 'Remets le blindage, puis la plaque. Serre d’un demi-tour à la fois, en alternant.',
      screws: [{ id: 'J', n: 2, mm: 15.6, head: 'croix', driver: PH0, where: 'Plaque de pression' }],
    },
    {
      id: 'carte', title: 'Débranche le ventilateur et sors la carte mère',
      text: 'Glisse la spatule sous le connecteur du ventilateur et tourne pour le soulever. Lève ensuite la carte par l’avant jusqu’à dégager les ports USB.',
      back: 'Nettoie l’ancienne pâte à l’alcool et applique de la pâte neuve sur le processeur. Insère d’abord le côté des ports, abaisse l’autre côté, puis rebranche le ventilateur.',
    },
    {
      id: 'radiateur', title: 'Retire le radiateur', tool: PH0,
      text: 'Retire les trois vis du blindage inférieur, puis soulève-le avec le radiateur.', back: 'Repose le blindage inférieur avec le radiateur et remets les trois vis.',
      screws: [{ id: 'K', n: 3, mm: 6.2, head: 'croix', driver: PH0, where: 'Blindage inférieur' }],
    },
    {
      id: 'ventilo', title: 'Sors le ventilateur', tool: PH0,
      text: 'Retire les deux vis et soulève le ventilateur bien droit.', back: 'Repose le ventilateur et remets ses deux vis.',
      screws: [{ id: 'L', n: 2, mm: 6.2, head: 'croix', driver: PH0, where: 'Ventilateur' }],
    },
  ],
  clean: [cleanFan, cleanFins, cleanShell],
  sources: [{ label: 'iFixit, ventilateur de la PS4 (guide 24722)', url: 'https://www.ifixit.com/Guide/PlayStation+4+Fan+Replacement/24722' }, CLEAN_SOURCE],
};

export const dualsense: Guide = {
  id: 'dualsense',
  name: 'DualSense (PS5)',
  kind: 'manette',
  maker: 'Sony',
  model: 'Manette dont le numéro FCC ID, au dos, finit par 1. S’il finit par A, l’intérieur est différent.',
  level: 'Moyen',
  time: '15 à 30 min',
  tools: ['Tournevis Phillips 00', 'Médiators', 'Spatule en plastique', 'Pince fine'],
  supplies: ['Alcool isopropylique', 'Chiffon microfibre', 'Poire soufflante'],
  warnings: ['Éteins la manette et débranche son câble.', BATTERY_WARNING, 'Les clips de la coque sont fragiles. Avance petit à petit.'],
  steps: [
    {
      id: 'garniture', title: 'Déclipse la garniture noire',
      text: 'Glisse un médiator sous le coin en bas à droite et suis le bord. Fais pareil à gauche, puis soulève la garniture par le bas et passe-la au-dessus des sticks.',
      back: 'Repasse la garniture sur les sticks et appuie tout autour jusqu’aux clics.',
    },
    {
      id: 'l1r1', title: 'Retire L1 et R1',
      text: 'Maintiens la gâchette L2 enfoncée, fais levier entre L1 et L2 avec la spatule et garde un doigt sur L1 pour qu’il ne saute pas. Répète avec R1.',
      back: 'Reclipse L1 et R1.',
    },
    {
      id: 'vis', title: 'Retire les quatre vis', tool: 'Phillips 00',
      text: 'Deux vis sont dans les coins du bas de la coque, deux sont cachées derrière L1 et R1.', back: 'Remets les deux vis du bas et les deux derrière L1 et R1.',
      screws: [
        { id: 'A', n: 2, mm: 6.4, head: 'croix', driver: 'Phillips 00', where: 'Coins du bas' },
        { id: 'B', n: 2, mm: 6.4, head: 'croix', driver: 'Phillips 00', where: 'Derrière L1 et R1' },
      ],
    },
    {
      id: 'coque', title: 'Ouvre la coque arrière',
      text: 'Libère les deux clips près de la prise casque, puis fais glisser la spatule le long des bords gauche et droit. Pose la manette sur ses sticks et soulève la coque arrière.',
      back: 'Repose la coque arrière et appuie sur les bords jusqu’aux clics.',
    },
    {
      id: 'batterie', title: 'Débranche et sors la batterie',
      text: 'Débranche le connecteur, puis soulève la batterie de son support.', warn: 'Saisis le connecteur, pas les fils.', back: 'Repose la batterie et rebranche son connecteur.',
    },
  ],
  clean: [
    { id: 'boutons', title: 'Nettoie L1, R1 et la garniture', text: 'Essuie les pièces retirées avec un chiffon microfibre à peine humide d’alcool isopropylique. Souffle la poussière autour des sticks et des gâchettes, puis laisse sécher.' },
    cleanShell,
  ],
  sources: [
    { label: 'iFixit, batterie de la DualSense (guide 142053)', url: 'https://www.ifixit.com/Guide/Sony+DualSense+Controller+Battery+Replacement/142053' },
    CLEAN_SOURCE,
  ],
};
