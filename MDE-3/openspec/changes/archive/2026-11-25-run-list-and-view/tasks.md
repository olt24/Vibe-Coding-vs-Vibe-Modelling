# Tasks

## 1. Spike and helpers

- [x] 1.1 Create minimal `RunView.gui` and `RunList.gui` and sync the GUI; read the generated TOP classes and routing for the `SimulationRun` page parameter (route format, loading by ID, behaviour for an unknown ID) and for the list parameter, and record the findings in `design.md`; verify the sync succeeds and the findings are recorded
- [x] 1.2 Implement `RunFormat` (summary, duration, start time, parameter and result lines, per-machine lines in process order, energy per package) and the window helper (descending sort of IDs, cached, window size) with JVM tests; verify the tests cover "1 machines with m ≠ 1.0", rounding of m, 0 packages, process order of the machine results, window sizes and "Show more"

## 2. Pages

- [x] 2.1 Build `RunList` (rows with route link, "Show more", only the window loaded) and add the navigation entry "Runs"; sync; verify the sync succeeds and the first page is built from the window only
- [x] 2.2 Build `RunView` (parameters, results, per-machine results, unavailable note, running notice, "Run not found" through a guard); sync; verify the sync succeeds
- [x] 2.3 Add page tests: three runs newest first with the correct summary, the route text of a row, 120 runs with two "Show more" presses, a missing ID shows "Run not found", a running run says so, results of a finished run; verify they pass

## 3. Banner

- [x] 3.1 Switch on the results button, add the one-time dialog with the overridden getter and setter and its tests (opens for a run seen active that ended, once per run, not for a run that ended before the page opened); sync; verify the tests pass and the existing banner tests are updated accordingly

## 4. Load test

- [x] 4.1 Add the backend test with 20,000 seeded runs: the newest 50 IDs and their batch load take under 3 seconds; verify it passes (tagged `slow` if it takes more than a few seconds)

## 5. Browser check

- [x] 5.1 Start backend and frontend (junction guard first), store several runs through the Simulation page, open the list, "Show more", select a run, open `gui/RunView/999999`, and let a run end on a page to see the banner button and the dialog; verify with screenshots and the database

## 6. Integration checks

- [x] 6.1 Run `gradle build -x testApp`, check `frontend/src` is intact and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
