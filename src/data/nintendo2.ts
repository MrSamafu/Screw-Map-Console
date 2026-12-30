import { guide, ifixit, st } from './build.ts';
import {
  AIR, BATTERY_LOW, BATTERY_WARNING, BRUSH, CLEAN_SOURCE, CLOTH, IPA, JIS_WARNING, NO_TIME, OFF_WARNING, OLD_PLASTIC, PICKS, SPUDGER, TWEEZERS,
  cleanFan, cleanInside, cleanPad, cleanShell,
} from './common.ts';

const Y00 = 'Tri-wing Y00';
const Y0 = 'Tri-wing Y0';
const Y1 = 'Tri-wing Y1';
const J00 = 'JIS 00';
const P00 = 'Phillips 00';
const P1 = 'Phillips 1';
const P2 = 'Phillips 2';
const GB = 'Gamebit 4,5 mm';
const PUTTY = 'Mastic thermique (K5 Pro ou équivalent)';
const PUTTY_WARNING = 'La plaque métallique est collée par un mastic thermique. Il faut le remplacer au remontage, une pâte thermique normale ne comble pas l’espace.';
const cleanContacts = { id: 'contacts', title: 'Nettoie les contacts', text: 'Passe un coton-tige à peine humide d’alcool isopropylique sur les contacts dorés et sous les membranes en caoutchouc. Laisse sécher complètement.' };

export const switchOled = guide({
  id: 'switch-oled', name: 'Nintendo Switch OLED', kind: 'portable', maker: 'Nintendo', model: 'Switch modèle OLED uniquement. Ce guide s’arrête quand la batterie est débranchée, avant le processeur.', level: 'Moyen', time: '1 à 2 h pour le démontage complet de la source',
  tools: [J00, 'Tournevis tri-wing Y00', PICKS, SPUDGER, TWEEZERS], supplies: [PUTTY, IPA, CLOTH, AIR], warnings: [OFF_WARNING, BATTERY_LOW, JIS_WARNING, PUTTY_WARNING],
  steps: [
    st('joycon', 'Retire les Joy-Con et les cartes', 'Retire la cartouche et la carte microSD. Maintiens le bouton rond au dos de chaque Joy-Con et fais-le glisser vers le haut.', 'Remets les Joy-Con, la cartouche et la carte microSD.'),
    st('tranches', 'Dévisse le haut et le bas', 'Retire une vis sur la tranche du haut et deux sur celle du bas.', 'Remets une vis en haut et deux en bas.', { tool: J00, lots: [[3, 2, 'croix', J00, '1 en haut, 2 en bas']] }),
    st('rails', 'Dévisse les rails', 'Retire la vis de chaque rail de Joy-Con.', 'Remets une vis dans chaque rail.', { tool: J00, lots: [[2, 3.8, 'croix', J00, '1 dans le rail droit, 1 dans le rail gauche']] }),
    st('dos', 'Dévisse sous la béquille', 'Ouvre la béquille et retire les deux vis.', 'Remets les deux vis sous la béquille.', { tool: 'Y00', lots: [[2, 4.3, 'tri', Y00, 'Dos, sous la béquille']] }),
    st('panneau', 'Retire le panneau arrière', 'Soulève le panneau. S’il colle, libère les clips au médiator.', 'Repose le panneau et appuie tout autour.'),
    st('ruban', 'Décolle le ruban de la plaque', 'Décolle un coin à la spatule, puis retire le ruban et garde-le.', 'Recolle le ruban sur la plaque.'),
    st('antenne1', 'Retire l’antenne principale', 'Débranche son câble et sors-le des fentes de la plaque. Retire les deux vis, puis décolle l’antenne au médiator.', 'Remets l’antenne et ses deux vis. Repasse le câble et enfonce-le jusqu’au clic.', { tool: J00, lots: [[2, 4.4, 'croix', J00, 'Antenne Wi-Fi principale']] }),
    st('antenne2', 'Retire l’antenne secondaire', 'Débranche son câble et sors-le de la fente du cadre. Retire la vis, puis décolle l’antenne.', 'Remets l’antenne et sa vis, puis repasse et rebranche son câble.', { tool: J00, lots: [[1, 4.4, 'croix', J00, 'Antenne Wi-Fi secondaire']] }),
    st('plaque', 'Retire la plaque métallique', 'Retire les six vis, puis soulève la plaque. Une légère résistance est normale.', 'Remplace l’ancien mastic par du neuf, repose la plaque et remets les six vis.', { tool: J00, lots: [[6, 4.4, 'croix', J00, 'Plaque métallique']] }),
    st('batterie', 'Débranche la batterie', 'Soulève son connecteur avec la pointe de la spatule.', 'Quand tout est sec, rebranche la batterie bien droit.', { warn: 'Débranche-la avant tout nettoyage à l’intérieur.' }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Switch OLED', 150096, 'Nintendo+Switch+OLED+Model+Fan+Replacement'), CLEAN_SOURCE],
});

export const switchLite = guide({
  id: 'switch-lite', name: 'Nintendo Switch Lite', kind: 'portable', maker: 'Nintendo', model: 'Switch Lite uniquement. Ce guide s’arrête quand la batterie est débranchée, avant le processeur.', level: 'Moyen', time: '30 min à 1 h',
  tools: ['Tournevis tri-wing Y00', J00, 'Outil d’ouverture en plastique', SPUDGER, 'Pince en nylon, pas en métal'], supplies: [PUTTY, IPA, CLOTH, AIR], warnings: [OFF_WARNING, BATTERY_WARNING, JIS_WARNING, PUTTY_WARNING],
  steps: [
    st('dos', 'Dévisse le dos', 'Retire les quatre vis du panneau arrière.', 'Remets les quatre vis du dos.', { tool: 'Y00', lots: [[4, 6.3, 'tri', Y00, 'Panneau arrière']] }),
    st('tranches', 'Dévisse le haut et le bas', 'Retire deux vis sur la tranche du haut et deux sur celle du bas.', 'Remets deux vis en haut et deux en bas.', { tool: J00, lots: [[4, 3.6, 'croix', J00, '2 en haut, 2 en bas']] }),
    st('clips', 'Déclipse le panneau', 'Insère l’outil dans une grille de haut-parleur, en bas, et tourne. Fais le tour par le coin et le côté, répète de l’autre côté, puis finis par le haut.', 'Appuie tout autour du panneau jusqu’aux clics.', { warn: 'N’enfonce pas l’outil : les haut-parleurs sont juste derrière.' }),
    st('panneau', 'Retire le panneau arrière', 'Soulève le bord du bas et ouvre comme un livre.', 'Engage le haut du panneau, puis rabats le bas.'),
    st('plaque', 'Retire la plaque métallique', 'Retire les quatre vis, dont une plus longue, puis soulève la plaque.', 'Remplace l’ancien mastic par du neuf, repose la plaque et remets les quatre vis.', { tool: J00, lots: [[3, 3.1, 'croix', J00, 'Plaque métallique, vis courtes'], [1, 4.5, 'croix', J00, 'Plaque métallique, vis longue, position non précisée']] }),
    st('nappe', 'Débranche la nappe de liaison', 'Relève doucement le verrou, puis fais glisser la nappe hors du connecteur.', 'Glisse la nappe et rabats le verrou, avant de rebrancher la batterie.', { warn: 'Le verrou casse facilement. N’utilise pas de pince en métal : risque de court-circuit.' }),
    st('batterie', 'Débranche la batterie', 'Soulève son connecteur bien droit à la spatule.', 'Quand tout est sec et la nappe de liaison en place, rebranche la batterie.'),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Switch Lite', 137369, 'Nintendo+Switch+Lite+Fan+Replacement'), CLEAN_SOURCE],
});

export const switch2 = guide({
  id: 'switch-2', name: 'Nintendo Switch 2', kind: 'portable', maker: 'Nintendo', model: 'Switch 2 uniquement. Ce guide s’arrête quand la batterie est débranchée, avant le processeur.', level: 'Moyen', time: '1 à 2 h pour le démontage complet de la source',
  tools: [J00, 'Tournevis tri-wing Y00', PICKS, SPUDGER, 'Pince fine coudée', 'Sèche-cheveux'], supplies: [PUTTY, IPA, CLOTH, AIR], warnings: [OFF_WARNING, BATTERY_LOW, JIS_WARNING, PUTTY_WARNING],
  steps: [
    st('tranches', 'Dévisse le haut et le bas', 'Retire les Joy-Con 2 et la cartouche. Retire les deux vis à côté du port USB-C du bas, puis celle du haut, près des aérations.', 'Remets la vis du haut et les deux du bas.', { tool: J00, lots: [[3, 3.1, 'croix', J00, '2 en bas près de l’USB-C, 1 en haut']] }),
    st('autocollants', 'Décolle les bandes des rails', 'Chauffe la bande de droite (+), soulève-la à la pince près du connecteur, puis décolle-la. Répète à gauche (−).', 'Chauffe un peu chaque bande et recolle-la autour du connecteur.', { warn: 'Réchauffe au lieu de forcer.' }),
    st('rails', 'Dévisse les rails', 'Retire les quatre vis dorées, deux par côté.', 'Remets deux vis dorées de chaque côté.', { tool: J00, lots: [[4, 3.6, 'croix', J00, '2 par côté, vis dorées']] }),
    st('bequille', 'Dévisse sous la béquille', 'Ouvre la béquille, retire la carte microSD Express, puis les deux vis.', 'Remets les deux vis sous la béquille.', { tool: 'Y00', lots: [[2, 4.4, 'tri', Y00, 'Sous la béquille']] }),
    st('dos', 'Déclipse le dos', 'Glisse un médiator sous le bord du bas, de chaque côté de l’USB-C, sous les trous de vis. Pousse avec les pouces jusqu’à ce que le dos lâche, puis soulève-le par le bas.', 'Vérifie le tiroir de cartouche et les boutons, engage le haut du dos, puis appuie tout autour.'),
    st('antennebas', 'Retire l’antenne du bas', 'Retire les trois vis argentées et l’antenne.', 'Remets l’antenne du bas et ses trois vis.', { tool: J00, lots: [[3, 4.4, 'croix', J00, 'Antenne du bas, vis argentées']] }),
    st('antennehaut', 'Retire l’antenne du haut', 'Retire la vis argentée et la vis verte, puis l’antenne.', 'Remets l’antenne du haut, sa vis argentée et sa vis verte.', { tool: J00, lots: [[1, 4.4, 'croix', J00, 'Antenne du haut, vis argentée'], [1, 4.6, 'croix', J00, 'Antenne du haut, vis verte']] }),
    st('cables', 'Débranche les antennes et le lecteur microSD', 'Soulève les connecteurs des câbles d’antenne à la pince coudée. Soulève ensuite le connecteur du lecteur microSD à la spatule.', 'Rebranche le lecteur microSD, puis les câbles : noir près du ventilateur, blanc au milieu, gris au plus loin.'),
    st('plaque', 'Décolle la plaque métallique', 'Retire les sept vis. Tourne la spatule sous le bord, près du repère carré, puis soulève le côté gauche.', 'Pose du mastic neuf sur le caloduc, repose la plaque et remets les sept vis.', { tool: J00, lots: [[2, 6.2, 'croix', J00, 'Plaque métallique, vis longues'], [5, 4.4, 'croix', J00, 'Plaque métallique, vis courtes']] }),
    st('gris', 'Dégage le câble gris et la plaque', 'Sors le câble gris de son clip en bas à droite et de sa rainure, puis retire la plaque.', 'Repasse le câble gris sous le crochet du haut, dans la rainure de droite, puis dans son clip.'),
    st('batterie', 'Débranche la batterie', 'Soulève son connecteur plat à la spatule.', 'Quand tout est sec, rebranche la batterie bien droit.'),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Switch 2', 194217, 'Nintendo+Switch+2+Fan+Replacement'), CLEAN_SOURCE],
});

export const wiiU = guide({
  id: 'wii-u', name: 'Wii U', kind: 'console', maker: 'Nintendo', model: 'Console Wii U. La manette GamePad a son propre guide.', level: 'Moyen', time: '15 à 30 min',
  tools: ['Tournevis tri-wing Y1', P00, SPUDGER, 'Aimant ou tournevis aimanté'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, 'La source ne donne pas les longueurs des vis. Photographie chaque étape.'],
  steps: [
    st('dos', 'Dévisse l’arrière', 'Décolle les autocollants qui cachent les vis, dessous et sur le côté. Retire les trois vis Phillips et les trois tri-wing.', 'Remets les six vis arrière.', { tool: 'Phillips 00 et Y1', lots: [[3, null, 'croix', P00, 'Arrière'], [3, null, 'tri', Y1, 'Arrière']] }),
    st('pile', 'Retire la pile', 'Retire la vis et sors le support de la pile.', 'Remets la pile et sa vis. La date et l’heure seront à régler.', { tool: P00, lots: [[1, null, 'croix', P00, 'Support de la pile']] }),
    st('cote', 'Retire le panneau latéral', 'Retire les deux vis près des aérations, sous leurs autocollants. Fais glisser le panneau vers la droite et soulève-le.', 'Repose le panneau, fais-le glisser vers la gauche et remets ses deux vis.', { tool: P00, lots: [[2, null, 'croix', P00, 'Côté, près des aérations']] }),
    st('viscapot', 'Dévisse le capot', 'Retire les trois vis découvertes sous le panneau latéral.', 'Remets les trois vis sous le panneau latéral.', { tool: 'Y1', lots: [[3, null, 'tri', Y1, 'Sous le panneau latéral']] }),
    st('capot', 'Retire le capot', 'Soulève un peu le capot, tire-le d’abord vers toi, puis enlève-le.', 'Engage le capot, repousse-le, puis abaisse-le.', { warn: 'Ne le soulève pas tout droit : la coque peut casser.' }),
    st('ventilo', 'Sors le ventilateur', 'Retire les deux vis avec un aimant et sors le ventilateur. Dégage les fils de leur attache, puis débranche-le en tirant près du connecteur.', 'Rebranche le ventilateur, repasse ses fils dans l’attache et remets ses deux vis.', { tool: P00, warn: 'Ne tire pas sur le ventilateur : les fils cassent.', lots: [[2, null, 'croix', P00, 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Wii U', 55904, 'Nintendo+Wii+U+Fan+Replacement'), CLEAN_SOURCE],
});

export const wii = guide({
  id: 'wii', name: 'Wii', kind: 'console', maker: 'Nintendo', model: 'Première Wii, avec les ports pour manettes GameCube. Pas la Wii mini.', level: 'Moyen', time: '30 min à 1 h',
  tools: ['Tournevis tri-wing Y1', P00, SPUDGER, TWEEZERS, 'Rallonge d’embout 4 mm'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING],
  steps: [
    st('facade1', 'Dévisse la façade, dessous', 'Retire les caches blancs à l’avant de la coque du bas, puis les deux vis.', 'Remets les deux vis sous l’avant et leurs caches.', { tool: 'Y1', lots: [[2, 8.3, 'tri', Y1, 'Avant de la coque du bas, sous les caches']] }),
    st('facade2', 'Dévisse la façade, sur les côtés', 'Retire la vis sous le volet des ports manettes, près de la façade. Décolle le pied près de la fente du disque et retire la vis dessous.', 'Remets la vis sous le volet, puis celle sous le pied, et recolle le pied.', { tool: P00, lots: [[2, 5.9, 'croix', P00, '1 sous le volet des manettes, 1 sous le pied près du disque']] }),
    st('facade3', 'Retire la façade', 'Tire la façade vers l’avant et débranche à la pince le câble des voyants.', 'Rebranche le câble des voyants et repose la façade.'),
    st('volets', 'Retire les volets et le cadre', 'Ouvre chaque volet à angle droit et tire-le vers le haut. Retire les deux vis du cadre des ports manettes et soulève-le.', 'Remets le cadre et ses deux vis, puis les volets.', { tool: P00, lots: [[2, 4.1, 'croix', P00, 'Haut du cadre des ports manettes']] }),
    st('coque1', 'Dévisse la coque, au-dessus des ports', 'Retire les deux vis au-dessus des ports manettes.', 'Remets les deux vis au-dessus des ports manettes.', { tool: P00, lots: [[2, 5, 'croix', P00, 'Au-dessus des ports manettes']] }),
    st('coque2', 'Dévisse la coque, sur le côté', 'Retire les trois caches du côté et les trois vis dessous.', 'Remets les trois vis du côté et leurs caches.', { tool: 'Phillips 00 et Y1', lots: [[2, 5, 'croix', P00, 'Côté, sous les caches'], [1, 8.2, 'tri', Y1, 'Côté, sous un cache']] }),
    st('coque3', 'Dévisse la coque, dessous', 'Décolle les deux pieds près des ports arrière et retire les deux vis au fond des trous.', 'Remets les deux vis au fond des trous et recolle les pieds.', { tool: 'Y1', lots: [[2, 8.2, 'tri', Y1, 'Dessous, sous les pieds arrière']] }),
    st('coque4', 'Retire la coque', 'Soulève la coque bien droit.', 'Repose la coque bien droit.'),
    st('ventilo', 'Sors le ventilateur', 'Débranche-le à la pince en saisissant le connecteur, pas la prise. Retire les deux vis et sors-le.', 'Repose le ventilateur, ses deux vis, et rebranche-le.', { tool: P00, lots: [[2, 10, 'croix', P00, 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur de la Wii', 3459, 'Nintendo+Wii+Fan+Replacement'), CLEAN_SOURCE],
});

export const gamecube = guide({
  id: 'gamecube', name: 'GameCube', kind: 'console', maker: 'Nintendo', model: 'Console GameCube, toutes couleurs.', level: 'Facile', time: NO_TIME,
  tools: [GB, P2, 'Cure-dent'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console et retire les quatre vis au fond des trous.', 'Remets les quatre vis du dessous.', { tool: 'Gamebit 4,5', lots: [[4, null, 'gamebit', GB, 'Dessous']] }),
    st('coque', 'Retire la coque', 'Console à l’envers, sépare doucement la coque de la moitié du dessus, puis pose l’intérieur face à toi.', 'Rassemble les deux moitiés de la coque.'),
    st('ventilo', 'Sors le ventilateur', 'Retire les deux vis du bloc et débranche le connecteur. Tu peux coucher le panneau des ports manettes pour avoir plus de place.', 'Rebranche le ventilateur et remets ses deux vis.', { tool: P2, warn: 'Tire sur le connecteur, pas sur les fils.', lots: [[2, null, 'croix', P2, 'Bloc du ventilateur']] }),
  ],
  clean: [{ ...cleanFan, text: 'Bloque les pales avec un cure-dent, puis souffle la poussière. Des pales qui tournent librement peuvent abîmer le moteur.' }, cleanShell],
  sources: [ifixit('nettoyage du ventilateur de la GameCube', 1405, 'Nintendo+GameCube+Fan+replacement+for+cleaning'), CLEAN_SOURCE],
});

export const n64 = guide({
  id: 'n64', name: 'Nintendo 64', kind: 'console', maker: 'Nintendo', model: 'Nintendo 64. La source ne donne ni les longueurs des vis ni les variantes.', level: 'Facile', time: '15 à 20 min',
  tools: [GB, P2, P1, SPUDGER], supplies: [AIR, BRUSH, CLOTH, IPA], warnings: [OFF_WARNING, OLD_PLASTIC, 'La source ne donne aucune longueur de vis. Photographie chaque étape avant de dévisser.'],
  steps: [
    st('extension', 'Retire le module d’extension', 'Ouvre le petit capot de l’avant et sors le module avec une spatule.', 'Enfonce le module d’extension et remets son capot.'),
    st('vis', 'Dévisse le dessous', 'Retire les six vis au fond des trous, puis les deux pieds avant.', 'Remets les deux pieds avant et les six vis du dessous.', { tool: 'Gamebit 4,5', lots: [[6, null, 'gamebit', GB, 'Dessous']] }),
    st('capot', 'Soulève le capot', 'Remets la console à l’endroit et soulève le capot.', 'Repose le capot.'),
    st('plaque', 'Retire la grande plaque métallique', 'Retire les quatorze vis, fais glisser la plaque vers l’arrière et soulève-la.', 'Repose la plaque, fais-la glisser vers l’avant et remets les quatorze vis.', { tool: P2, lots: [[14, null, 'croix', P2, 'Grande plaque métallique']] }),
    st('voyant', 'Retire les petites vis', 'Retire les deux petites vis, puis celle à droite du voyant.', 'Remets la vis à droite du voyant, puis les deux petites vis.', { tool: 'Phillips 1 et 2', lots: [[2, null, 'croix', P1, 'Position non précisée par la source'], [1, null, 'croix', P2, 'À droite du voyant']] }),
    st('supports', 'Retire les trois petits supports', 'Enlève les supports métalliques autour du port d’extension : à l’arrière, à l’avant, puis derrière.', 'Remets les trois supports autour du port d’extension.'),
    st('blindage', 'Retire le blindage', 'Retire les sept vis, puis soulève la plaque.', 'Repose le blindage et ses sept vis.', { tool: P2, lots: [[7, null, 'croix', P2, 'Blindage']] }),
    st('carte', 'Sors la carte mère', 'Retire les quatre vis et soulève la carte.', 'Repose la carte mère et ses quatre vis.', { tool: P1, lots: [[4, null, 'croix', P1, 'Carte mère']] }),
  ],
  clean: [cleanInside, cleanContacts, cleanShell], sources: [ifixit('carte mère de la Nintendo 64', 1608, 'Nintendo+64+Motherboard+Replacement'), CLEAN_SOURCE],
});

export const snes = guide({
  id: 'snes', name: 'Super Nintendo', kind: 'console', maker: 'Nintendo', model: 'Super Nintendo. Source faite sur un modèle américain récent : les versions européennes et les plus anciennes peuvent avoir plus de vis.', level: 'Moyen', time: '15 à 30 min',
  tools: [GB, P2], supplies: [AIR, BRUSH, CLOTH, IPA], warnings: [OFF_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console et retire les six vis au fond des trous.', 'Remets les six vis du dessous.', { tool: 'Gamebit 4,5', lots: [[6, null, 'gamebit', GB, 'Dessous']] }),
    st('capot', 'Ouvre la coque', 'Remets la console à l’endroit et sépare les deux moitiés.', 'Repose la moitié du haut.'),
    st('bouton', 'Retire l’interrupteur', 'Retire les deux vis, puis débranche le connecteur en haut à gauche en le remuant.', 'Rebranche l’interrupteur et remets ses deux vis.', { tool: P2, warn: 'Ne tire pas sur les fils.', lots: [[2, 11.7, 'croix', P2, 'Interrupteur']] }),
    st('ejection', 'Retire le levier d’éjection', 'Sors le bout droit du levier de son logement, puis fais glisser la tige métallique par la droite.', 'Tiens le ressort à gauche, glisse la tige, puis remets le levier. À deux, c’est plus facile.', { warn: 'Le ressort de gauche peut sauter. Garde un doigt dessus.' }),
    st('ports', 'Retire les ports manettes', 'Soulève les ports et débranche leur nappe.', 'Rebranche la nappe et repose les ports manettes.'),
    st('blindage', 'Retire le blindage avant', 'Retire les deux vis et soulève le blindage bien droit.', 'Repose le blindage avant et ses deux vis.', { tool: P2, lots: [[2, 11.6, 'croix', P2, 'Blindage avant']] }),
    st('carte', 'Sors la carte mère', 'Retire les deux vis argentées de chaque côté du port cartouche, puis celle de l’arrière. Soulève la carte bien droit.', 'Repose la carte, remets la vis arrière, puis les deux argentées.', { tool: P2, lots: [[2, 15.6, 'croix', P2, '1 de chaque côté du port cartouche'], [1, 11.8, 'croix', P2, 'À l’arrière']] }),
  ],
  clean: [cleanInside, cleanContacts, cleanShell], sources: [ifixit('carte mère de la Super Nintendo', 3873, 'Super+Nintendo+Motherboard+Replacement'), CLEAN_SOURCE],
});

export const nes = guide({
  id: 'nes', name: 'NES', kind: 'console', maker: 'Nintendo', model: 'NES à chargement frontal, référence NES-001.', level: 'Facile', time: '20 à 30 min',
  tools: ['Tournevis Phillips 2 long (vis à 40 mm de profondeur)', 'Tournevis plat 2,5 mm'], supplies: [AIR, BRUSH, CLOTH, IPA], warnings: [OFF_WARNING, OLD_PLASTIC],
  steps: [
    st('capot', 'Retire le capot', 'Retourne la console, retire les six vis au fond des trous, puis remets-la à l’endroit et soulève le capot.', 'Repose le capot et remets les six vis du dessous.', { tool: P2, lots: [[6, 13.25, 'croix', P2, 'Dessous, au fond des trous']] }),
    st('blindage', 'Retire le couvercle métallique', 'Retire les sept vis et soulève le couvercle.', 'Repose le couvercle métallique et ses sept vis.', { tool: P2, lots: [[7, 13.25, 'croix', P2, 'Couvercle métallique']] }),
    st('tiroir', 'Retire le tiroir à cartouche', 'Retire les deux vis argentées et les deux bronze, puis fais glisser le tiroir vers toi.', 'Glisse le tiroir, languette noire sous la carte et le blindage, puis remets ses quatre vis.', { tool: P2, warn: 'Si la languette noire passe au-dessus de la carte, le tiroir se bloque.', lots: [[2, 17.45, 'croix', P2, 'Tiroir, vis argentées'], [2, 13.25, 'croix', P2, 'Tiroir, vis bronze']] }),
    st('carte', 'Sors la carte mère', 'Retire les trois vis, soulève l’ensemble et retourne-le.', 'Repose la carte mère et ses trois vis.', { tool: P2, lots: [[3, 13.25, 'croix', P2, 'Carte mère']] }),
    st('fils', 'Débranche les manettes et l’alimentation', 'Marque chaque connecteur avec du ruban : manette 1 à gauche, manette 2 à droite, puis l’alimentation. Débranche-les et retire le blindage.', 'Repose le blindage et rebranche l’alimentation, puis les manettes 2 et 1.'),
  ],
  clean: [cleanInside, cleanContacts, cleanShell], sources: [ifixit('connecteur 72 broches de la NES', 3822, 'Nintendo+Entertainment+System+72-PIN+Connector+Replacement'), CLEAN_SOURCE],
});

export const new3dsXl = guide({
  id: 'new-3ds-xl', name: 'New Nintendo 3DS XL', kind: 'portable', maker: 'Nintendo', model: 'New 3DS XL, sortie en 2015. Ce guide s’arrête à l’ouverture de la coque du bas.', level: 'Moyen', time: NO_TIME,
  tools: ['JIS 1, JIS 00 et JIS 000', 'Outil d’ouverture en plastique', SPUDGER, TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console et retire le jeu, le stylet, la carte SD et le chargeur.', BATTERY_WARNING, JIS_WARNING],
  steps: [
    st('couvercle', 'Retire le couvercle arrière', 'Desserre les deux vis noires en soulevant le bord du couvercle. Elles restent attachées au couvercle. Fais-le glisser vers toi et enlève-le.', 'Repose le couvercle et resserre ses deux vis imperdables.', { tool: 'JIS 1' }),
    st('batterie', 'Retire la batterie', 'Fais levier sous la petite encoche au-dessus de la batterie.', 'Remets la batterie. L’heure sera peut-être à régler.'),
    st('visbas', 'Dévisse la coque', 'Appuie sur la carte microSD pour la sortir, puis retire les six vis.', 'Remets les six vis et la carte microSD.', { tool: J00, lots: [[6, 6, 'croix', J00, 'Coque sous le couvercle']] }),
    st('vishaut', 'Retire les vis sous les patins', 'Sors les patins en caoutchouc du haut à la pince et retire les deux vis.', 'Remets les deux vis du haut et leurs patins.', { tool: 'JIS 000', lots: [[2, 6, 'croix', 'JIS 000', 'En haut, sous les patins']] }),
    st('coque', 'Ouvre la coque', 'Dégage la coque des charnières et ouvre-la à moitié. Débranche les connecteurs des boutons d’épaule à la spatule, puis retire-la.', 'Rebranche les boutons d’épaule, puis repose la coque.', { warn: 'Une nappe relie encore la coque à la carte. N’ouvre pas en grand avant de l’avoir débranchée.' }),
  ],
  clean: [cleanPad, cleanInside], sources: [ifixit('batterie de la New 3DS XL', 41066, 'New+Nintendo+3DS+XL+2015+Battery+Replacement'), CLEAN_SOURCE],
});

export const n3ds = guide({
  id: '3ds', name: 'Nintendo 3DS', kind: 'portable', maker: 'Nintendo', model: 'Première 3DS, petit format. Les versions XL et New sont différentes.', level: 'Moyen', time: '10 à 25 min',
  tools: [J00, 'Outil d’ouverture en plastique'], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console, retire le jeu et la carte SD.', BATTERY_WARNING, JIS_WARNING],
  steps: [
    st('couvercle', 'Retire le couvercle arrière', 'Desserre les quatre vis en haut du couvercle. Elles restent attachées. Tiens le bord du haut, retourne la console et tire le couvercle vers le haut.', 'Repose le couvercle et resserre ses quatre vis imperdables.', { tool: J00 }),
    st('batterie', 'Retire la batterie', 'Fais levier dans l’encoche au-dessus de la batterie et soulève-la.', 'Remets la batterie.'),
    st('vis', 'Dévisse la coque du bas', 'Retire les neuf vis noires, puis la petite argentée au-dessus du port cartouche.', 'Remets la petite vis argentée, puis les neuf noires.', { tool: J00, lots: [[9, 6.3, 'croix', J00, 'Coque du bas, vis noires'], [1, 2.4, 'croix', J00, 'Au-dessus du port cartouche, vis argentée']] }),
    st('coque', 'Retire la coque du bas', 'Soulève le bord du bas, débranche les deux nappes des boutons d’épaule, puis retire la coque.', 'Rebranche les deux nappes et repose la coque.', { warn: 'Deux nappes relient encore la coque à la carte mère.' }),
  ],
  clean: [cleanPad, cleanInside], sources: [ifixit('coque de la 3DS', 5559, 'Nintendo+3DS+Lower+Case+Replacement'), CLEAN_SOURCE],
});

export const dsLite = guide({
  id: 'ds-lite', name: 'Nintendo DS Lite', kind: 'portable', maker: 'Nintendo', model: 'DS Lite uniquement.', level: 'Moyen', time: '15 min',
  tools: [P00, 'Tournevis tri-wing Y1', SPUDGER], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console et retire les jeux.', BATTERY_WARNING, OLD_PLASTIC],
  steps: [
    st('batterie', 'Retire la batterie', 'Desserre la vis du couvercle, qui y reste attachée. Soulève le couvercle, puis la batterie en faisant levier sur le côté.', 'Remets la batterie et le couvercle, puis resserre sa vis.', { tool: P00 }),
    st('pieds', 'Décolle les deux patins', 'Soulève les deux patins en caoutchouc avec la pointe de la spatule.', 'Recolle les deux patins.'),
    st('vis', 'Dévisse la coque du bas', 'Retire les sept vis. Il y en a quatre sortes, de couleurs et de longueurs différentes.', 'Remets les sept vis, chaque sorte à sa place d’après ta photo.', { tool: 'Phillips 00 et Y1', warn: 'La source ne précise pas leur position. Marque chaque vis sur ta photo.', lots: [[2, 4.3, 'croix', P00, 'Coque du bas, vis dorées'], [1, 3.9, 'tri', Y1, 'Coque du bas, vis noire'], [1, 3.3, 'croix', P00, 'Coque du bas, vis argentée'], [3, 5.5, 'tri', Y1, 'Coque du bas, vis argentées']] }),
    st('coque', 'Retire la coque du bas', 'Enlève le cache du port Game Boy. Glisse la spatule près du coin en haut à droite, longe le côté droit puis l’arrière, et soulève.', 'Aligne les curseurs de marche et de volume avec leurs contacts, puis referme.', { warn: 'Certaines consoles sont collées. Tirer trop fort casse l’interrupteur.' }),
  ],
  clean: [cleanPad, cleanInside], sources: [ifixit('coque de la DS Lite', 4636, 'Nintendo+DS+Lite+Lower+Case+Replacement'), CLEAN_SOURCE],
});

export const gbaSp = guide({
  id: 'gba-sp', name: 'Game Boy Advance SP', kind: 'portable', maker: 'Nintendo', model: 'Game Boy Advance SP, la version à clapet.', level: 'Facile', time: NO_TIME,
  tools: [J00, 'Tournevis tri-wing Y0'], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console, retire le jeu et le chargeur.', BATTERY_WARNING, JIS_WARNING],
  steps: [
    st('couvercle', 'Retire le couvercle de la batterie', 'Desserre la vis, qui reste attachée au couvercle, puis soulève le bord.', 'Engage les languettes du bas, rabats le couvercle et resserre sa vis.', { tool: J00 }),
    st('batterie', 'Retire la batterie', 'Soulève-la par la languette du bord gauche.', 'Insère la batterie contacts en premier, légèrement inclinée, puis appuie.'),
    st('vis', 'Dévisse la coque du bas', 'Retire les six vis : quatre longues au fond des trous et deux courtes.', 'Remets les quatre vis longues au fond des trous et les deux courtes.', { tool: 'Y0', lots: [[4, 6.3, 'tri', Y0, 'Au fond des trous'], [2, 4.6, 'tri', Y0, 'Vis courtes, position non précisée']] }),
    st('coque', 'Retire la coque du bas', 'Soulève la coque bien droit.', 'Repose la coque bien droit.'),
  ],
  clean: [cleanPad, cleanContacts], sources: [ifixit('coque de la Game Boy Advance SP', 12735, 'Nintendo+Game+Boy+Advance+SP+Bottom+Shell+Replacement'), CLEAN_SOURCE],
});

const piles = st('piles', 'Retire le jeu et les piles', 'Éteins la console, retire la cartouche, ouvre le couvercle et sors les piles.', 'Remets les piles dans le bon sens, puis le couvercle.');

export const gba = guide({
  id: 'gba', name: 'Game Boy Advance', kind: 'portable', maker: 'Nintendo', model: 'Première Game Boy Advance, sans clapet.', level: 'Facile', time: NO_TIME,
  tools: ['Tournevis tri-wing Y0', 'JIS 1'], supplies: [AIR, CLOTH, IPA], warnings: [JIS_WARNING, OLD_PLASTIC],
  steps: [
    piles,
    st('vis', 'Dévisse le dos', 'Retire les six vis tri-wing et la vis cruciforme.', 'Remets la vis cruciforme et les six tri-wing.', { tool: 'Y0 et JIS 1', lots: [[6, 9.4, 'tri', Y0, 'Dos'], [1, 8.5, 'croix', 'JIS 1', 'Dos, seule vis cruciforme']] }),
    st('coque', 'Retire la coque arrière', 'Soulève la coque bien droit.', 'Repose la coque en vérifiant les boutons L et R, puis appuie tout autour.'),
  ],
  clean: [cleanPad, cleanContacts], sources: [ifixit('coque de la Game Boy Advance', 2008, 'Game+Boy+Advance+Back+Shell+Replacement'), CLEAN_SOURCE],
});

export const gbc = guide({
  id: 'gbc', name: 'Game Boy Color', kind: 'portable', maker: 'Nintendo', model: 'Game Boy Color uniquement.', level: 'Moyen', time: NO_TIME,
  tools: ['Tournevis tri-wing Y1 (ou Y0)', P1, SPUDGER], supplies: [AIR, CLOTH, IPA], warnings: [OLD_PLASTIC],
  steps: [
    piles,
    st('vis', 'Dévisse le dos', 'Retire les six vis. Les deux du bas sont dans le logement des piles.', 'Remets les six vis du dos.', { tool: 'Y1', lots: [[6, null, 'tri', Y1, 'Dos, dont 2 dans le logement des piles']] }),
    st('coque', 'Retire la coque arrière', 'Soulève doucement la coque.', 'Repose la coque arrière.'),
    st('nappe', 'Débranche la nappe de l’écran', 'Pousse vers le haut les languettes de chaque côté de la nappe, puis sors-la.', 'Glisse la nappe de l’écran et repousse les languettes.'),
    st('carte', 'Sors la carte', 'Retire les trois vis et soulève la carte.', 'Repose la carte et ses trois vis.', { tool: P1, lots: [[3, null, 'croix', P1, 'Carte mère']] }),
    st('boutons', 'Retire les boutons', 'Soulève les membranes en caoutchouc, puis les boutons.', 'Remets les boutons, puis leurs membranes.'),
  ],
  clean: [cleanPad, cleanContacts], sources: [ifixit('boutons de la Game Boy Color', 12653, 'Game+Boy+Color+Buttons+Replacement'), CLEAN_SOURCE],
});

export const gbPocket = guide({
  id: 'game-boy-pocket', name: 'Game Boy Pocket', kind: 'portable', maker: 'Nintendo', model: 'Game Boy Pocket uniquement.', level: 'Facile', time: '6 à 9 min',
  tools: ['Tournevis tri-wing Y1'], supplies: [AIR, CLOTH, IPA], warnings: [OLD_PLASTIC],
  steps: [
    piles,
    st('vis', 'Dévisse le dos', 'Retire les quatre vis extérieures, puis les deux du logement des piles.', 'Remets les deux vis du logement des piles, puis les quatre extérieures.', { tool: 'Y1', lots: [[4, null, 'tri', Y1, 'Dos, à l’extérieur'], [2, null, 'tri', Y1, 'Logement des piles']] }),
    st('coque', 'Sépare les deux moitiés', 'Écarte doucement la coque arrière, sans tirer d’un coup.', 'Rassemble les deux moitiés.'),
  ],
  clean: [cleanPad], sources: [ifixit('coque de la Game Boy Pocket', 149141, 'Game+Boy+Pocket+Back+Cover+Replacement'), CLEAN_SOURCE],
});

export const gameBoy = guide({
  id: 'game-boy', name: 'Game Boy', kind: 'portable', maker: 'Nintendo', model: 'Première Game Boy, grise et épaisse. Ce guide s’arrête avant l’écran, qui demande de la soudure.', level: 'Moyen', time: NO_TIME,
  tools: ['Petit tournevis tri-wing', 'Petit tournevis cruciforme', 'Outil d’ouverture en plastique'], supplies: [AIR, CLOTH, IPA], warnings: [OLD_PLASTIC, 'La source ne donne ni les longueurs ni la taille des embouts.'],
  steps: [
    piles,
    st('vis', 'Dévisse le dos', 'Retire les six vis du dos.', 'Remets les six vis du dos.', { tool: 'Tri-wing', lots: [[6, null, 'tri', 'Tri-wing', 'Dos']] }),
    st('coques', 'Sépare les deux moitiés', 'Entrouvre la coque et fais glisser la façade vers le bas pour voir le connecteur. Tire le connecteur tout droit, puis sépare les moitiés.', 'Rebranche la nappe bien droit, puis referme la coque.', { warn: 'Une large nappe relie les deux moitiés. Tire sur le connecteur, pas sur la nappe.' }),
    st('carte', 'Sors la carte de la façade', 'Retire les dix vis, puis fais levier tout autour jusqu’à ce que la carte vienne sans forcer.', 'Repose la carte dans la façade et remets les dix vis.', { tool: 'Cruciforme', lots: [[10, null, 'croix', 'Cruciforme, taille non précisée', 'Carte de la façade']] }),
  ],
  clean: [cleanPad, cleanContacts], sources: [ifixit('écran de la Game Boy', 3371, 'Game+Boy+Screen+Replacement'), CLEAN_SOURCE],
});

export const joycon2Left = guide({
  id: 'joycon-2-gauche', name: 'Joy-Con 2 gauche', kind: 'manette', maker: 'Nintendo', model: 'Joy-Con 2 gauche de la Switch 2. Pas le droit.', level: 'Avancé', time: NO_TIME,
  tools: ['Tournevis tri-wing Y00', J00, 'Deux médiators', TWEEZERS], supplies: [IPA, 'Cotons-tiges', AIR], warnings: ['Détache le Joy-Con de la console.', BATTERY_WARNING, JIS_WARNING],
  steps: [
    st('visdroite', 'Dévisse le bord droit', 'Retire les deux vis noires.', 'Remets les deux vis noires du bord droit.', { tool: 'Y00', lots: [[2, 3.1, 'tri', Y00, 'Bord droit, vis noires']] }),
    st('bande', 'Retire la bande en plastique', 'Glisse un médiator sous le bouton du haut, à gauche. Descends le long de la bande pour libérer les clips et la colle, puis soulève-la lentement par le bas.', 'Engage les clips du bas de la bande, puis les autres, jusqu’à ce qu’elle soit à fleur.'),
    st('visgauche', 'Dévisse le bord gauche', 'Retire la vis noire et la vis argentée.', 'Remets la vis noire et la vis argentée.', { tool: 'Y00 et JIS 00', warn: 'Les deux vis n’ont pas la même empreinte.', lots: [[1, 3.1, 'tri', Y00, 'Bord gauche, vis noire'], [1, 3, 'croix', J00, 'Bord gauche, vis argentée']] }),
    st('coque', 'Ouvre la coque', 'Descends un médiator dans la fente de gauche et laisse-le en bas. Avec un second, garde le bouton de déverrouillage enfoncé et fais glisser la coque vers le bas.', 'Garde le bouton enfoncé, pose la coque juste dessous et fais-la glisser vers le haut.', { warn: 'Un câble en bas relie encore les deux moitiés.' }),
    st('cables', 'Débranche le vibreur et la batterie', 'Tire le connecteur beige du vibreur par ses fils bleu et blanc, puis le connecteur blanc de la batterie.', 'Rebranche la batterie, puis le vibreur, fils bien à l’intérieur du cadre.'),
  ],
  clean: [cleanPad], sources: [ifixit('batterie du Joy-Con 2 gauche', 189109, 'Joy-Con+2+(Left)+Battery+Replacement'), CLEAN_SOURCE],
});

export const joyconRight = guide({
  id: 'joycon-droit', name: 'Joy-Con droit', kind: 'manette', maker: 'Nintendo', model: 'Joy-Con droit de la première Switch. Pas celui de la Switch 2.', level: 'Moyen', time: '30 min environ',
  tools: ['Tournevis tri-wing Y00', P00, PICKS, SPUDGER, TWEEZERS], supplies: [IPA, CLOTH, AIR], warnings: ['Détache le Joy-Con de la console.', BATTERY_WARNING, 'Les nappes sont très fines. Ne tire jamais dessus.'],
  steps: [
    st('dos', 'Dévisse le dos', 'Retire les quatre vis du panneau arrière.', 'Referme la coque et remets les quatre vis.', { tool: 'Y00', lots: [[4, 6.2, 'tri', Y00, 'Panneau arrière']] }),
    st('ouvrir', 'Ouvre la coque comme un livre', 'Glisse un médiator dans la fente du bas, à l’opposé de R et ZR, puis remonte le côté. Rail à l’opposé de toi, ouvre comme un livre.', 'Replie légèrement la nappe SL/SR sous le logement de la batterie, puis clipse la coque.', { warn: 'Deux câbles relient encore les deux moitiés. N’enfonce pas trop le médiator.' }),
    st('batterie', 'Débranche la batterie', 'Soulève le connecteur à la spatule. La batterie peut rester en place.', 'Rebranche la batterie bien droit.'),
    st('cadre', 'Dévisse le cadre central', 'Retire les trois vis.', 'Remets les trois vis du cadre.', { tool: P00, lots: [[3, 3.5, 'croix', P00, 'Cadre central']] }),
    st('retourner', 'Retourne le cadre', 'Bascule le cadre sans tendre la courte nappe ZR. Tu peux la laisser branchée.', 'Rabats le cadre sans pincer la nappe ZR.', { warn: 'La nappe ZR est courte et fragile.' }),
    st('stick', 'Sors le stick', 'Relève le verrou de la nappe du stick et sors-la. Retire les deux vis et soulève le stick sans déplacer le joint noir.', 'Repose le stick et ses deux vis, glisse sa nappe et rabats le verrou.', { tool: P00, lots: [[2, 3.5, 'croix', P00, 'Stick']] }),
  ],
  clean: [cleanPad, { id: 'calibrer', title: 'Prévois le calibrage', text: 'Une fois la manette remontée, calibre le stick dans les paramètres de la Switch.' }],
  sources: [ifixit('stick du Joy-Con droit', 113185, 'Right+Joy-Con+Joystick+Replacement'), CLEAN_SOURCE],
});

export const proPad = guide({
  id: 'manette-switch-pro', name: 'Manette Switch Pro', kind: 'manette', maker: 'Nintendo', model: 'Manette Pro de la première Switch. Pas celle de la Switch 2.', level: 'Facile', time: '5 à 10 min',
  tools: [J00, 'Outil d’ouverture en plastique'], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette et débranche son câble.', BATTERY_WARNING, JIS_WARNING],
  steps: [
    st('poignees', 'Retire les poignées', 'Retire la vis noire au bout de chaque poignée, puis tire les poignées.', 'Remets les poignées et leurs deux vis noires.', { tool: J00, lots: [[2, 8.4, 'croix', J00, '1 au bout de chaque poignée, vis noires']] }),
    st('dos', 'Retire la coque arrière', 'Retire les quatre vis argentées, puis déclipse la coque transparente avec l’ongle.', 'Reclipse la coque transparente et remets les quatre vis argentées.', { tool: J00, lots: [[4, 6.8, 'croix', J00, 'Coque arrière, vis argentées']] }),
    st('batterie', 'Sors la batterie', 'Soulève la batterie par la gauche, sans forcer.', 'Remets la batterie dans son logement.'),
  ],
  clean: [cleanPad], sources: [ifixit('batterie de la manette Switch Pro', 127714, 'Nintendo+Switch+Pro+Controller+Battery+Replacement'), CLEAN_SOURCE],
});

export const gamepad = guide({
  id: 'wii-u-gamepad', name: 'Wii U GamePad', kind: 'manette', maker: 'Nintendo', model: 'Manette à écran de la Wii U. Ce guide retire le panneau arrière.', level: 'Moyen', time: NO_TIME,
  tools: [P00, 'Tournevis tri-wing Y1', TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins le GamePad et débranche son chargeur.', BATTERY_WARNING],
  steps: [
    st('batterie', 'Retire le couvercle de la batterie', 'GamePad écran vers le bas, retire les deux vis et le couvercle.', 'Remets le couvercle de la batterie et ses deux vis.', { tool: P00, lots: [[2, 4.7, 'croix', P00, 'Couvercle de la batterie']] }),
    st('vis', 'Dévisse le panneau arrière', 'Décolle les petits autocollants carrés et retire les dix vis.', 'Remets les dix vis et leurs autocollants.', { tool: 'Y1', lots: [[10, 8.9, 'tri', Y1, 'Panneau arrière, sous les autocollants carrés']] }),
    st('panneau', 'Retire le panneau arrière', 'Soulève doucement le panneau et vérifie qu’aucun câble ne le retient.', 'Repose le panneau arrière.'),
  ],
  clean: [cleanPad], sources: [ifixit('panneau arrière du GamePad', 12826, 'Wii+U+GamePad+Back+Panel+Replacement'), CLEAN_SOURCE],
});

export const wiimote = guide({
  id: 'wiimote', name: 'Télécommande Wii', kind: 'manette', maker: 'Nintendo', model: 'Wii Remote. La source ne précise pas les versions couvertes.', level: 'Moyen', time: NO_TIME,
  tools: ['Tournevis tri-wing Y0', 'Outil d’ouverture en plastique', TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: [OLD_PLASTIC, 'Les clips du long côté sont très cassants. Tiédis les bords au sèche-cheveux une trentaine de secondes si besoin.'],
  steps: [
    st('piles', 'Retire les piles', 'Enlève le couvercle et les piles.', 'Remets les piles et le couvercle.'),
    st('vis', 'Retire les quatre petites vis', 'Elles sont au dos de la télécommande.', 'Remets les quatre petites vis.', { tool: 'Y0', lots: [[4, null, 'tri', Y0, 'Dos']] }),
    st('coque', 'Ouvre la coque', 'Écarte les moitiés par le bas, en commençant près du bouton B.', 'Rassemble les moitiés et appuie tout autour jusqu’aux clics.'),
    st('capteur', 'Dégage le capteur et les membranes', 'Le capteur peut rester collé à une moitié : tire-le doucement. Soulève ensuite les membranes des boutons.', 'Remets les membranes et le capteur.'),
    st('boutons', 'Retire les boutons', 'Pousse chaque bouton hors de son logement à la pince.', 'Remets chaque bouton dans son logement et vérifie qu’il n’en manque aucun.'),
  ],
  clean: [cleanPad, cleanContacts], sources: [{ label: 'iFixit, démontage de la Wii Remote (106664)', url: 'https://www.ifixit.com/Teardown/Nintendo+Wii+Remote+Teardown/106664' }, CLEAN_SOURCE],
});

export const gcPad = guide({
  id: 'manette-gamecube', name: 'Manette GameCube', kind: 'manette', maker: 'Nintendo', model: 'Manette GameCube filaire de Nintendo.', level: 'Facile', time: '5 à 6 min',
  tools: ['Tournevis tri-wing Y0', TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Débranche la manette de la console.', OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dos', 'Pose la manette face vers le bas et retire les six vis.', 'Remets les six vis du dos.', { tool: 'Y0', lots: [[6, 9.2, 'tri', Y0, 'Panneau arrière']] }),
    st('dos', 'Soulève le panneau arrière', 'Soulève-le doucement, sans secouer.', 'Repose le panneau arrière.', { warn: 'Les boutons peuvent tomber si tu bouges la manette.' }),
    st('z', 'Retire le bouton Z', 'Saisis son ergot à la pince et sors-le.', 'Remets le bouton Z, rebord et ressort dans leur fente. Sinon, la coque ne ferme pas.'),
    st('carte', 'Sors la carte', 'Décroche le câble enroulé autour de son ergot et soulève la carte par les bords.', 'Repose la carte et réenroule le câble autour de son ergot.', { warn: 'Ne tire pas par le moteur de vibration : il se détache.' }),
    st('stick', 'Retire le capuchon du stick', 'Tire le capuchon gris bien droit.', 'Aligne les fentes du capuchon et enfonce-le.'),
  ],
  clean: [cleanPad, cleanContacts], sources: [ifixit('stick de la manette GameCube', 12584, 'Installing+Nintendo+GameCube+Controller+Joystick'), CLEAN_SOURCE],
});

export const n64Pad = guide({
  id: 'manette-n64', name: 'Manette Nintendo 64', kind: 'manette', maker: 'Nintendo', model: 'Manette Nintendo 64 de Nintendo.', level: 'Facile', time: NO_TIME,
  tools: ['Tournevis Phillips 0', P00], supplies: [AIR, CLOTH, IPA], warnings: ['Débranche la manette de la console.', OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les sept vis du dos, puis les deux petites du port d’extension. Soulève la coque.', 'Repose la coque, puis remets les deux petites vis et les sept grandes.', { tool: 'Phillips 0 et 00', lots: [[7, null, 'croix', 'Phillips 0', 'Dos des poignées'], [2, null, 'croix', P00, 'Port d’extension']] }),
    st('z', 'Dégage le bouton Z', 'Fais glisser la membrane et la petite carte du bouton Z vers la gauche.', 'Remets la carte et la membrane du bouton Z, bien alignées. Sinon, la coque ferme mal.'),
    st('stick', 'Sors le bloc du stick', 'Retire les trois vis, débranche le câble et sors le bloc.', 'Rebranche le stick, repose-le et remets ses trois vis.', { tool: P00, lots: [[3, null, 'croix', P00, 'Bloc du stick']] }),
  ],
  clean: [cleanPad], sources: [ifixit('stick de la manette Nintendo 64', 10482, 'Repairing+Nintendo+64+Controller+Joystick+Replacement'), CLEAN_SOURCE],
});

export const snesPad = guide({
  id: 'manette-snes', name: 'Manette Super Nintendo', kind: 'manette', maker: 'Nintendo', model: 'Manette filaire Super Nintendo. Sur certaines versions, le câble est soudé.', level: 'Facile', time: NO_TIME,
  tools: ['Petit tournevis Phillips'], supplies: [AIR, CLOTH, IPA], warnings: ['Débranche la manette de la console.', OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les cinq vis et ouvre la coque.', 'Referme la coque et remets les cinq vis.', { tool: 'Phillips', lots: [[5, null, 'croix', 'Phillips, taille non précisée', 'Dos']] }),
    st('lr', 'Retire L et R', 'Sors d’abord les deux tiges métalliques et mets-les de côté, puis retire les boutons L et R.', 'Remets L et R, puis leurs deux tiges métalliques.'),
    st('carte', 'Sors la carte', 'Dégage le câble de ses guides et soulève la carte.', 'Repose la carte et repasse le câble dans ses guides.'),
    st('membranes', 'Retire les membranes et les boutons', 'Soulève les membranes en caoutchouc, puis la croix et les boutons.', 'Remets les boutons et la croix, puis les membranes.', { warn: 'Les vieilles membranes se déchirent facilement.' }),
  ],
  clean: [cleanPad, cleanContacts], sources: [{ label: 'iFixit, démontage de la manette Super Nintendo (66907)', url: 'https://www.ifixit.com/Teardown/Super+Nintendo+Entertainment+System+Controller+Teardown/66907' }, CLEAN_SOURCE],
});

export const nintendoMore = [switch2, switchOled, switchLite, wiiU, wii, gamecube, n64, snes, nes, new3dsXl, n3ds, dsLite, gbaSp, gba, gbc, gbPocket, gameBoy, joycon2Left, joyconRight, proPad, gamepad, wiimote, gcPad, n64Pad, snesPad];
