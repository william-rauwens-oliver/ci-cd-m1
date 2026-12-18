# Le projet

## Objectif

Automatiser le chemin entre le code et sa livraison : à chaque envoi sur GitHub, la pipeline récupère le code, vérifie avec des tests que l'application fonctionne, construit une image Docker, la publie sur GHCR et prévient l'équipe sur Google Chat.

L'application est volontairement très simple : c'est la pipeline qui est au centre du projet.

## Organisation des fichiers

```
ci-cd-m1/
├── .github/workflows/ci-cd.yml   La pipeline GitHub Actions
├── src/
│   ├── app.js                    L'application Express et ses routes
│   └── server.js                 Le démarrage du serveur
├── tests/
│   └── app.test.js               Les tests d'intégration
├── cypress/
│   └── e2e/api.cy.js             Les tests de bout en bout
├── cypress.config.js             La configuration de Cypress
├── eslint.config.js              La configuration d'ESLint
├── Dockerfile                    La recette des images de développement et de production
├── .dockerignore                 Les fichiers exclus des images
├── k8s/                          Les fichiers de déploiement Kubernetes
│   └── monitoring/values.yaml    Les réglages de Prometheus et Grafana
├── docs/                         Cette documentation
├── package.json                  Les dépendances et les commandes npm
└── package-lock.json             Les versions exactes des dépendances
```

## L'application

C'est une API écrite avec [Express](https://expressjs.com/).

| Route | Réponse |
|---|---|
| `GET /` | `200` avec `{ "message": "Projet CI/CD M1", "environment": "development" }` |
| Toute autre route | `404` |

Le champ `environment` reprend la variable d'environnement `NODE_ENV`, ou vaut `development` si elle n'est pas définie.

### Pourquoi deux fichiers

- `src/app.js` crée l'application et ses routes, puis l'exporte.
- `src/server.js` importe l'application et la fait écouter sur un port.

Les tests importent seulement `app.js` : ils interrogent l'application sans ouvrir de vrai port, ce qui les rend plus rapides et plus simples.

## Variables d'environnement

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `PORT` | Port d'écoute du serveur | `3000` |
| `NODE_ENV` | Environnement affiché par l'API | `development` |

## Dépendances

| Paquet | Type | Rôle |
|---|---|---|
| `express` | Application | Le serveur web |
| `supertest` | Développement | Envoie des requêtes à l'application pendant les tests d'intégration |
| `cypress` | Développement | Lance les tests de bout en bout |
| `eslint` | Développement | Analyse le code |
| `@eslint/js` | Développement | Les règles recommandées d'ESLint |
| `globals` | Développement | Les variables globales de Node.js et de Cypress, connues d'ESLint |
