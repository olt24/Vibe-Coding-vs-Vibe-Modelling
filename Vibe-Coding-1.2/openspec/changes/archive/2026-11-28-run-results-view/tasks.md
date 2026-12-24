# Tasks

## 1. Backend

- [x] 1.1 Read the stored results and compute the figures from the packages in `RunReader`. Verify: tests that store real engine runs (AC-4 parameters, a stopped run) and require every result to equal the engine's; synthetic packages for completion and no completion; null without results; three queries for an ended run, one otherwise.
- [x] 1.2 Add the analysis per machine and `mostOverheated`. Verify: tests for one machine, ties in process order, no overheating, and zero total energy and packages.
- [x] 1.3 Give the results in `GET /api/runs/{id}`. Verify: API tests for the fields and values of an ended run, null for an active one, ties, no overheating and unknown IDs.
- [x] 1.4 Time the request for the largest run. Verify: a run of 525,600 packages is read with the right figures, with the time printed.

## 2. Frontend

- [x] 2.1 Show every result as text and the table per machine. Verify: Karma tests for each result and its format, "—", the table, one, tied and no overheating machines.
- [x] 2.2 Add the six charts. Verify: Karma tests for the values, names and axes of each, the series for T = 300 and 301 min and for a stopped run, and no redraw while nothing changes.
- [x] 2.3 Show active and interrupted runs and follow the end of a run. Verify: Karma tests for both notes, results appearing after the end without a reload of the page, and unchanged results keeping their charts.

## 3. Integration

- [x] 3.1 Add the browser test of PLAN.md's "Done when". Verify: `gradle testApp` passes; it opens a finished run, finds the six drawn charts and the table, watches an active run end, and `/runs/999999` shows "Run not found".
- [x] 3.2 Update the README for the results. Verify: each statement matches the application.
- [x] 3.3 Verify the whole. Verify: `gradle clean build` passes; in the app started with `gradle bootRun`, a run with the AC-4 parameters shows the figures of PLAN.md's "Done when" within the SRS tolerances, and screenshots, wide and narrow, show the charts.

## Workflow follow-up

- Run the verification, fix what it finds, then sync the delta specs and archive the change.

## 4. Verification fixes

- [x] 4.1 Axes of hours, minutes and counts show whole numbers also with few values, and no axis label is cut off at 1280 or 360 px; checked in the real browser and in unit tests that failed first
- [x] 4.2 At 360 px the table per machine shows all its figures without scrolling, with its headings apart and its table roles kept; checked in the real browser by tests that failed first
