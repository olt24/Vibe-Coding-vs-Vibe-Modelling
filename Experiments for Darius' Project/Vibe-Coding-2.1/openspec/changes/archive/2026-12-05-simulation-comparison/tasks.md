# Tasks

## 1. Logic

- [x] 1.1 Add `comparison.ts` with Karma tests for every compared value, the aggregations and their empty cases; verify `gradle :frontend:testUnit` passes

## 2. View

- [x] 2.1 Add the selection service and the side component (chooser, values, expandable machine results, gone run) with component tests; verify they pass
- [x] 2.2 Build the comparison view from two sides, with component tests for side by side, live updates and returning to the view; verify they pass

## 3. Browser test, documentation and check

- [x] 3.1 Add a Playwright test comparing two finished runs and expanding the machine results; verify `gradle testApp` passes
- [x] 3.2 Describe the view in `README.md`; verify the description against the running UI
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, carry out AC-5 in a browser including the comparison view
- [x] 3.4 Verify `gradle build` passes
