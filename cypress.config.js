/**
 * @file Configuration de Cypress pour les tests de bout en bout.
 * L'adresse du serveur testé peut être remplacée par la variable
 * d'environnement `CYPRESS_baseUrl`.
 */

import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    supportFile: false,
    video: false,
    screenshotOnRunFailure: false,
  },
});
