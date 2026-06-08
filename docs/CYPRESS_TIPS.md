# Cypress Tips and Best Practices

## Core principles

- Prefer `data-cy` selectors over CSS class selectors.
- Keep tests deterministic with `cy.intercept` stubs.
- Assert behavior, not implementation details.
- Cover success, empty, and error states.

## Useful patterns in this project

- Use aliases for network calls:

```ts
cy.intercept("GET", "**/posts", { fixture: "posts.json" }).as("getPosts");
cy.wait("@getPosts");
```

- Scope assertions with `within`:

```ts
cy.get('[data-cy="top-authors"]').within(() => {
  cy.get('[data-cy="author-row"]').should("have.length.at.least", 1);
});
```

- Validate transformation outputs through visible UI values.

## Test anti-patterns to avoid

- Hard waiting (`cy.wait(1000)`) instead of waiting for alias/events.
- Over-coupling tests to fragile DOM structure.
- Relying only on happy-path assertions.

## Next steps for progression

- Add custom Cypress commands in `cypress/support`.
- Add contract tests for API shape.
- Add visual regression checks if needed.
