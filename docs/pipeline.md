# La pipeline

La pipeline est définie dans `.github/workflows/ci-cd.yml` et tourne sur GitHub Actions.

## Déclenchement

Elle démarre automatiquement :

- à chaque push sur la branche `main` ;
- à chaque création d'un tag git, quel que soit son nom.

## Jobs

```
gitleaks ─┐
lint ─────┼──→ test ──→ e2e ──→ build-push
audit ────┘
        tous ──────────────────────────────→ notify (toujours)
```

- `gitleaks`, `lint` et `audit` sont les vérifications rapides : elles tournent en même temps, au début.
- `test` attend qu'elles aient toutes réussi.
- `e2e` attend que `test` ait réussi.
- `build-push` attend que tous les jobs précédents aient réussi : si une vérification ou un test échoue, aucune image n'est construite ni publiée.
- `notify` attend tous les autres et s'exécute toujours (`if: always()`), en cas de succès comme d'échec.

Chaque job tourne sur une machine Linux fournie par GitHub (`ubuntu-latest`) avec le moins de droits possible : lire le code, plus publier des packages pour `build-push` et lire les exécutions pour `notify`.

## Les barrières de qualité

Chaque barrière arrête la pipeline si sa condition n'est pas remplie.

| Job | Outil | Bloque la pipeline si… |
|---|---|---|
| `gitleaks` | [Gitleaks](https://github.com/gitleaks/gitleaks) | Un secret (mot de passe, clé, token, webhook) se trouve dans le code ou dans l'historique git |
| `lint` | [ESLint](https://eslint.org/) | Le code contient une erreur probable, comme une variable inconnue ou inutilisée |
| `audit` | `npm audit` | Une dépendance a une faille de sécurité connue de gravité haute ou critique |
| `test` | Testeur de Node.js | Un test d'intégration échoue |
| `e2e` | Cypress | Un test de bout en bout échoue |

### Job `gitleaks`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code et de tout l'historique | `actions/checkout` avec `fetch-depth: 0` | Copie le dépôt avec tous ses commits, pas seulement le dernier |
| Recherche de secrets | `docker run … ghcr.io/gitleaks/gitleaks git …` | Parcourt tous les commits. `--redact` masque les secrets trouvés dans les logs. |

### Job `lint`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code | `actions/checkout` | Copie le dépôt sur la machine |
| Installation des dépendances | `npm ci` | Installe ESLint et ses réglages |
| Analyse du code avec ESLint | `npm run lint` | Applique les règles de `eslint.config.js` à tout le projet |

### Job `audit`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code | `actions/checkout` | Copie le dépôt sur la machine |
| Recherche de failles dans les dépendances | `npm audit --audit-level=high` | Compare les versions de `package-lock.json` à la base des failles connues. Une faille faible ou moyenne est affichée sans bloquer. |

### Job `test`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code | `actions/checkout` | Copie le dépôt sur la machine |
| Installation des dépendances | `npm ci` | Installe les versions exactes de `package-lock.json` |
| Exécution des tests | `npm test` | Lance les tests d'intégration |

### Job `e2e`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code | `actions/checkout` | Copie le dépôt sur la machine |
| Exécution des tests de bout en bout | `cypress-io/github-action` | Installe les dépendances, démarre le serveur avec `npm start`, attend qu'il réponde sur `http://localhost:3000`, puis lance Cypress |

### Job `build-push`

| Étape | Commande | Rôle |
|---|---|---|
| Récupération du code | `actions/checkout` | Copie le dépôt sur la machine |
| Émulation des processeurs ARM | `docker/setup-qemu-action` | Permet à la machine Intel de GitHub de construire aussi pour les processeurs ARM |
| Préparation de Buildx | `docker/setup-buildx-action` | Installe Buildx, qui construit une image pour plusieurs processeurs |
| Build de l'image Docker | `docker buildx build --platform linux/amd64,linux/arm64 --target …` | Construit l'image de développement ou de production, pour les processeurs Intel/AMD et ARM (puces Apple) |
| Connexion à GHCR | `docker login ghcr.io` | Se connecte au registre avec le `GITHUB_TOKEN` fourni par GitHub |
| Push de l'image Docker | `docker buildx build --push …` | Publie l'image sur GHCR, en reprenant le build précédent depuis le cache |

L'image construite dépend de ce qui a lancé la pipeline :

| Déclencheur | Cible du Dockerfile | Image publiée |
|---|---|---|
| Push sur `main` | `development` | `ghcr.io/william-rauwens-oliver/ci-cd-m1:dev` |
| Tag git, par exemple `v1.0.0` | `production` | `ghcr.io/william-rauwens-oliver/ci-cd-m1:v1.0.0` |

L'étiquette `org.opencontainers.image.source` relie l'image au dépôt : elle apparaît dans la section **Packages** du dépôt.

### Job `notify`

Il envoie un message dans un espace Google Chat après chaque exécution. Le message contient :

- le statut : succès ou échec ;
- la branche ou le tag ;
- le commit (identifiant court et message) et son auteur ;
- le lien vers l'exécution sur GitHub ;
- en cas d'échec, le job et l'étape en cause, avec les 30 lignes de logs qui précèdent l'erreur.

Pour trouver la raison de l'échec, le job lit la liste des jobs de l'exécution grâce à l'API GitHub, puis télécharge les logs du job en échec.

#### Configuration

Le message part vers l'adresse d'un webhook Google Chat, gardée dans le secret `GOOGLE_CHAT_WEBHOOK` du dépôt :

1. Dans l'espace Google Chat : **Applications et intégrations**, puis **Webhooks**, et copier l'adresse.
2. L'enregistrer comme secret du dépôt :

```bash
gh secret set GOOGLE_CHAT_WEBHOOK -R william-rauwens-oliver/ci-cd-m1
```

Sans ce secret, le job `notify` échoue et la pipeline s'affiche en rouge, même si les tests et l'image ont réussi.

## Résultat

- Si toutes les étapes réussissent, la pipeline est **verte**.
- Si une étape échoue, la pipeline s'arrête et passe au **rouge**.

Le résultat de chaque exécution est visible dans l'onglet **Actions** du dépôt : https://github.com/william-rauwens-oliver/ci-cd-m1/actions
