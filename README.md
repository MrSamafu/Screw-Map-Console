# Screw Map Console

Application mobile de tutos pas à pas pour démonter, nettoyer et remonter ses consoles de jeux et ses manettes, sans jamais perdre la place d'une vis.

Android d'abord, iPhone ensuite, avec le même code (Expo / React Native, TypeScript). L'app fonctionne hors connexion et tout reste sur le téléphone.

## Ce que fait l'app

- **Démontage** étape par étape, avec les outils, les mises en garde et chaque vis à cocher.
- **Plateau à vis** : chaque lot de vis a une lettre (A, B, C…), dessiné à peu près à taille réelle.
- **Photo de repère** : on photographie l'étape et on touche chaque vis pour marquer sa place.
- **Nettoyage**, puis **remontage** dans l'ordre inverse. L'app signale les vis cochées à la sortie et pas encore remises.

## Appareils

64 guides :

- **Consoles de salon** : Xbox Series X, Xbox Series S, Xbox One X, Xbox One S, Xbox One, Xbox 360 S, Xbox 360, Xbox (première), Wii U, Wii, GameCube, Nintendo 64, Super Nintendo, NES, Dreamcast, Saturn, Mega Drive, PlayStation 5, PlayStation 5 Pro, PlayStation 5 Slim, PlayStation 4, PlayStation 4 Pro, PlayStation 4 Slim, PlayStation 3 Super Slim, PlayStation 3 Slim, PlayStation 3, PlayStation 2 Slim, PlayStation 2, PlayStation.
- **Consoles portables** : ROG Ally, Nintendo Switch 2, Nintendo Switch, Nintendo Switch OLED, Nintendo Switch Lite, New Nintendo 3DS XL, Nintendo 3DS, Nintendo DS Lite, Game Boy Advance SP, Game Boy Advance, Game Boy Color, Game Boy Pocket, Game Boy, PS Vita Slim, PS Vita, PSP 3000, Steam Deck OLED, Steam Deck LCD.
- **Manettes** : Manette Xbox Series, Manette Xbox One, Manette Xbox 360, Joy-Con gauche, Joy-Con 2 gauche, Joy-Con droit, Manette Switch Pro, Wii U GamePad, Télécommande Wii, Manette GameCube, Manette Nintendo 64, Manette Super Nintendo, DualSense (PS5), DualShock 4 (deuxième version), DualShock 4 (première version), DualShock 3 (PS3), DualShock 2 (PS2).

Certains guides s’arrêtent avant le démontage complet, quand la source s’arrête là ou que la suite est risquée. C’est écrit au début du guide.

## Lancer l'app

```sh
npm install
npm start
```

Puis scanne le code avec Expo Go, ou appuie sur `a` si un émulateur Android est ouvert.

```sh
npm run typecheck
npm test
```

Un APK Android est aussi fabriqué à chaque envoi sur `main` : onglet **Actions**, dernière exécution de « APK Android », section **Artifacts**.

## Ajouter un appareil

1. Ajoute un `Guide` dans `src/data/` (le format est décrit dans `src/data/types.ts`) et dans la liste de `src/data/index.ts`.
2. Ajoute le nombre total de vis dans `tests/guides.test.ts`, recompté à la main depuis la source.

Les schémas animés sont dans `src/illustrations/`, indexés par « idDuGuide/idDeLÉtape ». Les images sont des rendus 3D originaux : les modèles sont dans `tools/schemas/models/` et `node tools/schemas/build.js` refabrique `assets/etapes/` et les fichiers `*.gen.ts` (il faut `three` et `playwright` dans `NODE_PATH`, en dehors des dépendances de l'app). On n'y place une vis que si la source donne sa zone, dans son texte ou sur ses photos ; les autres s'affichent à part, avec la mention « place non précisée ». Une étape sans modèle montre seulement le geste, sur un objet neutre.

Chaque étape et chaque longueur de vis doivent venir d'une source citée dans `sources`. Si la source ne donne pas une information, on l'écrit au lieu de la deviner. Les textes sont rédigés pour l'app et aucune photo d'iFixit n'est reprise : leurs guides sont sous licence non commerciale.
