# Design

## Context

Step 16 created schedules (unconfirmed, unapplied) and the calendar. `exactTimeSpecified` is the confirmation flag. "Now" comes from the backend `Clock` (I-17). Suggestions (`timePicked` true) arrive in step 18 and the transfer to monitoring in step 19.

## Goals / Non-Goals

- Goals: exact confirmation rule, one next-occurrence implementation in the backend, lists that stay current, a safe delete.
- Non-Goals: suggested slots, the peak window and chart, the transfer to monitoring.

## Decisions

1. **Update request.** `PUT /api/schedules/{id}` takes `description`, `machine`, `startTime` (`yyyy-MM-ddTHH:mm`, year 1970 to 9999), `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `applyToMonitoring` (all required, same strict checks as creation) and an optional boolean `timePicked` (default false). It answers 200 with the schedule, 400 for invalid input (nothing changes) and 404 for an unknown id.
2. **Confirmation.** The saved schedule is confirmed (`exactTimeSpecified` true) if it already was, if the new time of day (hour and minute) differs from the stored one, or if `timePicked` is true; otherwise it keeps its value (false). A change of date alone does not confirm (I-19).
3. **Delete.** `DELETE /api/schedules/{id}` answers 204, or 404; it triggers no transfer (I-18). Both write operations send `schedules`.
4. **Next occurrence.** `OccurrenceCalculator.next(schedule, now)` returns the first occurrence at or after now, or null on overflow. It finds the step by a lower estimate (whole units between start and now, divided by the interval, minus one) and walks forward, so it is cheap for old hourly schedules and not limited by the 2-year horizon (I-20). The schedule JSON gets `nextOccurrence` (`yyyy-MM-ddTHH:mm` or null); the UI never computes occurrences.
5. **Lists.** Pure functions: confirmed = `exactTimeSpecified` schedules with a next occurrence, ordered by it (ties by id), first 3; unconfirmed = the others in creation order (id), first 3 (PREVIEW_COUNT). They sit beside the calendar and are refetched every 60 s, on `schedules` messages and after reconnect, so "next" moves on as time passes.
6. **Details and edit.** Clicking (or pressing Enter on) an occurrence opens a dialog with description, machine, start, duration, interval, applied flag, a hint "fix its time" for unconfirmed schedules, Edit and Delete. Delete asks once more inline before it deletes. The edit dialog uses a date picker and a time input plus the same fields and validation as creation, plus "apply to monitoring", and sends `timePicked` false until step 18; the unconfirmed list's action opens it directly. After saving or deleting the dialogs close and the views refetch.

## Risks / Trade-offs

- The details dialog shows the schedule as loaded when it opened; it closes on Edit and Delete, so stale data is not acted on.
- A schedule edited elsewhere between loading and saving is simply overwritten (last write wins).
