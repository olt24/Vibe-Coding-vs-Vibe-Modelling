# Tasks

## 1. Form and list logic

- [x] 1.1 Add `SPEED_PRESETS` to the UI constants and implement `gui.logic.RunForm` with defaults, checks and messages, with unit tests for the defaults, the four refusals and the range messages
- [x] 1.2 Implement `gui.logic.RunList` with status text, mode text, filtering and all sort orders, with unit tests

## 2. Views

- [x] 2.1 Build `NewRunForm` (GUI model, hand-written class, styles) with default name, checks, message and the `StartSimulation` call
- [x] 2.2 Build the run list with filter and sort controls on `SimulationOverview` (GUI model, hand-written class, styles) and include the form

## 3. Tests

- [x] 3.1 SimulatedGUI tests with the generated mock setup: defaults with existing runs, each of the four refusals leaving the run count unchanged, a start from the form with the AC-5 values, list rows, filter and sort order through the page

## 4. Verification

- [x] 4.1 Run `gradle build -x testApp`, start backend and UI, and check in the running UI the AC-5 and AC-6 runs without reload, the four refusals, filtering and sorting while runs change, and the seven views
- [x] 4.2 Update `README.md` to the state after this step
