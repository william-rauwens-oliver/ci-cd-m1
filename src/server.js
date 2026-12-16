/**
 * @file Point d'entrée de l'API : démarre le serveur HTTP.
 * Lancé par `npm start` ou `npm run dev`.
 */

import app from './app.js';

/**
 * Port d'écoute du serveur, lu dans la variable d'environnement `PORT`.
 * Vaut `3000` si elle n'est pas définie.
 *
 * @type {string|number}
 */
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Application démarrée sur le port ${port}`);
});
