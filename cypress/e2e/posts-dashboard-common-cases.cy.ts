describe('Posts dashboard common cases', () => {
  it('shows loading state while API is pending', () => {
    cy.intercept('GET', '**/users', {
      fixture: 'users.json',
      delay: 700,
    }).as('getUsersSlow');

    cy.intercept('GET', '**/posts', {
      fixture: 'posts.json',
      delay: 700,
    }).as('getPostsSlow');

    cy.visit('/');

    cy.get('[data-cy="loading-state"]').should('be.visible');
    cy.wait(['@getUsersSlow', '@getPostsSlow']);
    cy.get('[data-cy="loading-state"]').should('not.exist');
    cy.get('[data-cy="post-row"]').should('have.length', 4);
  });

  it('supports case-insensitive search', () => {
    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as('getUsers');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsers', '@getPosts']);

    cy.get('[data-cy="search-input"]').type('BRET');
    cy.get('[data-cy="post-row"]').should('have.length', 2);
  });

  it('restores full table when search is cleared', () => {
    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as('getUsers');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsers', '@getPosts']);

    cy.get('[data-cy="search-input"]').type('cypress');
    cy.get('[data-cy="post-row"]').should('have.length', 1);

    cy.get('[data-cy="search-input"]').clear();
    cy.get('[data-cy="post-row"]').should('have.length', 4);
  });

  it('maps unknown users to fallback values', () => {
    cy.intercept('GET', '**/users', { body: [] }).as('getUsersEmpty');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsersEmpty', '@getPosts']);

    cy.get('[data-cy="posts-table"]').should('contain.text', 'unknown');
  });

  it('keeps app usable after a successful manual refresh', () => {
    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as('getUsers');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsers', '@getPosts']);

    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as(
      'getUsersRefresh',
    );
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as(
      'getPostsRefresh',
    );

    cy.get('[data-cy="refresh-button"]').click();
    cy.wait(['@getUsersRefresh', '@getPostsRefresh']);

    cy.get('[data-cy="error-message"]').should('not.exist');
    cy.get('[data-cy="post-row"]').should('have.length', 4);
  });

  it('recovers from an API error after a second refresh', () => {
    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as('getUsers');
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as('getPosts');

    cy.visit('/');
    cy.wait(['@getUsers', '@getPosts']);

    cy.intercept(
      { method: 'GET', url: '**/users', times: 1 },
      { statusCode: 500, body: {} },
    ).as('usersErrorOnce');
    cy.intercept(
      { method: 'GET', url: '**/posts', times: 1 },
      { statusCode: 500, body: {} },
    ).as('postsErrorOnce');

    cy.get('[data-cy="refresh-button"]').click();
    cy.wait(['@usersErrorOnce', '@postsErrorOnce']);
    cy.get('[data-cy="error-message"]').should('be.visible');

    cy.intercept('GET', '**/users', { fixture: 'users.json' }).as(
      'usersOkAgain',
    );
    cy.intercept('GET', '**/posts', { fixture: 'posts.json' }).as(
      'postsOkAgain',
    );

    cy.get('[data-cy="refresh-button"]').click();
    cy.wait(['@usersOkAgain', '@postsOkAgain']);

    cy.get('[data-cy="error-message"]').should('not.exist');
    cy.get('[data-cy="post-row"]').should('have.length', 4);
  });
});
