# Tasks

## 1. The commands

- [x] 1.1 Add `saveSchedule` and `deleteSchedule` to `SchedulingService` in `Dtps.umlp`, their hand-written command classes, the handler methods, the time-of-day check and `ScheduleRules.confirmed`, and the save and delete in `SchedulingCommandHandling`; verify the code generates and `gradle build -x testApp` passes
- [x] 1.2 Add tests (plain backend tests of the rules and mock tests of the commands) for every row of the confirmation rule (a new time of day, a date only, the same time again, the picked flag, confirmed stays confirmed), a save changing all fields, invalid saves and unknown identifiers changing nothing, and delete by identifier leaving the others; verify they pass

## 2. Frontend logic

- [x] 2.1 Add `nextAtOrAfter` to `ScheduleOccurrences`, `ScheduleLists` and the entry texts of `ScheduleCalendar`, and the time-of-day reduction and check to `ScheduleForm`; verify with JVM tests for the next occurrence (before the start, exactly now, between occurrences, every unit, month-end, beyond two years), the list limit, order and ties, the entry texts and the time reduction

## 3. The pages

- [x] 3.1 Change `CalendarDay` so that its entries are buttons carrying their schedule and report the selection through an event, with the machine colours on the buttons; verify with mock tests that the entries have the right identifiers and labels and that a selection reaches the event, and that the build passes
- [x] 3.2 Add the two lists beside the calendar on `SchedulingOverview` and the `ScheduleDetails` component in a dialog (details, hint, edit form, save, delete, close); verify with mock tests for the lists, the selection, the details texts and hint, the edit form's prefill, refused saves, a good save and a delete, and that the build passes
- [x] 3.3 Make everything follow the data (an observer on each schedule, `notifyScheduleDeleted`, closing the details of a deleted schedule); verify with mock tests that a save, a confirmation and a delete change the lists, the calendar entries and the open details, and that the build passes

## 4. Acceptance in the browser

- [x] 4.1 Verify in the running application that AC-13's schedule is listed as unconfirmed, that selecting one of its occurrences shows the details with the hint, that entering a new time of day confirms it, moves it to the confirmed list and removes the warning marks, that a date-only change leaves it unconfirmed, that deleting removes it from calendar and lists, that invalid saves are refused with a message, and that the seven views open without browser errors and the backend log shows no new errors

## 5. Documentation

- [x] 5.1 Record the commands, the helpers, the components and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 6. Integration checks

- [x] 6.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
