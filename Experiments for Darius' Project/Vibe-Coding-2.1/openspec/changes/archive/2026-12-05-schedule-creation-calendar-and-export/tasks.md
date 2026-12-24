# Tasks

## 1. Backend

- [x] 1.1 Add the schedule records, request reader, table and repository with tests for every check and storing; verify `gradle test` passes
- [x] 1.2 Add the occurrence calculation with tests for 105 weekly ones, month ends, every unit, the horizon and huge intervals; verify they pass
- [x] 1.3 Add the CSV writer, service, controller and push with HTTP and WebSocket tests including the AC-13 row; verify they pass

## 2. Frontend

- [x] 2.1 Add the models, `schedules` messages in the live data, machine labels and colours, and the date adapter, with Karma tests; verify `gradle :frontend:testUnit` passes
- [x] 2.2 Add the creation form with its checks, with Karma tests; verify they pass
- [x] 2.3 Add the month calendar with navigation, warning marks, crowded days and refetching, with Karma tests; verify they pass
- [x] 2.4 Build the overview with form, calendar and export link; verify the unit tests pass

## 3. Browser tests, documentation and check

- [x] 3.1 Add a Playwright test that creates a schedule, sees it in the calendar with a warning mark and downloads the CSV; verify `gradle testApp` passes
- [x] 3.2 Document the view and endpoints in `README.md`; verify its examples run as written
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, carry out AC-13 in a browser except its unconfirmed list
- [x] 3.4 Verify `gradle build` passes
