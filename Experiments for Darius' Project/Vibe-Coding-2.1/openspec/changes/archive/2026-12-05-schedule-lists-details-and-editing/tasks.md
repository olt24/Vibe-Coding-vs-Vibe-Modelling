# Tasks

## 1. Backend

- [x] 1.1 Add the next occurrence with tests for every unit, past, present and future starts, month ends and old hourly schedules; verify `gradle test` passes
- [x] 1.2 Add update and delete with the confirmation rule, push and HTTP tests for the three confirming cases, the unchanged cases, refusals and 404; verify they pass

## 2. Frontend

- [x] 2.1 Add the schedule data service and the list functions with Karma tests for limits, ordering and refetching; verify `gradle :frontend:testUnit` passes
- [x] 2.2 Move the form fields into their own component and add the two lists beside the calendar, with component tests; verify they pass
- [x] 2.3 Add the details dialog with delete, opened from calendar entries, with component tests; verify they pass
- [x] 2.4 Add the edit dialog with component tests for the request, the checks and refusals; verify they pass

## 3. Browser test, documentation and check

- [x] 3.1 Add a Playwright test that opens an occurrence, edits its time, sees it in the confirmed list and deletes it; verify `gradle testApp` passes
- [x] 3.2 Document the lists, dialogs and endpoints in `README.md`; verify its examples run as written
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, carry out AC-13 in a browser including the unconfirmed list
- [x] 3.4 Verify `gradle build` passes
