# Design

## Context

The backend has Spring Boot, H2 with hand-written JDBC, a backend `Clock`, the `/ws` push and a strict JSON parsing style (`RunRequestParser`). The UI has an empty scheduling overview and the shared live-data service with `push$`.

## Goals / Non-Goals

- Goals: one occurrence implementation in the backend, exact CSV, strict validation, a usable calendar with many occurrences in a day.
- Non-Goals: confirmed/unconfirmed lists, details, editing, deleting (step 17), suggestions (step 18), transfer to monitoring (step 19).

## Decisions

1. **Model.** Table `schedule` with the Table 5.1 attributes (`machine` is the schedule key `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing`, `highBay`). A new schedule has `start_time` at 00:00 of its date, `exact_time_specified` false (the schedule is "unconfirmed") and `apply_to_monitoring` false (I-18). JSON uses the attribute names; `startTime` is `yyyy-MM-ddTHH:mm`.
2. **Request.** `POST /api/schedules` takes `description`, `machine`, `startDate` (`yyyy-MM-dd`), `duration`, `durationUnit` (`minutes`, `hours`), `repeatEvery`, `repeatUnit` (`hours`, `days`, `weeks`, `months`, `years`). Strict types, no coercion, unknown keys ignored. All fields are required; description non-blank; duration and interval integers from 1 to 2147483647; a real calendar date with a year from 1970 to 9999; invalid input gives 400 `{"message"}` and stores nothing.
3. **Occurrences.** `OccurrenceCalculator` returns, for a schedule, the occurrences `start.plusX(k * every)` for k = 0, 1, ... from the original start (never from the previous occurrence, so month ends do not drift) while the time is not after `start.plusYears(2)` and not after the requested end; it stops safely on a date overflow. A month starting on 31 January gives 28 or 29 February and then 31 March. Weekly from day D gives 105 occurrences. The endpoint takes inclusive dates `from` and `to` and returns `scheduleId`, `description`, `machine`, `startTime` and `exactTimeSpecified` of the occurrences in that range, ordered by time then schedule id.
4. **CSV.** Written by hand: UTF-8 without BOM, `\n` line ends, header unquoted, then one row per schedule in creation order with every field in double quotes (inner quotes doubled); `machine` as schedule key; `startTime` as `yyyy-MM-ddTHH:mm`; numbers and booleans as text. Served as an attachment named `schedules.csv`.
5. **Push.** `SchedulesListener` (in the scheduling package) is implemented by `PushService`, which sends `{"type":"schedules","data":{}}`; the UI refetches.
6. **UI.** The form uses the Material datepicker with the native date adapter (the typed or picked date is read as a local date and sent as `yyyy-MM-dd`), a machine select, number inputs with unit selects, and refuses invalid input before sending (and shows the server message if refused). The calendar is a hand-written month grid, weeks starting on Monday, with six fixed colours per machine and a warning mark on unconfirmed occurrences. It loads the visible range from the occurrences endpoint and again on `schedules` pushes and after a reconnect. A day shows its first three occurrences and a "+n more" control that expands the day, so days with many occurrences stay usable. The export button links to `/api/schedules/export`.

## Risks / Trade-offs

- Hourly schedules produce up to about 17,500 occurrences over the horizon; the endpoint only returns the requested range and loops cheaply over the rest.
- The datepicker accepts typed dates in the browser locale; the picked or typed value is converted to a local date, never through UTC.
