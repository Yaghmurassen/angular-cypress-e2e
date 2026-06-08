# Cypress E2E: Common Cases Step by Step

E2E means validating full user behavior in a real browser.

## Core strategy

1. Target critical user journeys.
2. Use stable selectors (`data-cy`).
3. Stub network when determinism matters.
4. Assert visible behavior, not internals.

## Case 1: Happy path

1. Open page.
2. Wait for API aliases.
3. Verify key UI is visible.
4. Verify primary data is rendered.

## Case 2: Filter/search flow

1. Type in search input.
2. Assert row count changes.
3. Assert filtered content.

## Case 3: Empty state

1. Type impossible query.
2. Verify no rows.
3. Verify dedicated empty message.

## Case 4: Error state

1. Stub API with 500.
2. Trigger action.
3. Verify error message and recoverability.

## Case 5: Loading state

1. Delay network response.
2. Assert loading indicator appears.
3. Assert it disappears when data arrives.

## Case 6: Refresh behavior

1. Click refresh action.
2. Verify network is called again.
3. Verify UI updates consistently.

## Case 7: Data fallback behavior

1. Stub incomplete backend data.
2. Verify graceful fallback text.

## Case 8: Case-insensitive search

1. Search with uppercase.
2. Assert lowercase content still matches.

## Case 9: Clear search restore

1. Filter list.
2. Clear input.
3. Verify original dataset returns.

## Case 10: Cross-browser smoke

1. Run same core suite in Chrome and Electron.
2. Keep assertions behavior-oriented.

## Anti-patterns to avoid

- Hard waits like `cy.wait(1000)`.
- Selecting by CSS classes likely to change.
- Testing implementation details.
- One giant scenario instead of focused tests.

## Suggested suite split

- `smoke.cy.ts`: must-pass critical path.
- `regression.cy.ts`: richer behaviors.
- `error-handling.cy.ts`: resilience.
