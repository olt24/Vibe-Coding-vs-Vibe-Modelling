# Tasks

## 1. Rules

- [x] 1.1 Implement `SimulationFormRules` (hand-written integer and one-decimal parsing, per-field range errors matching the backend limits, total minutes, real-duration text, defaults) and its JVM unit tests; verify the tests cover every range of Table 3.2, text and empty input, T = 150 and 4500 s, 151 and 4530 s

## 2. Form component

- [x] 2.1 Create `SimulationParameterForm.gui` and `.scss` and the HWC class (inputs with labels, error line, T and real duration, "Restore defaults"); run `gradle :frontend:sync_gui2java2ts`; verify the sync succeeds and the generated TOP class exists
- [x] 2.2 Add component tests with `init()`: defaults, T and real duration for defaults and for 31 minutes, restore of all eleven values, invalid input messages, prefilled initial values; verify they pass

## 3. Page

- [x] 3.1 Create `Simulation.gui`, `.scss` and HWC class (form, Start and Stop, status message, run text) and the "Simulation" entry in `NavContainer`; sync; verify the sync succeeds
- [x] 3.2 Add page tests: Start disabled for invalid input and while a run is active, Stop enabled only while active, a start through the command creates a run with the entered parameters, a second start shows the rejection message; verify they pass

## 4. Browser check

- [x] 4.1 Start the backend and the frontend (junction guard first), open the page with a headless browser: defaults show T = 150 and 4500 s, minutes 31 shows 151 and 4530, an invalid speed disables Start, Restore defaults restores, a started run appears in the database with the entered parameters, a second Start shows the rejection; verify with screenshots and the database count

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp`, check `frontend/src` is intact, and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
