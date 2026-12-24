# Tasks

## 1. Data and logic

- [x] 1.1 Add the run models and `runs$` to `LiveDataService`, with Karma tests for loading, pushes, held pushes and reconnect; verify `gradle :frontend:testUnit` passes
- [x] 1.2 Add `run-form.ts` with Karma tests for the defaults, the four refusals of SIM-1, the other values of Table 3.3 and the request; verify they pass
- [x] 1.3 Add `run-list.ts` with Karma tests for filtering and sorting; verify they pass

## 2. Views

- [x] 2.1 Add the new-run form component (reset, suggested name, start, backend refusal) with component tests; verify they pass
- [x] 2.2 Add the run list component and put both into the overview, with component tests for columns, controls and live updates; verify they pass

## 3. Browser test, documentation and check

- [x] 3.1 Add a Playwright test that starts the AC-5 run from the form, sees it finished with 144 Wh and 6 machines without reload, and that a blank name shows a message and adds no run; verify `gradle testApp` passes
- [x] 3.2 Describe the view in `README.md`; verify the description against the running UI
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, check the view in a browser including screenshots, filtering and sorting
- [x] 3.4 Verify `gradle build` passes
