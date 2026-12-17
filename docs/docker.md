# Docker

Le `Dockerfile` fabrique deux images différentes à partir de la même recette, grâce à un build en plusieurs étapes (*multi-stage*).

## Les étapes du Dockerfile

| Étape | Rôle |
|---|---|
| `base` | Part de `node:24-alpine`, copie `package.json` et `package-lock.json` |
| `development` | Installe toutes les dépendances, copie tout le projet et lance `npm run dev`, qui relance l'API à chaque modification |
| `production` | Installe seulement les dépendances de l'application (`--omit=dev`), copie seulement `src/` et lance `npm start` avec l'utilisateur `node` plutôt que `root` |

`CYPRESS_INSTALL_BINARY=0` évite de télécharger le navigateur de Cypress dans les images : les tests de bout en bout ne tournent pas dans les conteneurs.

Le fichier `.dockerignore` exclut `node_modules`, `.git`, `.github` et `.env` des images.

## Construire et lancer en local

Image de développement :

```bash
docker build --target development -t ci-cd-m1:development .
docker run --rm -p 3000:3000 ci-cd-m1:development
```

Image de production :

```bash
docker build --target production -t ci-cd-m1:production .
docker run --rm -p 3000:3000 ci-cd-m1:production
```

L'API répond alors sur http://localhost:3000, avec `environment` à `development` ou `production` selon l'image.

## Récupérer une image publiée sur GHCR

```bash
docker pull ghcr.io/william-rauwens-oliver/ci-cd-m1:dev
```

Les images sont construites par GitHub Actions pour les processeurs Intel/AMD (`linux/amd64`) et ARM (`linux/arm64`, les puces Apple). Docker choisit tout seul la bonne version :

```bash
docker run --rm -p 3000:3000 ghcr.io/william-rauwens-oliver/ci-cd-m1:dev
```
