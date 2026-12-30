import { guide, ifixit, st } from './build.ts';
import {
  AIR, BRUSH, CLEAN_SOURCE, CLOTH, IPA, NO_TIME, OFF_WARNING, OLD_PLASTIC, PSU_BARE_WARNING, PSU_WARNING, SPUDGER, TWEEZERS,
  cleanFan, cleanInside, cleanPad, cleanShell,
} from './common.ts';

const T8 = 'Torx sécurité T8';
const T9 = 'Torx sécurité T9';
const T10 = 'Torx sécurité T10';
const OPENER = 'Outil d’ouverture en plastique';

export const oneX = guide({
  id: 'xbox-one-x', name: 'Xbox One X', kind: 'console', maker: 'Microsoft', model: 'Xbox One X, modèle 1787.', level: 'Moyen', time: '30 min à 1 h',
  tools: [T8, T10, SPUDGER, 'Pince fine à bout rond'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_WARNING, 'Tiens le lecteur de disques quand tu retournes la console : deux câbles le relient encore.'],
  steps: [
    st('dos', 'Dévisse l’arrière', 'Décolle l’autocollant qui cache la vis de droite, puis retire les deux vis.', 'Remets les deux vis arrière.', { tool: 'T10', lots: [[2, 12.6, 'torx', T10, 'Arrière, 1 sous l’autocollant à droite']] }),
    st('coque', 'Retire la coque du dessus', 'Tire l’avant de la coque à l’horizontale jusqu’à la butée. Vu de l’arrière, soulève la gauche, pousse la droite vers le haut et ouvre à 75° pour la dégager.', 'Engage la coque, rabats-la, puis repousse l’avant jusqu’aux clips.'),
    st('facade', 'Retire la carte avant', 'Rabats le verrou de la nappe et tire-la vers le bas. Retire les trois vis, puis tire la carte tout droit.', 'Remets la carte avant et ses trois vis. Glisse la nappe et referme son verrou.', { tool: 'T8', lots: [[3, 13.3, 'torx', T8, 'Carte avant']] }),
    st('longues', 'Dévisse le châssis du dessus', 'Retire les six longues vis, puis les deux petites du connecteur à pression.', 'Remets les deux petites vis du connecteur, puis les six longues.', { tool: 'T10 et T8', lots: [[6, 47.7, 'torx', T10, 'Châssis du dessus, vis longues'], [2, 7.5, 'torx', T8, 'Connecteur à pression']] }),
    st('connecteur', 'Débranche le connecteur à pression', 'Soulève-le à la spatule, du côté opposé à la nappe.', 'Appuie sur un côté du connecteur jusqu’au clic, puis sur l’autre.', { warn: 'N’appuie jamais au milieu : les broches se tordent.' }),
    st('dessous', 'Retire la coque et le châssis du dessous', 'Retourne la console et soulève la coque. Retire les deux vis, puis soulève le châssis en retenant le lecteur.', 'Repose le châssis, ses deux vis, puis la coque du dessous.', { tool: 'T10', lots: [[1, 7.7, 'torx', T10, 'Châssis du dessous, vis courte'], [1, 11.4, 'torx', T10, 'Châssis du dessous, vis longue']] }),
    st('vis', 'Dévisse l’alimentation et le ventilateur', 'Retourne la console en tenant le lecteur et retire les cinq vis.', 'Remets les cinq vis de l’alimentation et du ventilateur.', { tool: 'T10', lots: [[5, 11.4, 'torx', T10, 'Alimentation et ventilateur']] }),
    st('lecteur', 'Écarte le lecteur', 'Décroche la patte métallique du lecteur et pose-le sur le disque dur, sans plier ses fils.', 'Remets le lecteur en place et accroche sa patte métallique.'),
    st('alim', 'Écarte l’alimentation', 'Décolle le ruban de mousse gris à la spatule, sans toucher aux deux câbles gris. Soulève l’alimentation bien droit, sors les câbles gris du crochet et pose-la à côté.', 'Repasse les câbles gris dans le crochet, enfonce l’alimentation bien droit et recolle la mousse.', { warn: PSU_WARNING }),
    st('ventilo', 'Sors le ventilateur', 'Tire le connecteur du ventilateur vers le haut, puis soulève le bloc.', 'Repose le bloc du ventilateur et rebranche son connecteur.'),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Xbox One X', 136894, 'Xbox+One+X+Fan+Replacement'), CLEAN_SOURCE],
});

export const oneS = guide({
  id: 'xbox-one-s', name: 'Xbox One S', kind: 'console', maker: 'Microsoft', model: 'Xbox One S avec lecteur. Ce guide s’arrête avant la carte mère, pour ne pas toucher à la pâte thermique.', level: 'Avancé', time: '15 min selon la source, prévois plus',
  tools: [T10, OPENER, SPUDGER], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_WARNING, 'Les clips du dessous cassent facilement.'],
  steps: [
    st('dessous', 'Déclipse le dessous', 'Retourne la console. Commence à l’arrière près de l’autocollant, continue sur les côtés, puis à l’avant.', 'Reclipse le dessous en appuyant tout autour.'),
    st('vis', 'Retire les six vis vertes', 'Elles sont marquées F1 à F6.', 'Remets les six vis vertes, F1 à F6.', { tool: 'T10', lots: [[6, 50, 'torx', T10, 'Repères F1 à F6, vis vertes']] }),
    st('coque', 'Retire la coque blanche', 'Écarte les côtés à l’arrière pour dégager les prises, puis sépare la coque du bloc métallique.', 'Repose le bloc dans la coque et remets les prises en face des ouvertures.'),
    st('disque', 'Retire le disque dur', 'Retourne le bloc et retire les deux vis C3 et C5, ou C4 et C5 selon la version. Débranche les deux connecteurs.', 'Rebranche le disque dur et remets ses deux vis.', { tool: 'T10', lots: [[2, 10, 'torx', T10, 'Repères C3 et C5']] }),
    st('lecteur', 'Retire le lecteur', 'Retire la vis argentée C4, soulève un peu le lecteur et débranche ses connecteurs.', 'Rebranche le lecteur, repose-le et remets sa vis.', { tool: 'T10', lots: [[1, 10, 'torx', T10, 'Repère C4, vis argentée']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Xbox One S', 89185, 'Xbox+One+S+Heatsink-Fan+Replacement'), CLEAN_SOURCE],
});

export const one = guide({
  id: 'xbox-one', name: 'Xbox One', kind: 'console', maker: 'Microsoft', model: 'Première Xbox One, grand format, avec bloc d’alimentation externe.', level: 'Moyen', time: '40 min à 1 h',
  tools: [T8, T10, OPENER, SPUDGER, TWEEZERS], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, 'N’appuie pas sur la carte mère et ne tire pas sur le radiateur en sortant le ventilateur.'],
  steps: [
    st('grille', 'Retire la grille latérale', 'Coupe l’autocollant de sécurité. Déclipse la grille à côté du port USB latéral, en partant de l’arrière, puis fais glisser la petite pièce du coin avant.', 'Remets la petite pièce du coin avant, puis la grille.'),
    st('clips', 'Déclipse la coque du dessus', 'Laisse une spatule dans la fente à l’arrière et libère les clips un par un, le long de l’arrière puis des côtés.', 'Appuie tout autour de la coque jusqu’aux clics.', { warn: 'Ne retire pas encore la coque : la nappe de façade la relie.' }),
    st('nappe', 'Débranche la nappe de façade', 'Soulève la boucle bleue, pousse le verrou vers la nappe et tire-la tout droit. Retire la coque.', 'Glisse la nappe de façade et referme son verrou avant de poser la coque.'),
    st('facade', 'Retire la façade', 'Libère les clips à la spatule. Débranche le haut-parleur par son connecteur, puis l’antenne.', 'Rebranche l’antenne et le haut-parleur, puis reclipse la façade.', { warn: 'Le connecteur du haut-parleur est fragile.' }),
    st('wifi', 'Écarte la carte Wi-Fi', 'Retire les deux vis et pose la carte à côté, antenne branchée. Tu découvres la vis marquée C3.', 'Remets la carte Wi-Fi et ses deux vis.', { tool: 'T8', lots: [[2, 9.5, 'torx', T8, 'Carte Wi-Fi']] }),
    st('chassis', 'Ouvre le châssis', 'Retire les huit longues vis. Soulève un peu le châssis, débranche le câble Wi-Fi de la carte mère, puis retire-le.', 'Rebranche le câble Wi-Fi, repose le châssis et remets les huit longues vis.', { tool: 'T10', lots: [[8, 65, 'torx', T10, 'Dessus du châssis']] }),
    st('disque', 'Retire le disque dur et le lecteur', 'Débranche les câbles du disque dur et sors son support. Fais pareil avec le lecteur.', 'Repose le lecteur et le disque dur, puis rebranche leurs câbles.'),
    st('ventilo', 'Sors le ventilateur', 'Débranche son câble. Libère les clips en plastique qui le tiennent au radiateur, puis soulève-le à la spatule.', 'Clipse le ventilateur sur le radiateur et rebranche son câble.'),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Xbox One', 36730, 'Xbox+One+Fan+Replacement'), CLEAN_SOURCE],
});

export const x360s = guide({
  id: 'xbox-360-s', name: 'Xbox 360 S', kind: 'console', maker: 'Microsoft', model: 'Xbox 360 S, version fine. La première Xbox 360 a son propre guide.', level: 'Avancé', time: NO_TIME,
  tools: [T8, T10, 'Tournevis Phillips', SPUDGER], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, 'La coque tient par des dizaines de clips. Garde une spatule dans la fente pour qu’ils ne se referment pas.'],
  steps: [
    st('haut', 'Retire la grille et le cadre du haut', 'Soulève la grille par l’arrière, libère ses clips à gauche puis à droite. Libère ensuite les clips du cadre, d’abord à gauche, puis à droite.', 'Reclipse le cadre du haut, puis sa grille.'),
    st('disque', 'Retire le disque dur', 'Fais glisser le loquet du cache vers la gauche. Tire fermement la languette en tissu.', 'Enfonce le disque dur et remets son cache.'),
    st('bas', 'Retire la grille et le cadre du bas', 'Soulève la grille par le coin arrière droit. Libère les clips du cadre à gauche, à droite, puis celui près du disque dur.', 'Reclipse le cadre du bas, puis sa grille.'),
    st('gauche', 'Retire le côté gauche', 'Coupe l’autocollant de garantie. Libère les clips derrière la carte Wi-Fi, ceux du logement du disque dur, puis ceux de l’avant.', 'Reclipse le côté gauche tout autour.'),
    st('facade', 'Retire la façade', 'Libère les clips de droite et ouvre la façade par la gauche. Soulève la languette bleue, fais glisser le verrou et sors la nappe.', 'Rebranche la nappe, referme son verrou et reclipse la façade.', { warn: 'Une nappe fine relie la façade à la console.' }),
    st('cartes', 'Retire les cartes radio et Wi-Fi', 'Retire les deux vis de la carte radio et tire-la, son connecteur résiste. Retire ensuite la vis de la carte Wi-Fi.', 'Remets la carte Wi-Fi et sa vis, puis la carte radio et ses deux vis.', { tool: 'T8 et T10', lots: [[2, 5.6, 'torx', T8, 'Carte radio, à l’avant'], [1, null, 'torx', T10, 'Carte Wi-Fi']] }),
    st('droite', 'Retire le côté droit', 'Décolle le grand autocollant blanc. Retire les cinq longues vis, puis soulève le côté droit.', 'Repose le côté droit et ses cinq longues vis.', { tool: 'T10', lots: [[5, 55.5, 'torx', T10, 'Côté droit, 1 sous l’autocollant']] }),
    st('lecteur', 'Retire le lecteur', 'Débranche ses deux câbles et soulève-le.', 'Repose le lecteur et rebranche ses deux câbles.'),
    st('support', 'Retire le conduit et le support du disque dur', 'Retire la vis dorée du trou G et soulève le conduit. Retire la vis du connecteur, puis celle du support.', 'Remets le support et le connecteur avec leurs vis. Aligne l’ergot du conduit avant de remettre la vis dorée.', { tool: 'T10', lots: [[1, 11.3, 'torx', T10, 'Trou marqué G, vis dorée'], [1, 9.2, 'torx', T10, 'Connecteur du disque dur'], [1, 11.3, 'torx', T10, 'Support, près de la prise d’alimentation']] }),
    st('ventilo', 'Sors le ventilateur', 'Débranche le ventilateur, retire les deux vis et soulève-le.', 'Repose le ventilateur et ses deux vis, puis rebranche-le.', { tool: 'Phillips', lots: [[2, 11.7, 'croix', 'Phillips', '1 en bas à droite, 1 en haut à gauche']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Xbox 360 S', 3203, 'Xbox+360+S+Fan+Replacement'), CLEAN_SOURCE],
});

export const x360 = guide({
  id: 'xbox-360', name: 'Xbox 360', kind: 'console', maker: 'Microsoft', model: 'Première Xbox 360, avec les deux ventilateurs côte à côte. Pas la 360 S ni la 360 E.', level: 'Moyen', time: '40 min à 1 h',
  tools: [T10, 'Outil d’ouverture Xbox 360', SPUDGER], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, 'Le plastique près de la prise d’alimentation se fend facilement.'],
  steps: [
    st('disque', 'Retire le disque dur', 'Appuie sur le bouton, lève l’avant du disque dur et retire-le.', 'Remets le disque dur jusqu’au clic.'),
    st('bas', 'Retire la grille du bas', 'Console tête en bas, écarte l’avant de la grille. Pousse les clips avant, centraux, puis arrière à travers les trous du côté.', 'Reclipse la grille du bas.'),
    st('facade', 'Retire la façade', 'Glisse la spatule près du bouton d’alimentation, longe le bord, puis répète à gauche.', 'Reclipse la façade.'),
    st('haut', 'Retire la grille du haut', 'Libère les deux clips avant, puis ceux du centre et de l’arrière. Le dernier est sous le pied en caoutchouc arrière.', 'Reclipse la grille du haut et remets le pied.'),
    st('avant', 'Libère les loquets avant', 'Décolle l’autocollant de garantie. Libère les trois loquets autour du port USB et des cartes mémoire, puis celui au-dessus du bouton d’éjection.', 'Aligne les deux coques et referme les loquets avant.'),
    st('arriere', 'Sépare la coque du bas', 'Enfonce l’outil dans les sept loquets arrière en écartant les coques, puis soulève la coque du bas par l’arrière.', 'Repose la coque du bas et referme les sept loquets arrière.', { warn: 'Ne plie pas la zone de la prise d’alimentation.' }),
    st('vis', 'Retire la coque du haut', 'Déclipse le bouton d’éjection. Retire les six longues vis argentées, puis soulève la coque.', 'Repose la coque du haut, ses six vis argentées et le bouton d’éjection.', { tool: 'T10', lots: [[6, 64, 'torx', T10, 'Coque du haut, vis argentées']] }),
    st('lecteur', 'Retire le lecteur', 'Décolle le ruban argenté, soulève un peu le lecteur, débranche ses deux câbles, puis sors-le.', 'Rebranche les deux câbles du lecteur, repose-le et recolle le ruban.'),
    st('ventilo', 'Sors les ventilateurs', 'Libère le clip du conduit par l’ouverture du dessus et retire le conduit. Soulève la bande métallique, dégage les ventilateurs et débranche leur connecteur.', 'Rebranche les ventilateurs, remets-les sous la bande métallique et reclipse le conduit.'),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateurs de la Xbox 360', 3337, 'Xbox+360+Dual+Fans+Replacement'), CLEAN_SOURCE],
});

export const xbox = guide({
  id: 'xbox', name: 'Xbox (première)', kind: 'console', maker: 'Microsoft', model: 'Première Xbox, sortie en 2001. Ce guide s’arrête avant la carte mère.', level: 'Moyen', time: '30 min pour le démontage complet de la source',
  tools: ['Torx T20', T10, 'Tournevis plat'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_BARE_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console, retire les pieds et décolle les autocollants. Retire les six vis.', 'Remets les six vis et les pieds.', { tool: 'T20', lots: [[6, null, 'torx', 'Torx T20', 'Dessous, sous les pieds et les autocollants']] }),
    st('capot', 'Soulève le capot', 'Remets la console à l’endroit et soulève le capot. S’il bloque, secoue-le un peu.', 'Repose le capot bien droit.', { warn: PSU_BARE_WARNING }),
    st('disque', 'Écarte le disque dur', 'Débranche la nappe en tirant tout droit. Retire la vis dessous, entre le disque dur et le lecteur, puis soulève le disque. Son câble d’alimentation peut rester branché.', 'Repose le disque dur, remets sa vis et rebranche la nappe.', { tool: 'T10', lots: [[1, null, 'torx', T10, 'Entre le disque dur et le lecteur']] }),
    st('lecteur', 'Retire le lecteur', 'Débranche son câble, retire les deux vis et soulève-le bien droit.', 'Repose le lecteur, ses deux vis, puis rebranche son câble.', { tool: 'T10', lots: [[2, null, 'torx', T10, 'Une à chaque bout du lecteur']] }),
  ],
  clean: [cleanInside, cleanShell], sources: [ifixit('ventilateur de la première Xbox', 113640, 'Xbox+Fan+Replacement'), CLEAN_SOURCE],
});

export const pad1708 = guide({
  id: 'manette-xbox-one', name: 'Manette Xbox One', kind: 'manette', maker: 'Microsoft', model: 'Manette sans fil modèle 1708, référence écrite dans le logement des piles.', level: 'Moyen', time: '10 à 15 min',
  tools: [T9, OPENER], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette et débranche son câble.', 'Les moteurs de vibration tombent facilement et peuvent abîmer la carte.'],
  steps: [
    st('piles', 'Retire les piles', 'Fais glisser le couvercle vers le haut et sors les piles.', 'Remets les piles et le couvercle.'),
    st('poignees', 'Déclipse les caches de poignée', 'Insère l’outil dans la fente du haut et descends jusqu’en bas. Répète de l’autre côté.', 'Appuie sur chaque cache jusqu’aux clics.'),
    st('vis', 'Retire les cinq vis', 'L’une est cachée au centre de l’étiquette du logement des piles.', 'Remets les cinq vis.', { tool: 'T9', warn: 'La source indique T9. Si l’embout a du jeu ou n’entre pas, essaie un T8 sans forcer.', lots: [[5, 9, 'torx', T9, 'Dos, 1 sous l’étiquette des piles']] }),
    st('coques', 'Retire la façade et le dos', 'Façade vers le haut, soulève-la. Retourne la manette et soulève doucement le dos.', 'Remets le dos, puis la façade.', { warn: 'Retiens les deux moteurs, ou fixe-les avec du ruban adhésif.' }),
    st('sticks', 'Retire les capuchons des sticks', 'Tire chaque capuchon bien droit.', 'Enfonce chaque capuchon bien droit.'),
  ],
  clean: [cleanPad], sources: [ifixit('démontage de la manette 1708', 98309, 'Xbox+One+Wireless+Controller+Model+1708+Disassembly'), CLEAN_SOURCE],
});

export const pad360 = guide({
  id: 'manette-xbox-360', name: 'Manette Xbox 360', kind: 'manette', maker: 'Microsoft', model: 'Manette sans fil Xbox 360.', level: 'Moyen', time: NO_TIME,
  tools: [T8, SPUDGER, TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette avant de commencer.', OLD_PLASTIC],
  steps: [
    st('piles', 'Retire le bloc de piles', 'Appuie sur le bouton du bloc et retire-le.', 'Remets le bloc de piles.'),
    st('vis', 'Retire les sept vis', 'Décolle l’étiquette à code-barres dans le logement des piles, puis retire les sept vis.', 'Remets les sept vis et recolle l’étiquette.', { tool: 'T8', lots: [[7, 9.3, 'torx', T8, 'Dos, 1 sous l’étiquette des piles']] }),
    st('coque', 'Sépare le dos', 'Écarte les coques à la spatule sur le bord gauche, puis près de la prise casque. Soulève le dos par le côté des piles.', 'Remets les ressorts des piles dans leurs fentes, puis referme la coque.'),
  ],
  clean: [cleanPad], sources: [ifixit('coque arrière de la manette Xbox 360', 3291, 'Xbox+360+Wireless+Controller+Rear+Case+Replacement'), CLEAN_SOURCE],
});

export const xboxes = [oneX, oneS, one, x360s, x360, xbox, pad1708, pad360];
