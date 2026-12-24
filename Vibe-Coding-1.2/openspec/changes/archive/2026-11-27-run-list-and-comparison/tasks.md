# Tasks

## 1. Backend

- [x] 1.1 Let `RunService` tell the state of a stored run. Verify: service tests for ended, active (also before it is published and while its results are being stored), interrupted by an earlier start and by a failed store.
- [x] 1.2 Add `RunReader` for a page of summaries, the recent runs and one run. Verify: tests with a real database for order, paging, the count of m ≠ 1.0, the difference in %, missing values, parameters as given, and a number of statements that does not grow with the number of runs.
- [x] 1.3 Add the three API requests. Verify: API tests for the answers, ordering, paging, the count of m ≠ 1.0, the difference in %, 400 for invalid paging, 404 for unknown and unreadable IDs, and states during and after a run.

## 2. Frontend

- [x] 2.1 Add the request service and the shared reloading. Verify: Karma tests for the requests, "not found", failures, which `run` messages reload, a newer request replacing an older, and no data of another key.
- [x] 2.2 Build the list view with pages. Verify: Karma tests for the columns, "—", the marks, selecting by link and row, pages, no runs, a page without runs and a failure with retry.
- [x] 2.3 Build the comparison view. Verify: Karma tests for three runs, the formats and signs, active and interrupted runs, one, two and no runs.
- [x] 2.4 Build the run view. Verify: Karma tests for the parameters in process order, the marks and "Run not found".
- [x] 2.5 Route the three views and remove the placeholder. Verify: the route tests pass for all views, including `/runs/:id`, and nothing refers to the placeholder.

## 3. Integration

- [x] 3.1 Add the browser test of PLAN.md's "Done when". Verify: `gradle testApp` passes; with four runs it checks the order of the list, opens a run and finds exactly the three newest in the comparison.
- [x] 3.2 Update the README for the three views and requests. Verify: each statement matches the application.
- [x] 3.3 Verify the whole. Verify: `gradle clean build` passes; the app started with `gradle bootRun` shows the three views with ended, active and interrupted runs, wide and narrow.

## 4. Verification fixes

- [x] 4.1 Reload the run views when a lost connection returns, also during a run. Verify: a Karma test that fails without the change.
- [x] 4.2 Keep the three runs of the comparison side by side at 360 px, and align its first heading. Verify: a browser check that fails without the change.

## Workflow follow-up

- Run the verification, fix what it finds, then sync the delta specs and archive the change.
