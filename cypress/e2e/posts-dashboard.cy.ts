describe('Posts dashboard', () => {
  beforeEach(() => {
    // We stub backend calls in E2E to avoid flaky tests and ensure deterministic assertions.
    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as('getUsers');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsers', '@getPosts']);
  });

  it('loads data and renders table rows with computed stats', () => {
    // Validate user journey: data loaded, transformed and displayed.
    cy.get('[data-cy="posts-dashboard-page"]').should('be.visible');
    cy.get('[data-cy="post-row"]').should('have.length', 4);

    // Check stats generated from transformed front data.
    cy.get('[data-cy="stats-grid"]')
      .should('contain.text', 'Posts affiches')
      .and('contain.text', '4');
    cy.get('[data-cy="stats-grid"]')
      .should('contain.text', 'Auteurs affiches')
      .and('contain.text', '3');

    // Ranking is derived from grouped post author data.
    cy.get('[data-cy="top-authors"]').within(() => {
      cy.get('[data-cy="author-row"]').first().should('contain.text', 'Bret');
      cy.get('[data-cy="author-row"]')
        .first()
        .should('contain.text', '2 posts');
    });
  });

  it('filters rows through search input', () => {
    cy.get('[data-cy="search-input"]').type('cypress');

    // Search is done client-side on title, body and author fields.
    cy.get('[data-cy="post-row"]').should('have.length', 1);
    cy.get('[data-cy="posts-table"]').should(
      'contain.text',
      'Cypress network stubbing',
    );
  });

  it('shows an empty state when filter has no result', () => {
    cy.get('[data-cy="search-input"]').type('this-value-does-not-exist');

    cy.get('[data-cy="post-row"]').should('have.length', 0);
    cy.get('[data-cy="empty-state"]').should('contain.text', 'Aucun resultat');
  });

  it('handles API error state and supports manual refresh', () => {
    // Override the previous stubs to force a failure scenario on refresh.
    cy.intercept('GET', '**/users', { statusCode: 500, body: {} }).as(
      'usersError',
    );
    cy.intercept('GET', '**/posts', { statusCode: 500, body: {} }).as(
      'postsError',
    );

    cy.get('[data-cy="refresh-button"]').click();
    cy.wait(['@usersError', '@postsError']);

    cy.get('[data-cy="error-message"]').should('be.visible');
  });
});
