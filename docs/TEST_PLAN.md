# E2E Test Plan

## Covered scenarios

1. Initial load:

- API calls succeed.
- Table rows are rendered.
- Stats and ranking are correct.

2. Filtering:

- Search updates visible table rows.
- Filter can produce one or many results.

3. Empty state:

- No match shows dedicated empty message.

4. Error state:

- API failures show explicit error message.
- Manual refresh path is tested.

## Why this plan is useful

- It validates the critical user journey.
- It verifies both data transformation and UI rendering.
- It creates a robust baseline before adding advanced flows.

## Suggested additional tests

- Mobile viewport behavior.
- Accessibility checks (focus, labels, keyboard nav).
- Retry strategy after transient API errors.
