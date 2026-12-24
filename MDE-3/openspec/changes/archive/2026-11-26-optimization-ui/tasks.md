# Tasks

## 1. Helper

- [x] 1.1 Implement `SuggestionRules` (parameter rows for fixed flags, goal labels, entry texts) with JVM tests; verify: g fixed gives six rows without g, nothing fixed gives seven, all fixed gives none, one decimal everywhere, entry texts pass `SimulationFormRules` validation

## 2. Run view

- [x] 2.1 Add the section "Suggest parameters" to `RunView.gui` and `RunView.java` (checkboxes, request, goal buttons, table, "Use these values", discard on destroy and replacement); sync the GUI; verify the sync succeeds
- [x] 2.2 Add SimulatedGUI tests: defaults, request with g fixed (three suggestions, table without g), nothing fixed (seven rows), goal switch changes values and does not change the request count, second request replaces the first, leaving the page leaves no request; verify they pass

## 3. Hand-over page

- [x] 3.1 Add `SimulationFromSuggestion.gui/.java/.scss`; verify the build generates the page
- [x] 3.2 Add SimulatedGUI tests: the form shows the values of the suggestion, an unknown suggestion shows the defaults and the hint, the request is deleted after the read, Start still works; verify they pass

## 3a. Model

- [x] 3a.1 Add `OptimizationService.lastRequestId` and `Suggestion.requestId`, set them in `OptimizationStore.request`, extend the step 21 tests; verify the schema check prints nothing and all backend tests pass

## 4. Browser check

- [x] 4.1 Start backend and frontend (junction guard first), finish a run, request suggestions with g fixed, switch goals, use the values and start a run from the prefilled page; verify with screenshots, no console errors and no request left in the backend

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp`, check `frontend/src` is intact and the standing greps; verify all are clean

## Workflow follow-up

- [x] 6.1 Run the backend, jsweet and implementation reviewers, `/openspec-verify-change optimization-ui`, then archive and validate the specs
