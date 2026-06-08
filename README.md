# Angular + Cypress E2E Lab

Small learning app to practice Angular best practices and end-to-end testing with Cypress.

## Goals

- Build a clean Angular app using a simple Atomic Design structure.
- Fetch data from a REST API (`jsonplaceholder.typicode.com`).
- Transform data in pure utility functions.
- Validate user flows and error states with deterministic Cypress E2E tests.

## Stack

- Angular 19 (standalone components)
- RxJS
- Cypress 15

## App Features

- Load users and posts from REST endpoints.
- Merge and map API data for the UI.
- Client-side search filter.
- Dashboard stats and author ranking.
- Error handling and manual refresh.

## Atomic Design Structure

- `src/app/shared/atoms`: tiny reusable building blocks (`search-input`, `stat-card`).
- `src/app/shared/molecules`: small composed UI (`posts-filter-bar`).
- `src/app/shared/organisms`: larger sections (`posts-table`, `top-authors`).
- `src/app/features/posts/pages`: page container and orchestration (`posts-dashboard-page`).
- `src/app/core`: API service, models, pure domain utils.

## Commands

Install dependencies:

```bash
npm install
```

Run app:

```bash
npm start
```

Run unit tests:

```bash
npm test
```

Open Cypress UI:

```bash
npm run cypress:open
```

Run headless E2E:

```bash
npm run e2e
```

Run headed E2E (Chrome):

```bash
npm run e2e:headed
```

## Learning Docs

- `docs/ARCHITECTURE.md`
- `docs/CYPRESS_TIPS.md`
- `docs/TEST_PLAN.md`
- `docs/TRAINING_ROADMAP.md`
- `docs/ANGULAR_CYPRESS_FAST_TRACK.md`
- `docs/OBSERVABLES_ESSENTIALS.md`
- `docs/BOOTSTRAP_APPLICATION_EXPLAINED.md`
- `docs/RXJS_ANGULAR_COMMON_CASES_STEP_BY_STEP.md`
- `docs/CYPRESS_E2E_COMMON_CASES_STEP_BY_STEP.md`
