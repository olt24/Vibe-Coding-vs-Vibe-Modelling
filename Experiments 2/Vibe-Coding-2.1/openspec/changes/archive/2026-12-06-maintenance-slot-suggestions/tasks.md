# Tasks

## 1. Backend

- [x] 1.1 Add the calculation with tests for AC-14 at 120 and 60 minutes, a wrapping window, a whole-day window, a duration over 1440, invalid durations and the 10-point limit; verify `gradle test` passes
- [x] 1.2 Add the endpoint with HTTP tests for the answer, defaults and refusals; verify they pass

## 2. Frontend

- [x] 2.1 Add the shared plot component and the chart data with Karma tests; verify `gradle :frontend:testUnit` passes
- [x] 2.2 Add the suggestions component (window, slots, picking) with component tests; verify they pass
- [x] 2.3 Put it into the edit dialog and send `timePicked`, with component tests; verify they pass

## 3. Browser test, documentation and check

- [x] 3.1 Add a Playwright test that picks a slot and saves; verify `gradle testApp` passes
- [x] 3.2 Document the suggestions in `README.md`; verify its example runs as written
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, carry out AC-14 in a browser and check the chart
- [x] 3.4 Verify `gradle build` passes
