# Kubernetes

Le bonus du sujet demande de déployer l'image sur Kubernetes. L'école ne fournit pas de cluster : le déploiement se fait donc sur un cluster local, sur le Mac.

## Le cluster

Le cluster est créé avec **k3d**, qui fait tourner **k3s** (une version légère et certifiée de Kubernetes) dans des conteneurs Docker. k3s fournit d'office **Traefik**, qui fait fonctionner l'Ingress.

```bash
brew install k3d
k3d cluster create ci-cd-m1 --agents 1 -p "8081:80@loadbalancer"
```

| Option | Rôle |
|---|---|
| `--agents 1` | Ajoute un deuxième nœud, pour répartir les copies de l'application |
| `-p "8081:80@loadbalancer"` | Le port 8081 du Mac mène à l'Ingress du cluster |

## Les fichiers

Ils sont dans le dossier `k8s/`.

| Fichier | Objet Kubernetes | Rôle |
|---|---|---|
| `deployment.yaml` | Deployment | Lance 2 copies de l'image `ghcr.io/william-rauwens-oliver/ci-cd-m1:v1.0.2` et les relance si elles s'arrêtent |
| `service.yaml` | Service | Donne une adresse fixe dans le cluster aux 2 copies et répartit les requêtes entre elles |
| `ingress.yaml` | Ingress | Rend l'application accessible depuis l'extérieur du cluster, à l'adresse `http://ci-cd-m1.localhost:8081` |

Il n'y a pas de stockage : l'application ne garde aucune donnée.

### Le Deployment en détail

| Réglage | Rôle |
|---|---|
| `replicas: 2` | Deux copies : si l'une tombe, l'autre répond |
| `runAsNonRoot` et `runAsUser: 1000` | Le conteneur tourne avec l'utilisateur `node`, jamais en administrateur |
| `readinessProbe` | Kubernetes n'envoie des requêtes à une copie qu'une fois que `/` répond |
| `livenessProbe` | Kubernetes relance une copie qui ne répond plus |
| `resources` | Réserve et limite le processeur et la mémoire de chaque copie |

## Déployer

```bash
kubectl apply -f k8s/
kubectl rollout status deployment/ci-cd-m1
```

Vérifier :

```bash
kubectl get pods,svc,ingress
curl http://ci-cd-m1.localhost:8081/
```

La réponse attendue est `{"message":"Projet CI/CD M1","environment":"production"}`.

## Passer à une nouvelle version

Après un nouveau tag, la pipeline publie une nouvelle image. Pour la déployer, il faut changer l'image du Deployment, par exemple pour `v1.0.3` :

```bash
kubectl set image deployment/ci-cd-m1 api=ghcr.io/william-rauwens-oliver/ci-cd-m1:v1.0.3
```

Kubernetes remplace alors les copies une par une, sans couper l'application.

Cette étape n'est pas faite par la pipeline : les machines de GitHub ne peuvent pas joindre un cluster qui tourne sur un Mac. Il faudrait pour cela un cluster accessible depuis Internet.

## Surveiller

Prometheus et Grafana surveillent le cluster : voir [Monitoring](monitoring.md).

## Arrêter et supprimer

```bash
k3d cluster stop ci-cd-m1
k3d cluster start ci-cd-m1
k3d cluster delete ci-cd-m1
```
