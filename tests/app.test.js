/**
 * @file Tests d'intégration de l'API.
 * Supertest envoie des requêtes directement à l'application, sans démarrer
 * de serveur. Lancés par `npm test` avec le testeur intégré à Node.js.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import request from 'supertest';
import app from '../src/app.js';

test('GET / répond avec le message du projet', async () => {
  const response = await request(app).get('/');

  assert.equal(response.status, 200);
  assert.equal(response.body.message, 'Projet CI/CD M1');
});

test('une route inconnue répond 404', async () => {
  const response = await request(app).get('/absente');

  assert.equal(response.status, 404);
});
