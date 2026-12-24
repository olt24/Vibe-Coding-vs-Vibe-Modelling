## 1. Backend

- [x] 1.1 Add `OccurrenceCalculator.next`, `nextOccurrence` in `Schedule.View`, and tests (future start, running, beyond horizon, month ends)
- [x] 1.2 Add the update parser, repository `findById`/`update`/`delete`, service `update`/`delete` with the confirmation rule, and the PUT and DELETE endpoints with 404 handling
- [x] 1.3 Tests: parser refusals, the confirmation cases, the unchanged-time case, 404s, push after update and delete

## 2. UI logic

- [x] 2.1 Extend models and `ScheduleService` (`list`, `update`, `remove`); write the edit form functions and `schedule-lists.ts` with tests (confirmed order and limit, unconfirmed order and limit)

## 3. UI views

- [x] 3.1 Add the lists beside the calendar with the 60 s refetch and the live refetch
- [x] 3.2 Write the details dialog (hint, Edit, two-step Delete) and the edit dialog; component Karma tests

## 4. Verification

- [x] 4.1 Playwright test: open an occurrence, edit its time, see it move to the confirmed list, delete it
- [x] 4.2 Run `gradle build`; AC-13 by hand including "listed as unconfirmed"; update `README.md`
