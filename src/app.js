/**
 * @file Application Express de l'API CI/CD M1.
 * L'application est créée ici sans écouter de port, pour que les tests
 * puissent l'utiliser directement. Le démarrage se fait dans `server.js`.
 */

import express from 'express';

/**
 * Corps de la réponse de la route `GET /`.
 *
 * @typedef {object} HomeResponse
 * @property {string} message Nom du projet, toujours `Projet CI/CD M1`.
 * @property {string} environment Valeur de `NODE_ENV`, ou `development` si elle n'est pas définie.
 */

/**
 * Application Express. Toute route non déclarée répond `404`.
 *
 * @type {import('express').Express}
 */
const app = express();

/**
 * `GET /` : renvoie le nom du projet et l'environnement d'exécution.
 *
 * @param {import('express').Request} req Requête reçue.
 * @param {import('express').Response<HomeResponse>} res Réponse JSON avec le statut `200`.
 * @returns {void}
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Projet CI/CD M1',
    environment: process.env.NODE_ENV || 'development',
  });
});

export default app;
