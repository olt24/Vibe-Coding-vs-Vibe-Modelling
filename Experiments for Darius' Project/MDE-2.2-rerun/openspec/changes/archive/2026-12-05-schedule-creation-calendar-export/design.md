# Design

## Context

`SchedulingOverview` is an empty page; the model has no schedules. UI actions go through singleton services whose commands are implemented in backend HWC (`SimulationService` is the pattern). `FileDownloadButton` has the fixed label "Export configuration" and a JSON content type.

## Goals / Non-Goals

**Goals:**
- Calendar arithmetic and file content as plain Java that behaves the same on the JVM and in the browser.

**Non-Goals:**
- Side lists, details, editing and deleting (next step), slot suggestions, transfer of maintenance dates.

## Decisions

**Model.** `Schedule` with the attributes of Table 5.1: `description`, `machine`, `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `startTime` (`yyyy-MM-ddTHH:mm`, a `String`), `exactTimeSpecified`, `applyToMonitoring`; enums `DurationUnit` and `RepeatUnit`. `<<singleton>> SchedulingService.createSchedule` takes scalar arguments, units as their names (enum parameters generate code that does not compile) and the start date alone, so a new schedule cannot start elsewhere than 00:00 or be created confirmed or applied.

**Checks twice.** The form checks its texts (`gui.logic.ScheduleForm`) and shows the first problem; the backend (`dtps.schedules.ScheduleService`) checks the command again and creates nothing on a violation.

**Calendar arithmetic** (`gui.logic.CalendarDates`) works on integer year, month, day and minute and on a day number; no date-library methods. Occurrences within a range are computed from the start, jumping to the range instead of walking the whole series for fixed intervals; large intervals are computed in `double` so they cannot overflow. Today comes from one overridable method using the browser's local date.

**Machines of schedules** are the six keys of Table 1.2 with their display names, in `gui.logic.ScheduleMachines`; the backend holds the keys.

**Calendar composition.** `MonthCalendar` holds the shown month; weeks and days are lists of strings. A day lists the schedules occurring on it, earliest first, and `CalendarChip` shows one entry per schedule with the times of all its occurrences on that day. The machine colour is chosen by a guard that places a marker with a distinct instance name in the chip; the colours are custom properties in the global stylesheet. The warning is a `GemIcon` behind a guard.

**Export.** `gui.logic.ScheduleCsv` builds the text in the order of the identifiers, which is the order of creation. `FileDownloadButton` gets a `label` parameter and takes the content type from the file name.

**Date input.** MontiGem's date input hands over the date with a time of day appended; the form takes the date part.

## Risks / Trade-offs

- One chip per occurrence was tried first: with one hourly schedule (750 chips in a month) a change of month took 13 s in the browser. Hence one entry per schedule and day.
- Dropdown and date input have to show their cleared state after creation; only the browser shows that.
