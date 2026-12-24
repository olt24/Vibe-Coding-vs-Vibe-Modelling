# Tasks

## 1. Helper

- [x] 1.1 Implement `RunCompareRules` (difference percent and text, newest three IDs, column lines) with JVM tests; verify they cover 150/86 -> "-42.7 %", 80/90 -> "12.5 %", equal -> "0.0 %", expected 0 -> "n/a", rounding half up, fewer than three IDs, unsorted IDs

## 2. Page

- [x] 2.1 Add `RunCompare.java` and `RunCompare.gui` (+ scss), loading the newest three runs with one batch call; sync the GUI; verify the sync succeeds
- [x] 2.2 Add the button "Compare runs" to `RunList.gui` and the entry "Compare" to `NavContainer.gui`; verify with a placement test
- [x] 2.3 Add SimulatedGUI tests: four runs show only the newest three in newest-first order, two runs show two, no run shows the hint, the AC-5 run shows 150 / 86 / -42.7 %, only the newest three are loaded; verify they pass
- [x] 2.4 Add a 20,000-run test that opens the page and asserts the data is ready in under 3 seconds; verify it passes

## 3. Browser check

- [x] 3.1 Start backend and frontend (junction guard first), store at least four runs, open `gui/RunCompare` with a screenshot and use the list button and the navigation entry; verify no console errors

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`, check `frontend/src` is intact and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- [x] 5.1 Run the backend, jsweet and implementation reviewers, `/openspec-verify-change run-compare`, then archive and validate the specs
