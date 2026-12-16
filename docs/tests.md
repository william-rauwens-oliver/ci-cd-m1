# Les tests

Le projet a deux types de tests, lancés tous les deux par la pipeline.

## Tests d'intégration

- **Fichier :** `tests/app.test.js`
- **Outils :** le testeur intégré à Node.js (`node --test`) et Supertest
- **Commande :** `npm test`

Supertest envoie des requêtes directement à l'application exportée par `src/app.js`, sans démarrer de serveur.

| Test | Vérifie que |
|---|---|
| `GET / répond avec le message du projet` | `/` répond `200` avec le message `Projet CI/CD M1` |
| `une route inconnue répond 404` | `/absente` répond `404` |

## Tests de bout en bout

- **Fichier :** `cypress/e2e/api.cy.js`
- **Outil :** Cypress
- **Commande :** `npm run test:e2e`, avec le serveur démarré

Le vrai serveur est démarré, puis Cypress l'appelle par HTTP comme le ferait un client (`cy.request`). Ces tests vérifient donc toute la chaîne : le démarrage du serveur, l'écoute sur le port et les réponses.

| Test | Vérifie que |
|---|---|
| `GET / répond avec le message du projet` | `/` répond `200`, en JSON, avec le message `Projet CI/CD M1` |
| `une route inconnue répond 404` | `/absente` répond `404` |

### Configuration

Le fichier `cypress.config.js` définit :

| Option | Valeur | Rôle |
|---|---|---|
| `baseUrl` | `http://localhost:3000` | Adresse du serveur testé, remplaçable par la variable `CYPRESS_baseUrl` |
| `supportFile` | `false` | Pas de fichier de commandes partagées |
| `video` | `false` | Pas d'enregistrement vidéo |
| `screenshotOnRunFailure` | `false` | Pas de capture d'écran en cas d'échec, l'API n'ayant pas de page |

## Quand un test échoue

La commande se termine avec une erreur et affiche la valeur attendue et la valeur reçue. Dans la pipeline, cette erreur arrête la suite des jobs.

Pour le vérifier, il suffit de changer le message dans `src/app.js` puis de relancer les tests : ils échouent tous les deux sur le premier cas.
