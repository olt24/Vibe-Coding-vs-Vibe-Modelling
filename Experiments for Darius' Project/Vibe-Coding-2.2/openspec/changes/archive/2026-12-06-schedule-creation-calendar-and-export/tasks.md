## 1. Backend model

- [x] 1.1 Add table `schedule`, `Schedule` and `ScheduleRequestParser` (strict validation) with tests
- [x] 1.2 Write `OccurrenceCalculator` (rule, horizon, month end, overflow) with tests
- [x] 1.3 Write `ScheduleCsv` with tests (AC-13 row, quoting, header only)

## 2. Backend API

- [x] 2.1 Write `ScheduleRepository`, `ScheduleService`, `ScheduleController` (POST, GET, occurrences, export) and `SchedulesListener`; `PushService` sends `schedules`
- [x] 2.2 MockMvc and push tests (create, refusals create nothing, order, occurrence ranges, export headers, push)

## 3. UI

- [x] 3.1 Schedule models, `ScheduleService`, `schedule-form.ts` (validation) and its tests
- [x] 3.2 `calendar.ts` (month grid from Monday, grouping by day, machine colours) and its tests
- [x] 3.3 `SchedulingOverviewComponent` (form with datepicker, calendar, busy days, export) and component tests

## 4. Verification

- [x] 4.1 Playwright test: create a schedule, see it in the calendar with a warning mark, export the CSV
- [x] 4.2 Run `gradle build`; AC-13 by hand except "listed as unconfirmed"; update `README.md`
