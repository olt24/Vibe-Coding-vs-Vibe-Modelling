# Tasks

## 1. The model and the command

- [x] 1.1 Add `Schedule`, its two enums and `SchedulingService.createSchedule` to `models/Dtps.umlp`, the hand-written command class, `SchedulingCommands` with its handler, `ScheduleRules` and the erased `SchedulingCommandHandling`, installed with the application; verify the code generates and `gradle build -x testApp` passes
- [x] 1.2 Add tests with the generated mock setup that the command creates a schedule starting at 00:00, unconfirmed and not applied to monitoring, keeps creation order, and creates nothing for each invalid input (blank description, unknown machine, empty or impossible date such as 31 February, duration or interval 0 or negative, unknown unit, `years` as a duration unit); verify they pass, and add plain backend tests of `ScheduleRules`

## 2. Frontend logic

- [x] 2.1 Add `ScheduleForm` (six machines with keys and display names, unit choices, checks and messages naming the field); verify with JVM tests for every refusal and accepted value and that the keys equal the backend's
- [x] 2.2 Add `ScheduleDates` and `ScheduleOccurrences` (integer date arithmetic, occurrences from the start by k × interval with clamping, horizon of two years inclusive, occurrences in a range, labels with the warning mark); verify with JVM tests for all five interval units, month-end and leap-day clamping, computing from the start, 105 weekly occurrences, the inclusive horizon end and ranges before, inside and after a schedule
- [x] 2.3 Add `ScheduleCsv`; verify with JVM tests for the header, quoting, units, booleans, order, no schedules and the AC-13 row

## 3. The pages

- [x] 3.1 Give `FileDownloadButton` a `contentType` parameter (default `text/plain`), pass `application/json` in the run details, and check the run export still downloads; verify the build passes
- [x] 3.2 Build the create form on `SchedulingOverview` with its Java class (checks before sending, the command, clearing after success, messages); verify with mock tests that a refusal sends nothing and keeps the input, a good form sends the right arguments and clears, and the build passes
- [x] 3.3 Build the month calendar (`CalendarDay` component, grid of weeks from Monday, previous, next and today, colours per machine in `styles.scss`, warning marks, following created schedules) and the CSV export button; verify with mock tests for the grid, navigation across year ends, the day lists per machine and the marks, and that the build passes

## 4. Acceptance in the browser

- [x] 4.1 Verify in the running application that "Belt check" for `conveyorBelt` from a date D, 30 minutes, every week is listed in the calendar with a warning mark on D and weekly after, that its CSV row matches AC-13 exactly, that machine colours differ, that a schedule created while the calendar is open appears without reload, that each refusal creates nothing, that an hourly schedule keeps the page responsive, and that the seven views open without browser errors and the backend log shows no new errors

## 5. Documentation

- [x] 5.1 Record the model, the command, the helpers and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 6. Integration checks

- [x] 6.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
