# Design

## Context

See proposal.md. The "UI actions", "Date-time attributes", "Calendar", "Date and time inputs", "File download and upload", "JSON and CSV", "Colours" and "UI-only computations" decisions of `PLAN.md` and Interpretations I-4 to I-7 apply and are not repeated.

Observed:

- `Dtps.umlp` holds the monitoring and the simulation entities and the service `SimulationService`; a `<<singleton>>` service method generates a command that needs a hand-written class `dtps.commands.<Name>` extending its generated base class; a command cannot take an enum (the generator turns it into the identifier of a domain object), so units arrive as text. Hand-written command classes are translated for the browser and so may call only translatable classes: `SimulationCommands.Handler` and the erased `SimulationCommandHandling` show the pattern, installed by `SimulationRuns.install`.
- The scheduling overview is a heading inside `NavContainer`; `SimulationOverview` shows the patterns for a form (page parameters as texts, `init` sets them, checks in `gui/logic`), for a list that follows the data (`notifyScheduleAdded`-style hook and a copy from `DtpsManager`, never a copy of the page's own copy) and for rows of `GemRow`s.
- `FileDownloadButton(fileName, content, label)` is a `.gui` component with TypeScript HWC that hands a JSON blob to the browser.
- A private static helper called from a method that the template reaches gets observer arguments added in the generated TypeScript; a helper named like a generated getter of a component instance clashes.
- The schedule keys of SRS Table 1.2 are not the slot keys of the simulation (`vacuumGripper1` and `vacuumGripper2`, without a hyphen).
- JSweet-safe Java has no reliable `java.time`; the plan asks for integer year, month, day and minute arithmetic.

## Goals / Non-Goals

**Goals:**

- Schedules as ordinary domain data that every view can load and watch.
- Occurrence arithmetic and the CSV text as plain, JVM-tested Java that gives the same results in the browser.
- A calendar that follows created schedules and is cheap enough to show the occurrences of an hourly schedule.

**Non-Goals:**

- The preview lists, details, editing, deleting, suggestions, transfer to monitoring and the time-planning view (steps 16 to 20).

## Decisions

**Model.** `Schedule` with `description`, `machine`, `duration` (int), `durationUnit` (enum `ScheduleDurationUnit`: MINUTES, HOURS), `repeatEvery` (int), `repeatUnit` (enum `ScheduleRepeatUnit`: HOURS, DAYS, WEEKS, MONTHS, YEARS), `startTime` (`String` `yyyy-MM-ddTHH:mm`), `exactTimeSpecified` and `applyToMonitoring` (booleans). The identifier is the object's `gemId`; there is no second one. The service `SchedulingService` has `createSchedule(String description, String machine, String startDate, int duration, String durationUnit, int repeatEvery, String repeatUnit)`, the units as the enum names in lower case (`minutes`, `weeks`) as the CSV spells them.

**The command.** `CreateSchedule` is a thin translatable class calling `SchedulingCommands.handler()`; `SchedulingCommandHandling` (erased, in the backend) does the work holding `DomainWriter.LOCK`: it checks with `ScheduleRules` (erased, plain Java: description not blank, machine one of the six schedule keys, start date a real calendar date `yyyy-MM-dd`, duration and interval positive, duration unit minutes or hours, repeat unit one of five), builds the schedule with `startTime` = date + `T00:00`, `exactTimeSpecified` false and `applyToMonitoring` false, and answers whether it did. The application installs the handler at start with the other services.

**One set of rules in two places.** `ScheduleRules` in the backend and `ScheduleForm` in `gui/logic` implement the same checks on text input; a test on each side lists the same refused and accepted values. `ScheduleForm` also holds the six machines (schedule key and display name, in line order), the unit choices and the messages, which name the field.

**Dates are integers.** `ScheduleDates` in `gui/logic` converts between a civil date and a day number (days since 1970-01-01) and between a date and time and a minute number, checks real dates (leap years), gives the length of a month, adds months with clamping to the last day, and formats and parses `yyyy-MM-dd` and `yyyy-MM-ddTHH:mm`. It uses `long`/`double` arithmetic only. The weekday follows from the day number.

**Occurrences.** `ScheduleOccurrences` computes, for a schedule's start, interval and unit, the occurrence k as the start plus k × interval: minutes, days and weeks as minute arithmetic from the start, months and years by month arithmetic from the start date with the day clamped and the time of day kept. The horizon end is the start date plus 24 months (clamped) at the time of day of the start, inclusive. For a range of minutes (a day or a month grid) it returns only the occurrences in it, without walking all k of an hourly schedule: for fixed lengths from the first k that reaches the range, for months and years from the month difference. A label is `HH:mm description (display name)`, and a warning mark `!` leads the label of an unconfirmed schedule.

**The calendar.** Page parameters: the schedules, `year` and `month` of the shown month (set to today's in `init`; the page method that gives today's date is overridable so tests can fix it), and the form's texts. The grid is the days of the weeks that cover the month, starting on Monday, as a list of `yyyy-MM-dd` texts; previous, next and today change `year` and `month`. A day is drawn by the reusable component `CalendarDay(dayText, schedules)` that shows the day number and, for each of the six machines, a column of its occurrences on that day; each machine has its own helper and its own instance names (`sortingLineEntry`, `vacuumGripper1Entry`, ...), because the colour of an element comes from its instance name. The colours are six custom properties with `light-dark()` in the global `styles.scss`. The occurrence lists of a day are computed from the schedules the component is given, so a created schedule appears at once when the page hands on the list again, which it does from the manager's current list when a schedule is added.

**The form.** Texts bound to page parameters: the description, the machine (a dropdown of the six display names holding the key), the start date (`GemTextInput` of type `date`), the duration and the interval as texts, and their unit dropdowns. A refusal shows the messages and keeps the input; a created schedule clears every field. Nothing but the command creates data.

**The CSV.** `ScheduleCsv` builds `schedules.csv` from the schedules sorted by `gemId`: the header, then a line per schedule with every field in double quotes and inner quotes doubled, the units as lower-case words, booleans as `true` or `false`, lines ending in a line feed. `FileDownloadButton` gets a parameter `contentType`, used for the blob (`application/json` for the run export, `text/csv` for this file), and a default when none is given.

**Tests.** Plain JVM tests: dates and occurrences (all five units, month-end, leap-day clamping, the 105 weekly occurrences, the inclusive horizon end, ranges that fall before, inside and after the schedule), the form's checks, the CSV (quoting, units, order, no schedules, the AC-13 row); backend tests of `ScheduleRules`; mock tests with the generated setup: the command creates a schedule with the right values and refuses every invalid input without creating one, the page's form (a refusal sends nothing, a good form sends the right arguments and clears), the month navigation across year ends, and the calendar day lists per machine with warning marks. Browser checks: AC-13 with a real download, the calendar colours and marks, and a schedule created while the calendar is open.

## Risks / Trade-offs

- [Hourly schedules fill a month with up to 744 occurrences per schedule] → occurrences are computed per day for the shown grid only, with arithmetic and no walk over all k; a day with many entries scrolls inside its cell. The browser check creates an hourly schedule and the page stays responsive.
- [`light-dark()` colours and instance-name classes need six distinct instance names in the day component] → generated once in one component, not per day.
- [A date input returns an empty string or a format that differs by browser locale] → the input type `date` always yields `yyyy-MM-dd` or empty; the check refuses anything else.
- [Today's date differs between the browser and tests] → the page asks one overridable method for it.
- [A generated command may reject an enum or a long, or need a hand-written class] → known from step 10: text arguments, hand-written translatable command class with a handler.
- [A private static helper called from a template-reachable method breaks the generated TypeScript] → helpers are in `gui/logic` classes, called through their class name.
- [The schedule list that the page holds becomes a copy] → always copy from `DtpsManager.getSchedulesList()`, never from the page's own copy.

## As built

- A date input hands the page `yyyy-MM-ddT00:00:00`; `ScheduleForm.dateOf` reduces it to the date before the check and the command.
- Today's date comes from the browser through a `@jsweet.lang.Replace` body (the translation of `java.util.Date.getMonth()` is not usable); tests override the method.
- An occurrence label names the machine by its display name (`ConveyorBelt #1`); the calendar's day element is sized through the instance name of the nested component, as its inner column cannot size its host.
