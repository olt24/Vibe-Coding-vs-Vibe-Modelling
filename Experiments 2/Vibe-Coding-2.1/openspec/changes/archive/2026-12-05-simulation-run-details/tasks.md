# Tasks

## 1. Data and texts

- [x] 1.1 Offer `logs$`, `loaded$` and replacing a run in `LiveDataService`, with Karma tests; verify `gradle :frontend:testUnit` passes
- [x] 1.2 Add the summary function with Karma tests for the four texts; verify they pass

## 2. Views

- [x] 2.1 Add the slot log component (collapsed, at most 400 lines, follows the end) with component tests; verify they pass
- [x] 2.2 Add the run details dialog (summary, mode, slots, logs from load and push, late answers, gone run) with component tests; verify they pass
- [x] 2.3 Add Stop and Restart with refusals, and open the dialog from the list, with component tests; verify they pass

## 3. Browser tests, documentation and check

- [x] 3.1 Add Playwright tests that start a long run, stop it, see `Stopped by user after`, restart it, and watch a log; verify `gradle testApp` passes
- [x] 3.2 Describe the details in `README.md`; verify the description against the running UI
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, verify AC-10 and the verbose fast run in a browser, measuring responsiveness and line counts
- [x] 3.4 Verify `gradle build` passes
