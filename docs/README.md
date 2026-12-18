# Documentation du projet CI/CD M1

Ce projet met en place une pipeline CI/CD avec GitHub Actions autour d'une petite API Node.js : tests, image Docker publiée sur GHCR et notification Google Chat.

## Sommaire

1. [Le projet](projet.md) : l'objectif, l'organisation des fichiers et l'application
2. [Installation et lancement](installation.md) : installer, démarrer l'API et lancer les tests sur sa machine
3. [Les tests](tests.md) : les tests d'intégration et les tests de bout en bout
4. [Docker](docker.md) : les images de développement et de production
5. [La pipeline](pipeline.md) : ce que fait GitHub Actions à chaque push
6. [Kubernetes](kubernetes.md) : le déploiement de l'image sur un cluster Kubernetes local (bonus)
7. [Monitoring](monitoring.md) : la surveillance du cluster avec Prometheus et Grafana

## Avancement

| Étape du sujet | État |
|---|---|
| Récupération du code à chaque push sur `main` ou création d'un tag | Fait |
| Exécution des tests, arrêt si un test échoue | Fait |
| Build de l'image Docker, de développement ou de production | Fait |
| Push de l'image sur GHCR | Fait |
| Notification Google Chat | Fait |
| Déploiement Kubernetes (bonus) : deployment, service, ingress | Fait, sur un cluster local |
| Mise à jour automatique de l'image dans le cluster (bonus) | Non traité : GitHub ne peut pas joindre un cluster sur un Mac |

## Ajouts

| Ajout | État |
|---|---|
| Barrières de qualité : Gitleaks, ESLint, `npm audit` | Fait |
| Monitoring avec Prometheus et Grafana | Fait, sur le cluster local |
