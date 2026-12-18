# Installation et lancement

## Prérequis

- Node.js 24 ou plus récent
- npm

## Installer

```bash
git clone https://github.com/william-rauwens-oliver/ci-cd-m1.git
cd ci-cd-m1
npm install
```

## Démarrer l'API

```bash
npm start
```

L'API répond sur http://localhost:3000.

Pour qu'elle redémarre toute seule à chaque modification du code :

```bash
npm run dev
```

Pour changer de port :

```bash
PORT=3100 npm start
```

## Lancer les tests

Tests d'intégration :

```bash
npm test
```

Tests de bout en bout : il faut d'abord démarrer le serveur dans un premier terminal.

```bash
npm start
```

Puis lancer Cypress dans un deuxième terminal :

```bash
npm run test:e2e
```

Si le serveur tourne sur un autre port que 3000, indiquer son adresse à Cypress :

```bash
CYPRESS_baseUrl=http://localhost:3100 npm run test:e2e
```

Voir [Les tests](tests.md) pour le détail.

## Lancer les vérifications de la pipeline

Analyse du code avec ESLint :

```bash
npm run lint
```

Recherche de failles dans les dépendances :

```bash
npm audit --audit-level=high
```

## Commandes npm

| Commande | Rôle |
|---|---|
| `npm start` | Démarre l'API |
| `npm run dev` | Démarre l'API et la relance à chaque modification |
| `npm run lint` | Analyse le code avec ESLint |
| `npm test` | Lance les tests d'intégration |
| `npm run test:e2e` | Lance les tests de bout en bout (le serveur doit tourner) |

## Lancer avec Docker

Voir [Docker](docker.md).

## Problème fréquent

Si `npm start` ne démarre pas ou si les tests de bout en bout reçoivent une réponse inattendue, le port 3000 est peut-être déjà utilisé par une autre application. Pour le vérifier :

```bash
lsof -nP -iTCP:3000 -sTCP:LISTEN
```

Il suffit alors de démarrer l'API sur un autre port, comme indiqué plus haut.
