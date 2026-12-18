# Monitoring

Le monitoring montre en direct comment se portent l'application et le cluster : mémoire, processeur, redémarrages des pods. Il est installé dans le cluster local décrit dans [Kubernetes](kubernetes.md).

## Les outils

| Outil | Rôle |
|---|---|
| **Prometheus** | Récupère les chiffres du cluster toutes les 30 secondes et les garde 1 jour |
| **Grafana** | Affiche ces chiffres dans des tableaux de bord |
| **kube-state-metrics** | Donne l'état des objets Kubernetes : pods, redémarrages, copies prêtes |
| **node-exporter** | Donne la mémoire, le processeur et le disque de chaque nœud |

```
Pods et nœuds ──→ Prometheus (récupère et stocke) ──→ Grafana (affiche)
```

Ils sont installés ensemble avec le paquet Helm `kube-prometheus-stack`, dans l'espace de noms `monitoring`.

## Les réglages

Ils sont dans `k8s/monitoring/values.yaml`.

| Réglage | Rôle |
|---|---|
| `alertmanager.enabled: false` | Pas d'envoi d'alertes : les notifications passent déjà par Google Chat pour la pipeline |
| `kubeControllerManager`, `kubeScheduler`, `kubeProxy`, `kubeEtcd` désactivés | k3s ne rend pas ces composants accessibles : sans ça, Prometheus les signalerait en erreur |
| `retention: 1d` | Les chiffres sont gardés 1 jour, pour ne pas remplir le disque |
| `resources` | Réserve et limite la mémoire de Prometheus |
| `grafana.ingress` | Rend Grafana accessible sur `http://grafana.localhost:8081`, par Traefik |

## Installer

Helm installe des applications complètes dans Kubernetes.

```bash
brew install helm
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm upgrade --install monitoring prometheus-community/kube-prometheus-stack --version 96.8.1 --namespace monitoring --create-namespace -f k8s/monitoring/values.yaml --wait
```

Vérifier :

```bash
kubectl -n monitoring get pods
```

## Ouvrir Grafana

Adresse : http://grafana.localhost:8081

L'utilisateur est `admin`. Le mot de passe est créé au hasard à l'installation et gardé dans le cluster. Pour l'afficher :

```bash
kubectl -n monitoring get secret monitoring-grafana -o jsonpath='{.data.admin-password}' | base64 -d; echo
```

## Les tableaux de bord utiles

Ils se trouvent dans **Dashboards**.

| Tableau de bord | Ce qu'il montre |
|---|---|
| **Kubernetes / Compute Resources / Namespace (Pods)**, espace de noms `default` | Le processeur et la mémoire de chaque copie de l'application |
| **Kubernetes / Compute Resources / Cluster** | La consommation de tout le cluster |
| **Node Exporter / Nodes** | La mémoire, le processeur et le disque de chaque nœud |

Pour voir les redémarrages des pods de l'application, dans **Explore**, avec la source Prometheus :

```
kube_pod_container_status_restarts_total{namespace="default"}
```

## Désinstaller

```bash
helm uninstall monitoring -n monitoring
kubectl delete namespace monitoring
```
