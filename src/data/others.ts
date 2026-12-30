import { guide, ifixit, st } from './build.ts';
import { AIR, BATTERY_LOW, BATTERY_WARNING, BRUSH, CLEAN_SOURCE, CLOTH, NO_TIME, OFF_WARNING, OLD_PLASTIC, PICKS, PSU_BARE_WARNING, SPUDGER, TWEEZERS, cleanFan, cleanInside, cleanShell } from './common.ts';

const P0 = 'Phillips 0';
const P00 = 'Phillips 00';
const T6 = 'Torx T6';

export const deck = guide({
  id: 'steam-deck', name: 'Steam Deck LCD', kind: 'portable', maker: 'Valve', model: 'Steam Deck à écran LCD. La version révisée se reconnaît à son blindage noir : une vis en moins à l’étape du blindage.', level: 'Moyen', time: '30 min à 1 h',
  tools: ['Phillips 0 et 1, celui qui tient le mieux', PICKS, SPUDGER, TWEEZERS], supplies: [AIR, CLOTH, BRUSH], warnings: [OFF_WARNING, BATTERY_LOW, 'Retire la carte microSD : elle casse à l’ouverture si tu l’oublies.'],
  steps: [
    st('vis', 'Dévisse le dos', 'Pose la console face vers le bas dans son étui. Retire les huit vis : quatre longues à gros filet et quatre courtes à filet fin.', 'Remets les huit vis, chaque sorte à sa place d’après ta photo.', { tool: 'Phillips', warn: 'La source ne précise pas où vont les longues. Marque-les sur ta photo.', lots: [[4, 9.5, 'croix', 'Phillips 0 ou 1', 'Dos, vis longues à gros filet, position non précisée'], [4, 5.8, 'croix', 'Phillips 0 ou 1', 'Dos, vis courtes à filet fin, position non précisée']] }),
    st('dos', 'Déclipse le dos', 'Glisse un médiator dans la fente de la poignée droite et libère les clips. Le reste suit.', 'Repose le dos et appuie tout autour jusqu’aux clics.'),
    st('blindage', 'Retire le blindage', 'Décolle le ruban d’aluminium qui cache une vis, puis retire les trois vis. Sur la version révisée, il n’y a que les deux de gauche. Soulève le blindage.', 'Passe le câble du ventilateur sur le côté du blindage, remets ses vis, puis le ruban d’aluminium.', { tool: 'Phillips', lots: [[1, 3.4, 'croix', 'Phillips 0 ou 1', 'Sous le ruban, absente sur la version révisée'], [2, 3.7, 'croix', 'Phillips 0 ou 1', 'Bord gauche du blindage']] }),
    st('batterie', 'Débranche la batterie', 'Tire la languette du connecteur tout droit, à l’opposé de la carte.', 'Rebranche la batterie bien droit.'),
    st('cable', 'Débranche le ventilateur', 'Décolle l’autocollant du bord du ventilateur, avec un peu de chaleur si besoin. Soulève le connecteur à la pince.', 'Aligne le connecteur du ventilateur, enfonce-le doucement et recolle l’autocollant.', { warn: 'Forcer un connecteur mal aligné tord ses broches.' }),
    st('ventilo', 'Sors le ventilateur', 'Retire les deux dernières vis et soulève le ventilateur.', 'Repose le ventilateur et ses deux vis.', { tool: 'Phillips', lots: [[2, 3.7, 'croix', 'Phillips 0 ou 1', 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur du Steam Deck LCD', 148903, 'Steam+Deck+Fan+Replacement'), CLEAN_SOURCE],
});

export const deckOled = guide({
  id: 'steam-deck-oled', name: 'Steam Deck OLED', kind: 'portable', maker: 'Valve', model: 'Steam Deck à écran OLED uniquement.', level: 'Moyen', time: '30 min à 1 h',
  tools: [T6, PICKS, SPUDGER, 'Pince fine à bout rond', 'Sèche-cheveux'], supplies: [AIR, CLOTH, BRUSH, 'Ruban de masquage'], warnings: [OFF_WARNING, BATTERY_LOW, 'Retire la carte microSD : elle casse à l’ouverture si tu l’oublies.'],
  steps: [
    st('vis', 'Dévisse le dos', 'Pose la console face vers le bas dans son étui et retire les huit vis.', 'Remets les huit vis du dos.', { tool: 'T6', lots: [[8, 5.8, 'torx', T6, 'Dos']] }),
    st('dos', 'Déclipse le dos', 'Glisse un médiator incliné vers le haut près d’une gâchette. Suis la poignée, puis les bords du haut et du bas, et tire le dos.', 'Repose le dos et appuie tout autour jusqu’aux clics.'),
    st('batterie', 'Débranche la batterie', 'Tire la languette vers la batterie en remuant le connecteur de gauche à droite.', 'Enfonce le connecteur de la batterie avec le plat de la spatule.', { warn: 'Le câble est raide. Tire près du connecteur.' }),
    st('nappe', 'Écarte la nappe de droite', 'Relève le verrou blanc et sors la nappe. Décolle-la du blindage au médiator, puis rabats-la sur la batterie avec du ruban.', 'Recolle la nappe sur le blindage, glisse-la et rabats le verrou blanc.', { warn: 'Ne plie pas la nappe. Tiédis la colle si elle résiste.' }),
    st('blindage', 'Retire le blindage', 'Retire les deux vis de gauche, décolle le ruban du câble de haut-parleur et soulève le blindage.', 'Repose le blindage, ses deux vis et le ruban.', { tool: 'T6', lots: [[2, 3.8, 'torx', T6, 'Coins en haut et en bas à gauche']] }),
    st('cable', 'Débranche le ventilateur', 'Tiédis et décolle l’autocollant noir entre le radiateur et le ventilateur. Sors le connecteur à la pince, sans tirer sur les fils.', 'Rebranche le ventilateur, fils colorés tournés à l’opposé, et recolle l’autocollant noir.'),
    st('ventilo', 'Sors le ventilateur', 'Retire les deux vis et soulève le ventilateur par le haut.', 'Repose le ventilateur et ses deux vis.', { tool: 'T6', lots: [[2, 3.8, 'torx', T6, 'Ventilateur']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur du Steam Deck OLED', 168674, 'Steam+Deck+OLED+Fan+Replacement'), CLEAN_SOURCE],
});

export const ally = guide({
  id: 'rog-ally', name: 'ROG Ally', kind: 'portable', maker: 'Asus', model: 'Asus ROG Ally. La source ne parle pas de la ROG Ally X. Ce guide sort le ventilateur gauche.', level: 'Moyen', time: NO_TIME,
  tools: [P0, P00, PICKS, SPUDGER, 'Pince fine coudée'], supplies: [AIR, CLOTH, BRUSH], warnings: [OFF_WARNING, BATTERY_LOW],
  steps: [
    st('vis', 'Dévisse le dos', 'Retire les cinq vis du haut et des coins du bas. Desserre à fond celle du centre en bas : elle reste attachée et entrouvre le dos.', 'Resserre la vis du centre, puis remets les cinq autres.', { tool: P0, lots: [[5, 17.2, 'croix', P0, 'Bord du haut et coins du bas']] }),
    st('dos', 'Déclipse le dos', 'Glisse un médiator près de la vis du centre, longe le bas et les coins, puis soulève.', 'Repose le dos et appuie tout autour jusqu’aux clics.'),
    st('connecteur', 'Débranche la batterie', 'Retire le cache noir entre les ventilateurs. Pousse la barre de verrouillage, puis soulève le connecteur par le centre.', 'Rebranche la batterie, referme sa barre et remets le cache noir.'),
    st('batterie', 'Sors la batterie', 'Retire les quatre vis, écarte la nappe du haut et soulève la batterie bien droit.', 'Repose la batterie sous la nappe et remets ses quatre vis.', { tool: P00, warn: BATTERY_WARNING, lots: [[2, 9.6, 'croix', P00, 'Batterie, en haut près du centre'], [2, 3.4, 'croix', P00, 'Batterie, bords gauche et droit']] }),
    st('ventilo', 'Sors le ventilateur gauche', 'Sépare le ruban du ventilateur de la mousse du radiateur. Retire la vis, soulève le ventilateur, décolle le ruban des fils et débranche-le.', 'Rebranche le ventilateur, recolle les rubans et remets sa vis.', { tool: P00, lots: [[1, 9.6, 'croix', P00, 'Ventilateur gauche']] }),
  ],
  clean: [cleanFan, cleanShell], sources: [ifixit('ventilateur gauche de la ROG Ally', 168706, 'Asus+ROG+Ally+Left+Fan+Replacement'), CLEAN_SOURCE],
});

export const dreamcast = guide({
  id: 'dreamcast', name: 'Dreamcast', kind: 'console', maker: 'Sega', model: 'Sega Dreamcast. La source ne détaille pas les versions.', level: 'Moyen', time: NO_TIME,
  tools: ['Phillips 2', P00], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_BARE_WARNING, OLD_PLASTIC],
  steps: [
    st('modem', 'Retire le module du côté', 'Retourne la console, appuie sur le petit clip et écarte le module.', 'Reclipse le module du côté.'),
    st('vis', 'Dévisse le dessous', 'Retire les quatre vis noires. La quatrième était cachée par le module.', 'Remets les quatre vis noires.', { tool: 'Phillips 2', lots: [[4, 12, 'croix', 'Phillips 2', 'Dessous, dont 1 sous le module']] }),
    st('capot', 'Soulève le capot', 'Remets la console à l’endroit et soulève doucement le capot : des pièces peuvent bouger.', 'Repose le capot.', { warn: PSU_BARE_WARNING }),
    st('ventilo', 'Sors le ventilateur', 'Débranche le connecteur blanc de la carte des ports manettes. Retire les deux vis du support, puis les deux longues du ventilateur.', 'Revisse le ventilateur sur son support, repose l’ensemble avec ses deux vis courtes et rebranche-le.', { tool: P00, lots: [[2, 8.5, 'croix', P00, 'Support du ventilateur'], [2, 17.5, 'croix', P00, 'Ventilateur sur son support']] }),
  ],
  clean: [cleanFan, cleanInside, cleanShell], sources: [ifixit('ventilateur de la Dreamcast', 1590, 'Sega+Dreamcast+Fan+Replacement'), CLEAN_SOURCE],
});

export const saturn = guide({
  id: 'saturn', name: 'Saturn', kind: 'console', maker: 'Sega', model: 'Sega Saturn. La source ne détaille pas les versions. Ce guide s’arrête à l’ouverture, avant l’alimentation.', level: 'Facile', time: NO_TIME,
  tools: ['JIS 1', 'Outil d’ouverture en plastique', TWEEZERS], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, PSU_BARE_WARNING, OLD_PLASTIC, 'Retirer la pile peut effacer les sauvegardes internes. Tu peux la laisser en place.'],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retire les cinq vis noires. L’une peut être sous un autocollant.', 'Remets les cinq vis noires.', { tool: 'JIS 1', lots: [[5, 13.5, 'croix', 'JIS 1', 'Dessous, 1 parfois sous un autocollant']] }),
    st('capot', 'Ouvre la coque', 'Remets la console à l’endroit et soulève le capot le long de la fente. Si ça colle, aide-toi de l’outil.', 'Repose le capot sans forcer.', { warn: 'Ne force pas, la coque pourrait ne plus se refermer. ' + PSU_BARE_WARNING }),
  ],
  clean: [cleanInside, cleanShell], sources: [ifixit('alimentation de la Saturn', 128302, 'Sega+Saturn+Power+Supply+Replacement'), CLEAN_SOURCE],
});

export const megadrive = guide({
  id: 'mega-drive', name: 'Mega Drive', kind: 'console', maker: 'Sega', model: 'Mega Drive, appelée Genesis aux États-Unis. La source ne précise pas la version, la tienne peut varier.', level: 'Moyen', time: '10 min',
  tools: ['Phillips 1'], supplies: [AIR, BRUSH, CLOTH], warnings: [OFF_WARNING, OLD_PLASTIC],
  steps: [
    st('vis', 'Dévisse le dessous', 'Retourne la console et retire les six vis.', 'Remets les six vis du dessous.', { tool: 'Phillips 1', lots: [[6, null, 'croix', 'Phillips 1', 'Dessous']] }),
    st('capot', 'Soulève le capot', 'Remets la console à l’endroit et soulève doucement le capot.', 'Repose le capot sans pincer les fils.', { warn: 'Les fils du voyant relient encore le capot à la carte.' }),
    st('voyant', 'Débranche le voyant', 'Redresse les pattes du voyant et fais glisser les fils hors des broches. Note quelle couleur va sur quelle longueur de broche.', 'Remets chaque fil du voyant sur la bonne broche, d’après ta photo.'),
    st('carte', 'Sors la carte mère', 'Sépare la carte de la coque.', 'Repose la carte mère dans la coque.'),
  ],
  clean: [cleanInside, cleanShell], sources: [ifixit('coque de la Mega Drive', 3753, 'Sega+Genesis+Outer+Case+Replacement'), CLEAN_SOURCE],
});

export const others = [deckOled, deck, ally, dreamcast, saturn, megadrive];
