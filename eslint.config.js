/**
 * @file Configuration d'ESLint, lancé par `npm run lint`.
 * Les règles recommandées s'appliquent à tout le projet, avec les variables
 * globales de Node.js, et celles de Cypress pour les tests de bout en bout.
 */

import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ['cypress/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.mocha,
        cy: 'readonly',
        Cypress: 'readonly',
        expect: 'readonly',
      },
    },
  },
];
