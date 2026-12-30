# Screw Map Console

Application mobile de tutos pas à pas pour démonter, nettoyer et remonter ses consoles de jeux et ses manettes, sans jamais perdre la place d'une vis.

Android d'abord, iPhone ensuite, avec le même code (Expo / React Native, TypeScript). L'app fonctionne hors connexion et tout reste sur le téléphone.

## Ce que fait l'app

- **Démontage** étape par étape, avec les outils, les mises en garde et chaque vis à cocher.
- **Plateau à vis** : chaque lot de vis a une lettre (A, B, C…), dessiné à peu près à taille réelle.
- **Photo de repère** : on photographie l'étape et on touche chaque vis pour marquer sa place.
- **Nettoyage**, puis **remontage** dans l'ordre inverse. L'app signale les vis cochées à la sortie et pas encore remises.

## Appareils

PlayStation 5, PlayStation 4, Nintendo Switch, Xbox Series X, Xbox Series S, DualSense, Joy-Con gauche, manette Xbox Series (modèle 1914).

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

Les schémas animés sont dans `src/illustrations/`, indexés par « idDuGuide/idDeLÉtape ». Ce sont des dessins originaux. On n'y place une vis que si la source donne sa zone, dans son texte ou sur ses photos ; les autres s'affichent à part, avec la mention « place non précisée ». Une étape sans dessin montre seulement le geste.

Chaque étape et chaque longueur de vis doivent venir d'une source citée dans `sources`. Si la source ne donne pas une information, on l'écrit au lieu de la deviner. Les textes sont rédigés pour l'app et aucune photo d'iFixit n'est reprise : leurs guides sont sous licence non commerciale.
