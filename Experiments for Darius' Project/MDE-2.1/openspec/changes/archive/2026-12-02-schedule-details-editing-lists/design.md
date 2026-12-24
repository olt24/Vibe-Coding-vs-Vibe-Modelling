# Design

## Context

See proposal.md. The "UI actions", "Maintenance transfer", "UI-only computations" and "Date and time inputs" decisions of `PLAN.md` and Interpretations I-4, I-7, I-8 and I-9 apply and are not repeated.

Observed:

- Step 15 gave `Schedule`, `SchedulingService.createSchedule`, the translatable command class calling `SchedulingCommands.handler()`, the erased `SchedulingCommandHandling` with `ScheduleRules`, the frontend helpers `ScheduleForm`, `ScheduleDates`, `ScheduleOccurrences`, `ScheduleCalendar`, `ScheduleCsv`, the overview with its form and calendar, and the component `CalendarDay`, whose entries are plain `GemText`s carrying a text only.
- A command argument that is a domain object arrives as its identifier (`scheduleGemId`), as in `StopSimulation`; the manager has `deleteSchedule(Long)` and an observer hook `notifyScheduleDeleted(Long)` besides `notifyScheduleAdded`.
- The overview follows added schedules by handing on a copy of the manager's list (never a copy of its own copy). Changes of a schedule's attributes are seen through an all-changes observer on each schedule, as the run list does.
- A date input hands the page `yyyy-MM-ddT00:00:00`; a time input may hand over a similar longer text, which the form reduces.
- `Event<T>` parameters let a nested component notify its parent; the details of a run (`RunDetails`) show a component with its own actions inside a `GemDialog` selected by an identifier kept as a `String` page parameter.
- The generated empty page methods named in a `.gui` file must not clash with generated getters of an instance; a private static helper called from a template-reachable method breaks the generated TypeScript.

## Goals / Non-Goals

**Goals:**

- The confirmation rule and the next occurrence as plain, JVM-tested Java; the backend decides the confirmation, so a client cannot confirm by other means.
- Lists, calendar and details that stay consistent with the data without reloading.

**Non-Goals:**

- Slot suggestions, the transfer to monitoring, the time-planning view.

## Decisions

**Commands.** `SchedulingService` gains `saveSchedule(Schedule schedule, String description, String machine, String startDate, String startTimeOfDay, int duration, String durationUnit, int repeatEvery, String repeatUnit, boolean applyToMonitoring, boolean timePicked)` and `deleteSchedule(Schedule schedule)`; the generated commands take `scheduleGemId`. Both are thin translatable classes calling new methods of `SchedulingCommands.Handler`; `SchedulingCommandHandling` does the work under `DomainWriter.LOCK`. A save looks the schedule up by its identifier; if there is none, or `ScheduleRules` (extended by the time-of-day check `HH:mm`, 00:00 to 23:59) finds a problem, it changes nothing. Otherwise it sets all fields in one go and decides the confirmation by `ScheduleRules.confirmed(wasConfirmed, storedTimeOfDay, newTimeOfDay, timePicked)`: true if it was confirmed, if the picked flag is set, or if the times of day differ; `exactTimeSpecified` is only ever set to true. A delete calls the manager's `deleteSchedule` for the identifier.

**Next occurrence.** `ScheduleOccurrences` gets `nextAtOrAfter(start, every, unit, now)`: for hours, days and weeks the first k with start + k × step at or after now (k = 0 while now is not after the start), by division; for months and years the month difference between the start and now gives a first guess k, which is moved to the first occurrence at or after now with the clamped month arithmetic of the calendar. It has no horizon. `now` is the minute number of the local time.

**Lists.** `ScheduleLists` in `gui/logic` gives `confirmed(schedules, now, limit)` (confirmed schedules sorted by next occurrence, ties by identifier, at most `limit` = `UiConstants.PREVIEW_COUNT`, 3) and `unconfirmed(schedules, limit)` (by identifier), and the texts of an entry (machine display name, `30 minutes`, the date and time `yyyy-MM-dd HH:mm`, the warning mark). The page asks for `now` from one method that reads the browser's clock through a `@jsweet.lang.Replace` body, like today's date, so a test can fix it. The list instances stay the same while their content does.

**Calendar entries are buttons.** `CalendarDay` draws each occurrence as a `GemButton` named after its machine and tells its parent which schedule was selected through an `Event<String>` parameter carrying the identifier as text. A `.gui` iteration cannot name a plain Java class (the generator reports `Cannot find symbol`), so the day iterates over strings of the form `"<scheduleId>:<label>"` that `ScheduleCalendar.entryTexts` builds and `entryId`/`entryLabel` take apart. The machine colours are applied to the button as before (`styles.scss` rules for `.xEntry .gem-button`).

**Details display, editing in the page.** `ScheduleDetails(schedule)` only shows the details and, while the schedule is unconfirmed, the hint. The page shows it in a `GemDialog`, chosen by the schedule's identifier as a `String` page parameter (a schedule that is gone closes the dialog), and holds the edit form itself: description, machine, start date, time of day (an input of type time, reduced to `HH:mm`), duration with unit, interval with unit, a checkbox for applying to monitoring, and its messages as a list of lines. A nested component's own `init` runs before its inputs arrive, so state that must be prefilled from the schedule belongs to the page. The page sends `saveSchedule` with the picked flag false and `deleteSchedule`, closes the form on success, and keeps the form and shows the messages when a command is refused. The unconfirmed list opens the dialog directly in edit mode. The dropdowns of the form get option lists of their own with the current value first, because a built dropdown selects and reports its first option.

**Live.** The overview watches each schedule with an all-changes observer and, as in the run list, hands on a copy of the manager's list when something that affects the display changed; `notifyScheduleDeleted` does the same and closes the dialog of a deleted schedule. The details component reads the schedule through its parameter, so saved values appear in it.

**Tests.** Plain JVM tests: `nextAtOrAfter` (before the start, exactly now, between occurrences, every unit, month-end clamping, beyond two years), the list helpers (limit, order, ties, unconfirmed, texts), `ScheduleRules` (time-of-day check, every row of the confirmation rule), the time reduction. Mock tests with the generated setup: the commands (a save changes all fields and confirms by each rule, a date-only change stays unconfirmed, the same time again stays unconfirmed, the picked flag confirms, confirmed stays confirmed, invalid saves change nothing, unknown identifiers change nothing, delete by identifier leaves the others), the page (lists, selection, edit form, live changes) and the details component. Browser checks: AC-13's schedule listed as unconfirmed, entering a new time confirms it and removes the marks, deleting removes it from calendar and lists, and a selection of an occurrence.

## Risks / Trade-offs

- [A component event may not reach the page, or its argument type may be translated differently] → `Event<String>` with the identifier as text; a mock test calls the generated consumer, and the browser check selects an occurrence (verified: the event reaches the page).
- [A dropdown that is built again clears its value] → option lists with the current value first (found and fixed in the browser check).
- [A time input may hand over `HH:mm:ss`] → the form reduces any text longer than five characters that starts with `HH:mm`; the browser check types a time.
- [A running list depends on now, which moves on] → the lists are recomputed whenever a schedule changes or the page redraws; they are not refreshed by a clock (a note in the project docs).
- [Each schedule's observer and the list copy could trigger many redraws] → the page compares the new list with the one it shows and hands it on only when it differs.
- [Two clients could save at once] → every save holds the domain lock and sets all fields together; the later one wins.
- [An old browser state after a delete] → the details close when their schedule is no longer in the list.
