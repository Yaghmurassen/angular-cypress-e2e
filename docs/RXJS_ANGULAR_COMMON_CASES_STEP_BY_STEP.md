# RxJS + Angular: Common Cases Step by Step

This guide assumes you are new to RxJS.

## Mental model first

Think of an Observable as a data stream over time.

- Promise: one value later.
- Observable: zero, one, or many values over time.

## Case 1: Basic HTTP request

Goal: fetch data once and display it.

1. Service returns `this.http.get(...)`.
2. Component subscribes.
3. On success, update UI state.
4. On error, show message.

Why: this is the 80 percent daily pattern.

## Case 2: Loading state done right

Goal: always turn loading off, success or error.

1. Set `loading = true` before request.
2. Use `finalize(() => loading = false)`.
3. Handle success and error separately.

Why: avoids stuck spinners.

## Case 3: Parallel requests

Goal: load multiple endpoints before rendering.

1. Use `forkJoin({ a: reqA$, b: reqB$ })`.
2. Wait for all to complete.
3. Merge data for view model.

Why: common dashboard pattern.

## Case 4: Search input with debounce

Goal: avoid API call on each keypress.

1. Listen to input stream.
2. `debounceTime(300)`.
3. `distinctUntilChanged()`.
4. `switchMap` to latest request.

Why: better UX and less backend load.

## Case 5: Cancel stale request

Goal: when user types quickly, only latest query matters.

1. Use `switchMap`.
2. Previous pending request is canceled.

Why: avoids race conditions and stale results.

## Case 6: Error fallback value

Goal: keep UI usable on backend failure.

1. Use `catchError`.
2. Return fallback value like `of([])`.
3. Also set user-facing error state if needed.

Why: resilient UI.

## Case 7: Retry transient errors

Goal: survive short network blips.

1. Use `retry({ count: 2, delay: 500 })`.
2. Stop retrying on permanent errors if needed.

Why: mobile and unstable networks are common.

## Case 8: Cleanup subscriptions

Goal: prevent memory leaks.

1. Prefer Angular async pipe in templates when possible.
2. In components, use modern Angular cleanup helpers.
3. Keep subscriptions scoped.

Why: leaks and duplicated side effects are expensive.

## Case 9: Combine UI state streams

Goal: derive view model from multiple sources.

1. Use `combineLatest` for state streams.
2. `map` to final view model.
3. Keep transformation pure.

Why: predictable reactive architecture.

## Case 10: Standard team pattern

1. Service handles API and RxJS pipelines.
2. Component orchestrates state and events.
3. Pure helpers transform data.
4. Unit tests validate helpers and service.
5. E2E validates user flow.

## Quick operator cheat sheet

- `map`: transform values.
- `filter`: keep matching values.
- `switchMap`: latest wins.
- `mergeMap`: run all.
- `concatMap`: queue one by one.
- `forkJoin`: wait all once.
- `catchError`: recover from error.
- `finalize`: always cleanup.
