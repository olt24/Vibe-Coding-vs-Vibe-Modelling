# Tasks

## 1. Rules

- [x] 1.1 `gui.logic.RunForm`: speeds, checks with messages and default name
- [x] 1.2 `gui.logic.RunListing`: filter, sort orders and texts

## 2. View

- [x] 2.1 `NewRunForm` with all parameters, defaults and start by command
- [x] 2.2 `RunList` with filter, sort controls and a `RunRow` per run, updating live
- [x] 2.3 Compose the page and style both components

## 3. Tests

- [x] 3.1 GUI tests with the mock setup: defaults, each of the four refusals with unchanged run count, a start with the chosen parameters
- [x] 3.2 Tests of filtering and all sort orders, and of the number checks
- [x] 3.3 Extend `StylesheetsTest`; describe the view in the README

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 4.2 Backend and UI start; in the browser: the default name with existing runs, the AC-5 run from running to finished with 6 machines and 144 Wh without reload, the AC-6 run after about 6 s with 120 Wh and 2 machines, the four messages, filter and sort while runs change, light and dark mode
- [x] 4.3 Run the jsweet-reviewer and implementation-reviewer checks over the changed files
