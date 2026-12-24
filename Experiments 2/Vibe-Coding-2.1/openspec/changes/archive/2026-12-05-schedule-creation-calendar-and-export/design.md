# Design

## Context

No scheduling code exists. The backend uses `JdbcTemplate` with `schema.sql`, a `Clock` bean, and strict field-by-field request readers whose refusals `ApiExceptionHandler` answers. The UI has live data over one WebSocket. `PLAN.md` fixes the table, occurrence calculation, CSV form, calendar and datepicker. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Records and calculations that editing, suggestions and the transfer can build on.

**Non-Goals:**
- Editing, deleting, lists, details, suggestions, transfer to monitoring.

## Decisions

**Model.** `Schedule` is a record with the names of Table 5.1; machine and units are enums written as their keys. `startTime` is a `LocalDateTime` stored as `TIMESTAMP`.

**Request.** A `ScheduleRequestReader` checks a JSON tree like the run reader. The creation sends `startDate`; the time and both flags are set by the backend.

**Occurrences.** One class steps k from 0 and adds k times the interval to the original start; it ends past the horizon or where the calendar cannot hold the result. Iterating all of two years, at most about 17,500 steps per schedule, is cheap enough.

**Today.** The occurrence answer is `{today, from, to, occurrences}`, so the UI takes today from the backend without another endpoint.

**Push.** The service announces a change after storing it; the UI exposes `schedules` messages as an observable and views refetch.

**Calendar.** A pure function gives the grid of a month; the component loads the occurrences of the shown grid. Machine labels and colours are fixed per schedule key in the UI.

**Dates in the form.** The Material datepicker uses an adapter derived from `NativeDateAdapter` that writes and reads `yyyy-MM-dd` and starts weeks on Monday; the default one reads typed dates by the browser's guess.

**Export.** A plain download link; the backend writes the CSV by hand.

## Risks / Trade-offs

- [Many hourly schedules fill a month with thousands of entries] -> Days show three and expand on demand.
- [Machine labels repeat in the UI] -> The six schedule keys are fixed by the SRS.
