import { guide, ifixit, st } from './build.ts';
import {
  AIR, BATTERY_WARNING, BRUSH, CLEAN_SOURCE, CLOTH, IPA, NO_TIME, OFF_WARNING, OLD_PLASTIC, PICKS, PSU_BARE_WARNING, PSU_WARNING, SPUDGER, TWEEZERS,
  cleanFan, cleanFins, cleanInside, cleanPad, cleanShell,
} from './common.ts';

const T8 = 'Torx sécurité T8';
const P1 = 'Phillips 1';
const P0 = 'Phillips 0';
const P00 = 'Phillips 00';
const PASTE = 'Pâte thermique neuve (obligatoire)';
const PASTE_WARNING = 'Ce démontage va jusqu’au processeur. Sans pâte thermique neuve au remontage, la console surchauffe.';

const ps5Compact = (id: string, name: string, model: string, time: string, lens: [number, number, number], src: ReturnType<typeof ifixit>) => guide({
  id, name, kind: 'console', maker: 'Sony', model, level: 'Moyen', time,
  tools: [T8, SPUDGER], supplies: [AIR, CLOTH, 'Ruban double face fin, si le cache ne recolle pas'],
  warnings: [OFF_WARNING, 'Tire toujours sur le connecteur blanc, bien droit.'],
  steps: [
    st('capot', 'Retire le petit capot du dessus', 'Enlève le socle et pose la console à plat, ventilateur vers le haut. Tire vers le haut le bord avant du plus petit capot : les clips lâchent avec un bruit sec.', 'Engage les crochets arrière du capot, puis appuie sur le bord avant jusqu’aux clics.'),
    st('cache', 'Retire le cache du câble', 'Soulève aux doigts le petit cache en plastique posé sur le connecteur du ventilateur.', 'Recolle le cache du câble. S’il ne tient plus, utilise du ruban double face fin.'),
    st('cable', 'Débranche le ventilateur', 'Dégage les câbles de leur clip en plastique, puis tire le connecteur blanc bien droit vers le haut.', 'Aligne le connecteur blanc et enfonce ses bords à la spatule. Repasse les câbles sous leur clip.'),
    st('vis', 'Dévisse le ventilateur', 'Retire les quatre vis. Il y a trois longueurs, et la source ne précise pas leur position.', 'Remets chaque longueur à sa place d’après ta photo.', {
      tool: 'T8', warn: 'Prends une photo et marque chaque vis avant de la ranger.',
      lots: [[1, lens[0], 'torx', T8, 'Ventilateur, vis longue, position non précisée'], [2, lens[1], 'torx', T8, 'Ventilateur, vis moyennes, position non précisée'], [1, lens[2], 'torx', T8, 'Ventilateur, vis courte, position non précisée']],
    }),
    st('ventilo', 'Sors le ventilateur', 'Saisis le ventilateur par ses ouvertures et soulève-le bien droit.', 'Repose le ventilateur, câbles du côté du connecteur.'),
  ],
  clean: [cleanFan, cleanShell], sources: [src, CLEAN_SOURCE],
});

export const ps5Slim = ps5Compact('ps5-slim', 'PlayStation 5 Slim', 'PS5 Slim, plus fine, avec quatre capots. Pas la première PS5 ni la PS5 Pro.', '10 à 20 min', [31.2, 21.3, 11.6], ifixit('ventilateur de la PS5 Slim', 167652, 'PlayStation+5+Slim+Fan+Replacement'));
export const ps5Pro = ps5Compact('ps5-pro', 'PlayStation 5 Pro', 'PS5 Pro uniquement.', NO_TIME, [31.7, 21.5, 11.5], ifixit('ventilateur de la PS5 Pro', 180092, 'PlayStation+5+Pro+Fan+Replacement'));

export const ps4Slim = guide({
  id: 'ps4-slim', name: 'PlayStation 4 Slim', kind: 'console', maker: 'Sony',
  model: 'PS4 Slim. Les nombres de vis sont ceux de la version de base. Les CUH-21xx diffèrent un peu : c’est précisé aux étapes concernées.',
  level: 'Avancé', time: '25 à 35 min',
  tools: [T8, P1, P00, SPUDGER, 'Outil d’ouverture en plastique', TWEEZERS], supplies: [PASTE, IPA, BRUSH, AIR],
  warnings: [OFF_WARNING, PSU_WARNING, PASTE_WARNING],
  steps: [
    st('sticker', 'Retire la vis sous l’autocollant', 'Décolle l’autocollant de garantie à côté des ports latéraux et retire la vis dessous.', 'Remets la vis cachée sous l’autocollant.', { tool: 'T8', lots: [[1, 5, 'torx', T8, 'Sous l’autocollant, près des ports']] }),
    st('dessous', 'Retire le capot du dessous', 'Retourne la console. Soulève les deux coins proches de toi jusqu’au clic, puis fais glisser le capot vers le fond.', 'Repose le capot du dessous et fais-le glisser jusqu’au clic.'),
    st('dessus', 'Retire le capot du dessus', 'Remets la console à l’endroit. Soulève les deux coins proches de toi et fais glisser le capot.', 'Repose le capot du dessus et fais-le glisser jusqu’au clic.'),
    st('visalim', 'Dévisse autour de l’alimentation', 'Retire les trois vis de longueurs différentes, puis les quatre vis de l’alimentation.', 'Remets les quatre vis de l’alimentation, puis les trois autres à leur place.', { tool: 'T8 et Phillips 1', lots: [[1, 31, 'torx', T8, 'À gauche'], [1, 24, 'torx', T8, 'À droite'], [1, 3, 'croix', P1, 'Position non précisée par la source'], [4, 16, 'croix', P1, 'Alimentation']] }),
    st('tole', 'Retire la tôle et dégage l’antenne', 'Soulève la tôle posée sur l’alimentation, puis sors le fil d’antenne de ses rainures.', 'Repasse le fil d’antenne dans ses rainures, puis repose la tôle.'),
    st('alim', 'Sors l’alimentation', 'Console sur le dos, retire la vis restante. Fais levier entre l’alimentation et la coque, bascule-la, puis débranche son câble.', 'Rebranche le câble de l’alimentation, repose-la et remets sa vis.', { tool: P1, warn: PSU_WARNING, lots: [[1, 4, 'croix', P1, 'Alimentation, côté dos']] }),
    st('securite', 'Retire la vis de la carte mère', 'Retire la longue vis, puis débranche les deux fils au bas de la carte.', 'Rebranche les deux fils au bas de la carte et remets la longue vis.', { tool: 'T8', lots: [[1, 31, 'torx', T8, 'Carte mère']] }),
    st('blindage', 'Dévisse le blindage arrière', 'Retourne la console et retire les trois sortes de vis. Sur une CUH-21xx, compte 19 noires et 7 argentées de 6 mm, sans les deux vis du côté.', 'Remets les vis du blindage, chaque sorte à sa place.', { tool: P1, warn: 'Photographie toute la surface : les noires et les argentées ne se mélangent pas.', lots: [[14, 4, 'croix', P1, 'Arrière, vis noires'], [8, 6, 'croix', P1, 'Arrière, vis argentées'], [4, 3, 'croix', P1, 'Arrière, petites vis argentées'], [2, 5, 'croix', P1, 'Sur le côté']] }),
    st('nappes', 'Débranche les nappes', 'Débranche le fil blanc du coin haut et sors-le du ruban. Tire les languettes bleues, et relève le clip noir de la plus large avant de la sortir.', 'Rebranche les nappes et rabats le clip noir, puis rebranche le fil blanc.'),
    st('plaques', 'Retire les deux plaques métalliques', 'Soulève la grande plaque par ses deux côtés. Retire ensuite les deux vis de la petite plaque et enlève-la.', 'Remets la petite plaque et ses deux vis, puis la grande plaque.', { tool: P1, warn: 'Laisse les coussinets noirs sur la carte.', lots: [[2, 10, 'croix', P1, 'Petite plaque : 1 argentée, 1 noire']] }),
    st('carte', 'Sors la carte mère', 'Débranche le dernier connecteur à la pince, puis soulève la carte.', 'Nettoie l’ancienne pâte et applique de la pâte neuve sur le processeur. Repose la carte et rebranche le connecteur.', { warn: 'Le connecteur résiste. Ne tire pas sur les fils.' }),
    st('ventilo', 'Sors le ventilateur', 'Retire les six petites vis et la plaque, puis les deux longues vis. Soulève le ventilateur.', 'Repose le ventilateur et ses deux longues vis, puis la plaque et ses six petites vis.', { tool: P00, lots: [[6, 4, 'croix', P00, 'Plaque du ventilateur'], [2, 40, 'croix', P00, 'Ventilateur, vis longues']] }),
  ],
  clean: [cleanFan, cleanFins, cleanShell],
  sources: [ifixit('ventilateur de la PS4 Slim', 103477, 'PlayStation+4+Slim+Fan+System+Replacement'), CLEAN_SOURCE],
});

export const ps4Pro = guide({
  id: 'ps4-pro', name: 'PlayStation 4 Pro', kind: 'console', maker: 'Sony',
  model: 'PS4 Pro. Les nombres de vis sont ceux de la série CUH-70xx. Les séries 71xx et 72xx diffèrent : c’est précisé aux étapes concernées.',
  level: 'Avancé', time: '40 à 50 min',
  tools: [T8, P1, P0, SPUDGER, 'Outil d’ouverture en plastique'], supplies: [PASTE, IPA, BRUSH, AIR],
  warnings: [OFF_WARNING, PSU_WARNING, PASTE_WARNING, 'Le connecteur qui relie l’alimentation à la carte casse si on tire trop fort.'],
  steps: [
    st('disque', 'Retire le disque dur', 'Retourne la console et enlève le cache du disque dur. Retire la vis et tire le support bien droit.', 'Glisse le disque dur, remets sa vis, puis le cache.', { tool: P1, lots: [[1, null, 'croix', P1, 'Support du disque dur']] }),
    st('dessus', 'Retire le capot du dessus', 'Console à l’endroit, tire les deux coins avant vers le haut jusqu’au clic, puis fais glisser le capot vers l’arrière.', 'Repose le capot du dessus et appuie sur les coins avant jusqu’au clic.'),
    st('arriere', 'Dévisse l’arrière', 'Retire les cinq vis arrière et soulève la plaque. Sur une 71xx, il n’y a que deux vis de 10 mm.', 'Remets la plaque et ses vis arrière.', { tool: 'T8', lots: [[2, 31, 'torx', T8, 'Arrière, vis longues'], [3, 10, 'torx', T8, 'Arrière, vis courtes']] }),
    st('dessous', 'Retire le capot du dessous', 'Retourne la console et retire les trois vis noires, puis déclipse le capot. Sur une 71xx, il n’y a qu’une vis au milieu et un autocollant à gauche.', 'Reclipse le capot du dessous et remets ses vis noires.', { tool: 'T8', lots: [[3, 7, 'torx', T8, 'Panneau arrière, vis noires']] }),
    st('plaque', 'Dévisse la plaque métallique', 'Retire les vis argentées, puis les noires. Une 72xx a 13 vis de 4 mm de plus, en haut et à droite, marquées d’un triangle. Débranche ensuite les trois câbles d’antenne à la spatule.', 'Rebranche les trois câbles d’antenne, puis remets les vis noires et argentées.', { tool: 'T8 et Phillips 1', lots: [[11, 10, 'torx', T8, 'Plaque, vis argentées'], [11, 4, 'croix', P1, 'Plaque, vis noires']] }),
    st('cables', 'Débranche les câbles et retire la plaque', 'Débranche le connecteur blanc du ventilateur et les cinq petits câbles bleus. Relève le verrou de la grande nappe avant de la sortir, puis enlève la plaque.', 'Repose la plaque, glisse la grande nappe et rabats son verrou. Rebranche les câbles bleus et le ventilateur.', { warn: 'Relève bien le verrou avant de tirer la grande nappe bleue.' }),
    st('alim', 'Débranche l’alimentation', 'Console à l’endroit, soulève l’alimentation et pose-la sur la console. Tire ensuite tout droit le connecteur situé derrière.', 'Rebranche le connecteur de l’alimentation bien droit, puis repose-la.', { warn: 'Elle reste reliée tant que ce connecteur est branché. Ne la tire pas loin.' }),
    st('croix', 'Retire la plaque en X', 'Retourne la console, retire les huit vis et décolle la plaque. Passe cette étape sur une 72xx.', 'Remets la plaque en X et ses huit vis.', { tool: P1, lots: [[8, 4, 'croix', P1, 'Plaque en X']] }),
    st('bride', 'Retire la bride du processeur', 'Retire les quatre vis de la bride et soulève-la. Sur une 72xx, la plaque est en S et n’a que deux vis.', 'Remets la bride et serre ses vis peu à peu, en croix.', { tool: P1, lots: [[4, 13, 'croix', P1, 'Bride en X']] }),
    st('carte', 'Sors la carte mère', 'Saisis la carte par le bord et soulève-la lentement.', 'Nettoie l’ancienne pâte et applique de la pâte neuve sur le processeur, puis repose la carte.'),
    st('radiateur', 'Retire la plaque du radiateur', 'Retire les deux vis argentées, puis soulève la plaque fixée au caloduc.', 'Repose la plaque du radiateur et ses deux vis argentées.', { tool: P1, lots: [[2, 6, 'croix', P1, 'Plaque du radiateur, vis argentées']] }),
    st('ventilo', 'Sors le ventilateur', 'Retire les deux vis et soulève le ventilateur.', 'Repose le ventilateur et ses deux vis.', { tool: P0, lots: [[2, 6, 'croix', P0, 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanFins, cleanShell],
  sources: [ifixit('ventilateur de la PS4 Pro', 88797, 'PlayStation+4+Pro+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps3Fat = guide({
  id: 'ps3', name: 'PlayStation 3', kind: 'console', maker: 'Sony',
  model: 'Première PS3, bombée et brillante. La source ne précise pas les références. Ce guide s’arrête à l’ouverture du capot, sans aller jusqu’au ventilateur.',
  level: 'Moyen', time: NO_TIME, tools: ['Tournevis Phillips', SPUDGER], supplies: [AIR, BRUSH, CLOTH],
  warnings: [OFF_WARNING, PSU_WARNING],
  steps: [
    st('cache', 'Retire le cache en caoutchouc', 'Fais sortir le cache noir sur le côté de la console avec la pointe de la spatule.', 'Remets le cache noir sur le côté.'),
    st('vis', 'Dévisse le capot', 'Retire les sept vis. Une seule est plus courte.', 'Remets les sept vis, la courte à sa place d’origine.', { tool: 'Phillips', warn: 'La source ne dit pas où va la vis courte. Marque-la sur ta photo.', lots: [[6, 52, 'croix', 'Phillips', 'Capot, position non précisée'], [1, 30, 'croix', 'Phillips', 'Capot, vis courte, position non précisée']] }),
    st('capot', 'Soulève le capot', 'Lève le capot par l’arrière et fais-le pivoter vers l’avant. S’il bloque, pousse doucement le crochet en plastique dans le trou en haut à droite, à l’arrière.', 'Engage le capot par l’avant, puis rabats l’arrière.'),
    st('nappe', 'Débranche la nappe de commande', 'Tire la nappe de la carte de commande bien droit hors de son connecteur.', 'Rebranche la nappe de commande bien droit.'),
  ],
  clean: [cleanInside, cleanShell],
  sources: [ifixit('ouverture de la PS3', 3489, 'PlayStation+3+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps3Slim = guide({
  id: 'ps3-slim', name: 'PlayStation 3 Slim', kind: 'console', maker: 'Sony',
  model: 'PS3 Slim, pièces de la série CECH-21xx. Certaines versions ont trois vis Torx au lieu de quatre.',
  level: 'Moyen', time: '15 à 30 min', tools: [T8, P1, SPUDGER], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_WARNING],
  steps: [
    st('caches', 'Retire les caches de vis', 'Console sur le dos, décolle l’autocollant de garantie en le chauffant un peu. Soulève ensuite les sept caches du bord.', 'Remets les sept caches.'),
    st('capot', 'Dévisse le capot', 'Retire les sept vis longues, puis les quatre vis Torx sous l’ouverture du lecteur.', 'Remets les quatre vis Torx sous le lecteur, puis les sept vis longues.', { tool: 'Phillips 1 et T8', lots: [[7, 37, 'croix', P1, 'Bord de la coque du dessous'], [4, 13.3, 'torx', T8, 'Sous l’ouverture du lecteur']] }),
    st('ouvrir', 'Soulève le capot', 'Lève le capot par l’arrière, fais-le pivoter vers l’avant et retire-le.', 'Engage l’avant du capot, puis rabats l’arrière.'),
    st('cables', 'Débranche l’alimentation', 'Pince la languette de la prise secteur et tire-la vers le haut. Tire ensuite le connecteur du câble de sortie.', 'Rebranche le câble de sortie, puis la prise secteur jusqu’au clic.'),
    st('alim', 'Sors l’alimentation', 'Retire les deux vis, puis soulève l’alimentation par la gauche jusqu’à dégager les deux tiges métalliques.', 'Repose l’alimentation sur ses deux tiges et remets ses deux vis.', { tool: P1, warn: PSU_WARNING, lots: [[2, 7.6, 'croix', P1, 'Alimentation']] }),
    st('ventilo', 'Sors le ventilateur', 'Débranche le connecteur, dégage les fils du crochet en plastique, puis retire les deux vis et le ventilateur.', 'Repose le ventilateur et ses deux vis, repasse les fils dans le crochet et rebranche-le.', { tool: P1, lots: [[2, 9.5, 'croix', P1, 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanFins, cleanShell],
  sources: [ifixit('ventilateur de la PS3 Slim', 3226, 'PlayStation+3+Slim+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps3SuperSlim = guide({
  id: 'ps3-super-slim', name: 'PlayStation 3 Super Slim', kind: 'console', maker: 'Sony', model: 'PS3 Super Slim, avec le couvercle de lecteur coulissant.',
  level: 'Avancé', time: '30 min selon la source, prévois plus', tools: [T8, P1, 'Outil d’ouverture en plastique', SPUDGER], supplies: [PASTE, IPA, BRUSH, AIR],
  warnings: [OFF_WARNING, PSU_WARNING, PASTE_WARNING],
  steps: [
    st('disque', 'Retire le disque dur', 'Fais glisser le cache de droite vers l’arrière. Retire les trois vis noires et la vis bleue, puis tire le disque par sa languette.', 'Glisse le disque dur et remets les trois vis noires et la vis bleue, puis le cache.', { tool: 'T8 et Phillips 1', lots: [[3, 9.8, 'torx', T8, 'Baie du disque dur, vis noires'], [1, 7.9, 'croix', P1, 'Baie du disque dur, vis bleue']] }),
    st('dessous', 'Dévisse le dessous', 'Retire les trois caches en caoutchouc et les quatre vis noires. L’une est sous l’autocollant de garantie.', 'Remets les quatre vis noires du dessous et les caches.', { tool: P1, lots: [[4, 36.3, 'croix', P1, 'Dessous, 1 sous l’autocollant']] }),
    st('facade', 'Retire le panneau avant du dessus', 'Libère le crochet le plus à droite, puis le deuxième avec l’outil d’ouverture. Fais glisser le panneau vers la gauche.', 'Repose le panneau et fais-le glisser vers la droite jusqu’aux clics.', { warn: 'C’est l’étape la plus délicate : les crochets cassent facilement.' }),
    st('panneau', 'Retire le panneau arrière', 'Appuie sur la languette de droite et fais glisser le panneau vers la gauche.', 'Repose le panneau arrière et fais-le glisser vers la droite.'),
    st('coque', 'Retire la coque du dessus', 'Retire les cinq vis argentées et les deux noires dans le logement du disque, puis soulève la coque.', 'Repose la coque du dessus et remets ses sept vis.', { tool: 'Phillips 1 et T8', lots: [[5, 20.8, 'croix', P1, 'Coque du dessus, vis argentées'], [2, 9.9, 'torx', T8, 'Logement du disque, vis noires']] }),
    st('alim', 'Sors l’alimentation', 'Écarte le lecteur pour voir la première vis, retire-la, puis celle du côté opposé. Débranche le câble par son connecteur et dégage les fils des deux crochets.', 'Repasse les fils dans les crochets, rebranche l’alimentation et remets ses deux vis.', { tool: P1, warn: PSU_WARNING, lots: [[2, 8.8, 'croix', P1, 'Alimentation : 1 sous le lecteur, 1 à l’opposé']] }),
    st('lecteur', 'Retire le lecteur', 'Sors la nappe blanche avant. Relève la languette noire et sors la nappe noire et bleue. Tourne la console, sors la nappe blanche arrière et retire le lecteur.', 'Rebranche la nappe arrière, puis les deux nappes avant, et repose le lecteur.'),
    st('chassis', 'Sors le bloc de la coque du dessous', 'Débranche la nappe du bouton d’alimentation, retire les sept vis et soulève le bloc.', 'Repose le bloc, remets les sept vis et rebranche la nappe du bouton.', { tool: P1, lots: [[5, 8.3, 'croix', P1, 'Bloc, vis noires'], [2, 12.8, 'croix', P1, 'Bloc, vis argentées']] }),
    st('wifi', 'Retire les antennes Wi-Fi', 'Retire les deux vis et soulève les antennes. Débranche les fils des prises marquées B et W, puis sors-les des crochets.', 'Rebranche les fils sur B et W, repasse-les dans les crochets et remets les deux vis.', { tool: P1, lots: [[2, 8.3, 'croix', P1, 'Antennes Wi-Fi']] }),
    st('capotage', 'Retire le blindage du dessous', 'Retire les deux vis du centre, puis les quatre vis du bord, et enlève le blindage.', 'Remets le blindage, ses deux vis au centre et ses quatre vis au bord.', { tool: P1, lots: [[2, 14.5, 'croix', P1, 'Centre du blindage, vis noires'], [4, 8.7, 'croix', P1, 'Bord du blindage, vis argentées']] }),
    st('carte', 'Sépare la carte mère', 'Débranche le ventilateur par son connecteur blanc. Soulève la carte du côté des deux ports USB, avec une pression lente si la pâte colle.', 'Nettoie l’ancienne pâte et applique de la pâte neuve, puis repose la carte et rebranche le ventilateur.', { warn: 'Ne force pas : la pâte thermique lâche peu à peu.' }),
    st('ventilo', 'Sors le ventilateur', 'Retire les trois vis noires et sors le ventilateur de son logement.', 'Repose le ventilateur et ses trois vis noires.', { tool: P1, lots: [[3, 8, 'croix', P1, 'Ventilateur, vis noires']] }),
  ],
  clean: [cleanFan, cleanFins, cleanShell],
  sources: [ifixit('ventilateur de la PS3 Super Slim', 62768, 'PlayStation+3+Super+Slim+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps2 = guide({
  id: 'ps2', name: 'PlayStation 2', kind: 'console', maker: 'Sony',
  model: 'Première PS2, grand format. Source faite sur une SCPH-30001 : d’autres versions ont 10 vis au lieu de 8. Ce guide s’arrête avant l’alimentation et la carte mère.',
  level: 'Moyen', time: '40 min à 1 h pour le démontage complet de la source', tools: [P1, P00, SPUDGER], supplies: [AIR, BRUSH, CLOTH],
  warnings: [OFF_WARNING, PSU_BARE_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console, soulève les huit caches plats et retire les huit vis.', 'Remets les huit vis, chaque longueur à sa place, puis les caches.', { tool: P1, warn: 'Il y a deux longueurs, et la source ne précise pas leur position. Marque-les sur ta photo.', lots: [[4, 55.4, 'croix', P1, 'Dessous, vis longues, position non précisée'], [4, 18, 'croix', P1, 'Dessous, vis courtes, position non précisée']] }),
    st('sticker', 'Décolle l’autocollant de garantie', 'Il est à côté de l’interrupteur principal. Chauffe-le un peu pour le décoller proprement.', 'Recolle l’autocollant si tu veux le garder.'),
    st('capot', 'Soulève le capot', 'Remets la console à l’endroit. Ouvre d’abord le côté de l’interrupteur, en basculant le capot vers l’avant, puis dégage la prise secteur du capot.', 'Remets la prise secteur dans le capot, puis referme-le.', { warn: PSU_BARE_WARNING }),
    st('lecteur', 'Retire le lecteur', 'Retire les deux vis noires et soulève le lecteur bien droit.', 'Repose le lecteur bien droit et remets ses deux vis noires.', { tool: 'Phillips', lots: [[2, 6.4, 'croix', 'Phillips', 'Lecteur, vis noires']] }),
  ],
  clean: [cleanInside, cleanShell],
  sources: [ifixit('ventilateur de la PS2', 1403, 'PlayStation+2+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps2Slim = guide({
  id: 'ps2-slim', name: 'PlayStation 2 Slim', kind: 'console', maker: 'Sony', model: 'PS2 Slim. La source ne précise pas la référence, et l’intérieur varie selon les séries.',
  level: 'Moyen', time: NO_TIME, tools: [P1, SPUDGER, TWEEZERS], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, OLD_PLASTIC],
  steps: [
    st('pieds', 'Retire les six pieds', 'Retourne la console et soulève les six pieds à la spatule. L’un est sous un autocollant.', 'Recolle les six pieds.'),
    st('vis', 'Dévisse le dessous', 'Retire les six vis cachées sous les pieds.', 'Remets les six vis sous les pieds.', { tool: P1, lots: [[6, 4, 'croix', P1, 'Sous les six pieds']] }),
    st('coque', 'Ouvre la coque', 'Commence par le coin des prises secteur et Ethernet, puis fais le tour à la spatule.', 'Referme la coque en appuyant tout autour.'),
    st('cable', 'Débranche le ventilateur', 'Le ventilateur est à l’avant gauche. Décolle l’autocollant qui tient les fils, puis soulève le connecteur à la pince.', 'Rebranche le ventilateur et recolle l’autocollant sur les fils.'),
    st('ventilo', 'Sors le ventilateur', 'Retire les trois petites vis et soulève le ventilateur.', 'Repose le ventilateur et ses trois petites vis.', { tool: P1, lots: [[3, 1.6, 'croix', P1, 'Ventilateur, à l’avant gauche']] }),
  ],
  clean: [cleanFan, cleanShell],
  sources: [ifixit('ventilateur de la PS2 Slim', 19960, 'PlayStation+2+Slimline+Fan+Replacement'), CLEAN_SOURCE],
});

export const ps1 = guide({
  id: 'ps1', name: 'PlayStation', kind: 'console', maker: 'Sony',
  model: 'Première PlayStation grise. Source faite sur une SCPH-1001 : les versions suivantes peuvent varier. Ce guide s’arrête au lecteur, avant la carte mère.',
  level: 'Moyen', time: '20 à 30 min', tools: [P1, SPUDGER], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_BARE_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console et retire les cinq vis.', 'Remets les cinq vis du dessous.', { tool: P1, lots: [[5, 15.8, 'croix', P1, 'Dessous']] }),
    st('capot', 'Soulève le capot', 'Tiens les deux moitiés, remets la console à l’endroit, puis soulève le capot bien droit.', 'Repose le capot bien droit.', { warn: PSU_BARE_WARNING }),
    st('blindage', 'Retire le blindage des ports manettes', 'Retire les cinq vis, puis soulève le blindage.', 'Repose le blindage et ses cinq vis.', { tool: P1, warn: 'Il y a deux longueurs. Marque-les sur ta photo.', lots: [[2, 14, 'croix', P1, 'Blindage des ports manettes, vis longues'], [3, 8, 'croix', P1, 'Blindage des ports manettes, vis courtes']] }),
    st('ports', 'Sors les ports manettes', 'Tire la nappe bien droit vers le haut, puis soulève les ports.', 'Repose les ports et rebranche leur nappe.'),
    st('lecteur', 'Sors le lecteur', 'Débranche le câble d’alimentation du lecteur. Déverrouille chaque côté du connecteur de données à la spatule, tire la nappe vers le haut, puis soulève le lecteur.', 'Repose le lecteur, rebranche sa nappe, verrouille ses deux côtés, puis rebranche son câble d’alimentation.', { warn: 'Le verrou de la nappe fait un petit clic. N’appuie pas trop.' }),
  ],
  clean: [cleanInside, cleanShell],
  sources: [ifixit('carte mère de la PlayStation', 1596, 'PlayStation+Motherboard+Replacement'), CLEAN_SOURCE],
});

export const psp = guide({
  id: 'psp', name: 'PSP 3000', kind: 'portable', maker: 'Sony', model: 'PSP série 3000 (PSP-300x). Ce guide retire la façade.',
  level: 'Moyen', time: '5 min', tools: [P00, SPUDGER], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console et débranche son chargeur.', BATTERY_WARNING],
  steps: [
    st('batterie', 'Retire la batterie', 'Console face vers le bas, enlève le couvercle à gauche et sors la batterie.', 'Remets la batterie et son couvercle.'),
    st('dos', 'Dévisse le dos', 'Décolle l’autocollant derrière la batterie, puis retire les quatre vis.', 'Remets les quatre vis du dos.', { tool: P00, lots: [[4, null, 'croix', P00, '2 sous l’autocollant, 2 à droite']] }),
    st('bords', 'Dévisse les bords', 'Retire les deux vis du haut et celle du bas, à côté du code-barres.', 'Remets les deux vis du haut et celle du bas.', { tool: P00, lots: [[2, null, 'croix', P00, 'Bord du haut'], [1, null, 'croix', P00, 'Bord du bas, près du code-barres']] }),
    st('facade', 'Retire la façade', 'Glisse la spatule entre la façade et le corps en partant du bouton R, puis soulève doucement.', 'Repose la façade et appuie tout autour.'),
  ],
  clean: [{ ...cleanPad, title: 'Nettoie la façade et les boutons' }],
  sources: [ifixit('façade de la PSP 3000', 1478, 'PSP+300x+Casing+Replacement'), CLEAN_SOURCE],
});

export const vita = guide({
  id: 'ps-vita', name: 'PS Vita', kind: 'portable', maker: 'Sony', model: 'Première PS Vita. La PS Vita Slim a son propre guide.',
  level: 'Facile', time: '20 à 30 min', tools: [P00, 'Outil d’ouverture en plastique', SPUDGER], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la console et retire la carte mémoire.', BATTERY_WARNING],
  steps: [
    st('dos', 'Dévisse le dos', 'Retire les quatre vis du dos.', 'Remets les quatre vis du dos.', { tool: P00, lots: [[4, 6.4, 'croix', P00, 'Dos']] }),
    st('haut', 'Dévisse sous le cache du haut', 'Soulève le cache du port accessoire, sur la tranche du haut, et retire les deux vis dessous.', 'Remets les deux vis du haut et le cache.', { tool: P00, lots: [[2, 5.4, 'croix', P00, 'Tranche du haut, sous le cache']] }),
    st('bas', 'Dévisse le bas', 'Retire les deux vis près du port de charge.', 'Remets les deux vis près du port de charge.', { tool: P00, lots: [[2, 5.4, 'croix', P00, 'Tranche du bas, près du port de charge']] }),
    st('ouvrir', 'Entrouvre la coque', 'Fais levier en partant des côtés, puis tout autour.', 'Referme la coque en vérifiant qu’aucun câble n’est pincé.', { warn: 'Des câbles relient encore les deux moitiés. N’écarte pas d’un coup.' }),
    st('nappes', 'Débranche le pavé tactile et la batterie', 'Soulève à la spatule le connecteur du pavé tactile, puis celui de la batterie. Sépare ensuite les deux moitiés.', 'Rebranche la batterie, puis le pavé tactile.'),
    st('batterie', 'Sors la batterie', 'Décroche le cache du câble, retire les deux vis bleues et la barre en plastique, puis soulève la batterie en guidant ses fils.', 'Repose la batterie, la barre et ses deux vis bleues, puis le cache du câble.', { tool: P00, lots: [[2, 5, 'croix', P00, 'Barre de la batterie, vis bleues']] }),
  ],
  clean: [cleanPad],
  sources: [ifixit('batterie de la PS Vita', 7990, 'PlayStation+Vita+Battery+Replacement'), CLEAN_SOURCE],
});

export const vitaSlim = guide({
  id: 'ps-vita-slim', name: 'PS Vita Slim', kind: 'portable', maker: 'Sony', model: 'PS Vita Slim uniquement.',
  level: 'Moyen', time: NO_TIME, tools: ['Tournevis J00 (JIS)', 'Outil d’ouverture en plastique'], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins complètement la console et retire les cartes.', BATTERY_WARNING],
  steps: [
    st('dos', 'Dévisse le dos', 'Retire les quatre vis du dos.', 'Remets les quatre vis du dos.', { tool: 'J00', lots: [[4, 6.35, 'croix', 'JIS J00', 'Dos']] }),
    st('bords', 'Dévisse les bords', 'Retire les deux vis près du port de charge, puis celle du haut, sous le cache antipoussière.', 'Remets la vis du haut, son cache, puis les deux vis du bas.', { tool: 'J00', lots: [[2, 6.35, 'croix', 'JIS J00', 'En bas, près du port de charge'], [1, 6.35, 'croix', 'JIS J00', 'En haut, sous le cache']] }),
    st('panneau', 'Retire le panneau arrière', 'Fais levier tout autour, doucement. Entrouvre, débranche la petite nappe intérieure et les autres nappes, puis retire le panneau.', 'Rebranche chaque nappe, puis reclipse le panneau tout autour.', { warn: 'N’écarte pas le panneau avant d’avoir débranché les nappes.' }),
  ],
  clean: [cleanPad],
  sources: [ifixit('panneau arrière de la PS Vita Slim', 97698, 'PS+Vita+Slim+Back+Panel+Replacement'), CLEAN_SOURCE],
});

export const ds4v1 = guide({
  id: 'dualshock-4', name: 'DualShock 4 (première version)', kind: 'manette', maker: 'Sony', model: 'Manette PS4 référence CUH-ZCT1U, écrite au dos. La CUH-ZCT2 a son propre guide.',
  level: 'Moyen', time: '15 à 30 min', tools: [P00, PICKS, SPUDGER, TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette et débranche son câble.', BATTERY_WARNING],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les quatre vis de la coque arrière.', 'Remets les quatre vis du dos.', { tool: P00, lots: [[4, 6.4, 'croix', P00, 'Coque arrière']] }),
    st('l1r1', 'Retire L1 et R1', 'Soulève chaque coin de L1 au médiator, un doigt sur le bouton pour qu’il ne saute pas. Répète avec R1.', 'Reclipse L1 et R1.'),
    st('clips', 'Libère les clips de la coque', 'Libère les deux clips entre les poignées et les boutons, puis les deux à côté de la prise casque et du port d’extension.', 'Appuie tout autour de la coque jusqu’aux clics.', { warn: 'N’ouvre pas encore : deux clips fragiles restent près des gâchettes.' }),
    st('gachettes', 'Libère les clips de R2 et L2', 'Glisse la spatule dans l’espace au-dessus de R2 et pousse le clip. Répète avec L2, puis passe la coque par-dessus R2 et L2 en appuyant dessus.', 'Appuie sur R2 et L2 pour faire repasser la coque par-dessus.'),
    st('nappe', 'Débranche la nappe', 'Rabats la coque arrière sans tendre la nappe, puis tire la languette bleue tout droit.', 'Rebranche la nappe, languette bleue vers l’extérieur.'),
    st('batterie', 'Débranche et sors la batterie', 'Tire le connecteur de la batterie, pas ses fils, puis soulève-la.', 'Repose la batterie et rebranche son connecteur.'),
  ],
  clean: [cleanPad], sources: [ifixit('batterie de la DualShock 4', 22074, 'DualShock+4+Battery+Replacement'), CLEAN_SOURCE],
});

export const ds4v2 = guide({
  id: 'dualshock-4-v2', name: 'DualShock 4 (deuxième version)', kind: 'manette', maker: 'Sony', model: 'Manette PS4 référence CUH-ZCT2, avec la barre lumineuse visible en haut du pavé tactile.',
  level: 'Moyen', time: '5 à 20 min', tools: [P00, 'Outil d’ouverture en plastique', TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette et débranche son câble.', BATTERY_WARNING],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les quatre vis du panneau arrière.', 'Remets les quatre vis du dos.', { tool: P00, lots: [[4, 6.4, 'croix', P00, 'Panneau arrière']] }),
    st('clips', 'Déclipse la coque', 'Insère l’outil dans la fente, au bord extérieur d’une poignée, et fais le tour. Quatre clips tiennent les deux moitiés.', 'Referme la coque et appuie tout autour jusqu’aux clics.', { warn: 'Les clips sont fragiles, et une nappe relie encore les deux moitiés.' }),
    st('nappe', 'Débranche la nappe', 'Tire la nappe tout droit hors du connecteur.', 'Enfonce la nappe en poussant sur la languette bleue, pas sur la nappe.'),
    st('batterie', 'Débranche et sors la batterie', 'Tire le connecteur de la batterie vers le haut à la pince, puis sors-la.', 'Repose la batterie et rebranche son connecteur.'),
  ],
  clean: [cleanPad], sources: [ifixit('batterie de la DualShock 4 CUH-ZCT2', 138739, 'DualShock+4+CUH-ZCT2+Battery+Replacement'), CLEAN_SOURCE],
});

export const ds3 = guide({
  id: 'dualshock-3', name: 'DualShock 3 (PS3)', kind: 'manette', maker: 'Sony', model: 'Manette PS3 DualShock 3. La batterie de certaines versions est montée autrement.',
  level: 'Moyen', time: '10 min', tools: [P00, TWEEZERS], supplies: [AIR, CLOTH, IPA], warnings: ['Éteins la manette et débranche son câble.', BATTERY_WARNING],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les cinq vis de la coque arrière.', 'Remets les cinq vis du dos.', { tool: P00, lots: [[5, 7.2, 'croix', P00, 'Coque arrière']] }),
    st('coque', 'Retire la coque arrière', 'Appuie sur la coque entre les sticks et soulève le bord du bas. Pousse-la ensuite vers le haut pour dégager L2 et R2.', 'Engage la coque du côté de L2 et R2, puis rabats le bas.', { warn: 'Ne fais pas sauter les gâchettes L2 et R2.' }),
    st('batterie', 'Débranche la batterie', 'Soulève la batterie et tire son connecteur à la pince, sans tirer sur les fils.', 'Rebranche la batterie et repose-la.'),
  ],
  clean: [cleanPad], sources: [ifixit('batterie de la DualShock 3', 3255, 'DualShock+3+Battery+Replacement'), CLEAN_SOURCE],
});

export const ds2 = guide({
  id: 'dualshock-2', name: 'DualShock 2 (PS2)', kind: 'manette', maker: 'Sony', model: 'Manette filaire PS2. La source ne précise pas les versions couvertes.',
  level: 'Facile', time: '10 min', tools: [P00], supplies: [AIR, CLOTH, IPA], warnings: ['Débranche la manette de la console.', OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les six vis du dos.', 'Remets les six vis du dos.', { tool: P00, lots: [[6, null, 'croix', P00, 'Dos de la manette']] }),
    st('coque', 'Ouvre la coque', 'Sépare les deux moitiés à la main.', 'Referme la coque, puis remets L2 et R2 en place s’ils ont bougé.'),
    st('carte', 'Sors la carte', 'Retire la vis qui tient la carte et soulève-la doucement.', 'Repose la carte et remets sa vis.', { tool: P00, lots: [[1, null, 'croix', P00, 'Carte électronique']] }),
  ],
  clean: [cleanPad, { id: 'contacts', title: 'Nettoie les membranes', text: 'Enlève les débris sous les membranes en caoutchouc et sur les contacts noirs, puis vérifie que la nappe des gâchettes est bien à plat.' }],
  sources: [ifixit('démontage de la DualShock 2', 50763, 'DualShock+2+Disassembly'), CLEAN_SOURCE],
});

export const playstation = [ps5Pro, ps5Slim, ps4Pro, ps4Slim, ps3SuperSlim, ps3Slim, ps3Fat, ps2Slim, ps2, ps1, vitaSlim, vita, psp, ds4v2, ds4v1, ds3, ds2];
