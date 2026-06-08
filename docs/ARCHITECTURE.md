# Architecture Notes

## Why this structure

This app uses a simple and practical split:

- `core`: domain contracts, API service, and pure data utilities.
- `shared`: reusable UI pieces (atoms, molecules, organisms).
- `features`: page-level orchestration and business flow.

This keeps presentation, API access, and transformation logic separated.

## Data flow

1. Page container calls API service.
2. Responses are merged with `mapPostsWithAuthor`.
3. Search filtering is done in `filterPosts`.
4. Stats and ranking are built with pure functions.
5. Organisms display processed data.

## Angular patterns used

- Standalone components.
- `provideHttpClient()` in app config.
- Signals (`signal`, `computed`) for local reactive state.
- `forkJoin` for parallel REST calls.
- `finalize` for loading state cleanup.

## E2E-friendly patterns

- Dedicated `data-cy` selectors for stable tests.
- Error and empty states explicitly rendered.
- Stateless/pure transformation helpers.
