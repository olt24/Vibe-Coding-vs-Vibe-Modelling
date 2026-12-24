## Context

The model has no `Schedule`. Commands of `<<singleton>>` services are compiled into the browser together with their imports, so they reach the backend only through a browser-safe class (`dtps.RunActions`); enum-typed service arguments become object identifiers. Views are rebuilt from domain lists; a view method follows changes of the domain objects it receives or walks over in the component class. `FileDownloadButton` exists. `PLAN.md` decides date-time strings, an own month grid, and calendar arithmetic on integers in `gui.logic`.

## Goals / Non-Goals

**Goals:** the entity, creating, the calendar, the export.

**Non-Goals:** lists, details, editing and deleting (step 16), slot suggestions (17), transfer to monitoring (18).

## Decisions

### Model
`Schedule` holds `description`, `machine` (schedule key), `duration`, `durationUnit` (MINUTES, HOURS), `repeatEvery`, `repeatUnit` (HOURS, DAYS, WEEKS, MONTHS, YEARS), `startTime` (`yyyy-MM-ddTHH:mm`), `exactTimeSpecified`, `applyToMonitoring`. `SchedulingService.createSchedule(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit)` takes units as text. It has no apply-to-monitoring argument: SCH-1 never sets it; step 18 decides how a creation with the flag arrives.

### Backend
`dtps.ScheduleActions` is the browser-safe bridge; `dtps.schedules.ScheduleService` implements it under the domain-writer lock, with `ScheduleRequest` holding the checks. Installed at backend start.

### Calendar arithmetic
`gui.logic.CalendarMath` works on year, month, day and minutes as integers (civil-date day numbers). `gui.logic.Occurrences` yields the occurrences of a schedule within a range, each computed from the start; for fixed-length units it jumps to the first one in the range, so that a month costs no more than its occurrences. Today comes from `java.time.LocalDate`, behind a method tests can replace (I-7).

### Views
`ScheduleForm` (fields and message) and `CalendarEntry` (the occurrences of one schedule on one date). Navigation, the shown month and the grid are part of the page, because only a page is told about schedules that are created while it is open. The grid is a `GemRow` styled as a CSS grid; days outside the month stay blank. The machine colour is chosen by `@guard` branches with distinct instance names over six CSS custom properties, around the loop over the day's occurrences; the unconfirmed mark is a warning sign at the head of the label. A first version with an icon and the guards on every occurrence took about 3.5 s to draw a month of an hourly schedule.

### Checks in the form
`gui.logic.ScheduleInput` holds the entered texts, names the first problem and builds the command. Years of a start date have four digits.

### Date entry
MontiGem's text input of type date passes a chosen date on as `yyyy-MM-ddTHH:mm:ss` (seen in the browser); `ScheduleInput.dateOf` takes the date from it.

### CSV
`gui.logic.ScheduleCsv` builds the text; rows sort by object identifier, which grows with creation.

## Risks / Trade-offs

- [Hourly schedules put 24 entries on each day] → shown as the requirement asks; checked for responsiveness in the browser.
- [`LocalDate` and the date input behave differently in the browser] → checked in the running UI.
