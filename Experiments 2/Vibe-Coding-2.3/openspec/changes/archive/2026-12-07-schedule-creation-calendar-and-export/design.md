# Design

## Context

See proposal.md - Why. `PLAN.md` fixes the REST paths, that occurrences are calculated only in the backend with `LocalDateTime`, the CSV format, a hand-written month grid and the Material datepicker with the native date adapter. A `Clock` bean exists; `PushHandler.broadcast` sends WebSocket messages.

## Goals / Non-Goals

**Goals:** one occurrence implementation reused by steps 17 to 19.

**Non-Goals:** editing, deleting, lists, details (step 17), suggestions (18), transfer to monitoring (19).

## Decisions

- **Backend package `scheduling`**: `Schedule` record, `ScheduleRepository` (JdbcTemplate, table `schedule`), `ScheduleRequestParser` (strict JSON checks like the simulation parser), `Occurrences` (pure), `ScheduleCsv` (pure), `ScheduleService` (creates, pushes `schedules`), `ScheduleController` with its own exception handler.
- **Occurrences**: `start.plus(k x repeatEvery, unit)` for k = 0, 1, ... while not after `start.plusYears(2)`. The multiplication is in `long`; a `DateTimeException` or overflow ends the series, so huge intervals give only the start. At most about 17 500 steps per schedule (hourly), cheap enough to loop from k = 0.
- **Today**: I-17 takes "today" from the backend, and the fixed endpoint list has no clock endpoint, so the occurrences answer carries `today`. The calendar opens on the browser's month, moves to the backend's month with the first answer unless the user has navigated, and uses it for the today button and the highlighted day.
- **Dates in JSON**: `startTime` and `start` are strings `yyyy-MM-ddTHH:mm`; the UI treats them as text, so no time-zone conversion happens.
- **UI**: `schedule-config.ts` (machines with labels and colours, units, `validate`, `toRequest`), `calendar.ts` (month grid as date strings), `ScheduleService` (HTTP), `month-calendar.component.ts`, and the overview with the form. `LiveDataService.schedulesChanged$` emits on a `schedules` message and after a reconnect.
- **Export**: a plain download link to the export URL.
- **Busy days**: each day cell has a fixed maximum height and scrolls.

## Risks / Trade-offs

- [The native date adapter reads typed dates in the US format] → the datepicker popup avoids typing; the format is the adapter's default.
- [Many hourly schedules make a month answer large] → bounded by 744 entries per schedule and month.
