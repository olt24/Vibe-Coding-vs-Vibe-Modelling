# Tasks

## 1. Backend

- [x] 1.1 Add the `schedule` table, record, repository and request parser; verify with JUnit tests for the stored values and every invalid input
- [x] 1.2 Add `Occurrences` and `ScheduleCsv`; verify with JUnit tests (105 weekly, 31 January monthly, huge intervals, quoting, AC-13 row)
- [x] 1.3 Add service, controller and the `schedules` push; verify with API and WebSocket tests

## 2. Frontend

- [x] 2.1 Add models, `ScheduleService`, `schedulesChanged$`, `schedule-config.ts` and `calendar.ts`; verify with Karma tests
- [x] 2.2 Build the month calendar component; verify with a component spec
- [x] 2.3 Build the scheduling overview with form and export link; verify with a component spec

## 3. End to end and docs

- [x] 3.1 Add a Playwright test that creates a schedule, sees it with a warning mark and checks the exported row and 105 occurrences; verify with `gradle :frontend:testApp`
- [x] 3.2 Update `README.md`; run `gradle build`
