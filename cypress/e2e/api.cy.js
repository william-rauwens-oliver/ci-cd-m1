/**
 * @file Tests de bout en bout de l'API.
 * Le serveur doit déjà tourner : Cypress l'appelle par HTTP comme un vrai
 * client. Lancés par `npm run test:e2e`.
 */

describe('API de bout en bout', () => {
  it('GET / répond avec le message du projet', () => {
    cy.request('/').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.headers['content-type']).to.include('application/json');
      expect(response.body.message).to.eq('Projet CI/CD M1');
    });
  });

  it('une route inconnue répond 404', () => {
    cy.request({ url: '/absente', failOnStatusCode: false }).its('status').should('eq', 404);
  });
});
