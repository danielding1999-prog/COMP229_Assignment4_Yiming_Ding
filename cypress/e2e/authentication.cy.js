describe('User authentication', () => {
  it('signs up, enforces user permissions, and signs out', () => {
    const email = `cypress-${Date.now()}@example.test`;
    const password = 'Cypress-e2e-password-123';
    const updatedName = 'Cypress E2E User';

    cy.visit('/signup');
    cy.get('input[autocomplete="name"]').type(updatedName);
    cy.get('input[autocomplete="email"]').type(email);
    cy.get('input[autocomplete="new-password"]').type(password);
    cy.contains('button', 'Sign up').click();

    cy.contains('[role="status"]', 'Account created. You can now sign in.')
      .should('be.visible');
    cy.location('pathname', { timeout: 5000 }).should('eq', '/signin');
    cy.contains('h1', 'Sign in').should('be.visible');

    cy.get('input[autocomplete="email"]').type(email);
    cy.get('input[autocomplete="current-password"]').type(password);
    cy.contains('button', 'Sign in').click();
    cy.contains(`${updatedName} (user)`).should('be.visible');

    cy.window().then((browserWindow) => {
      const token = browserWindow.localStorage.getItem('portfolio-token');
      expect(token).to.be.a('string').and.not.be.empty;

      cy.request({
        method: 'GET',
        url: '/api/users',
        failOnStatusCode: false,
        headers: { Authorization: `Bearer ${token}` }
      }).its('status').should('eq', 403);
    });

    cy.contains('button', 'Sign out').click();
    cy.contains('a', 'Sign in').should('be.visible');
    cy.request({
      method: 'GET',
      url: '/api/users',
      failOnStatusCode: false
    }).its('status').should('eq', 401);
  });
});
