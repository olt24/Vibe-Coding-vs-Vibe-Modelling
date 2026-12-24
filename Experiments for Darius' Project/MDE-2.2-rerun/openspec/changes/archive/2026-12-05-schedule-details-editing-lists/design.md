# Design

## Context

`SchedulingOverview` holds the form, the export and `MonthCalendar`; schedules are only created. MontiGem recalculates a view's value when something it reads by attribute path changes, but a loop or a hand-written method that reads attributes of listed objects is recalculated only when its list changes. Time and date inputs hand over `yyyy-MM-ddTHH:mm:ss`.

## Goals / Non-Goals

**Goals:**
- Rules of confirmation in one backend place; list ordering as plain Java.

**Non-Goals:**
- Slot suggestions (next step, only the "time was picked" flag), transfer of maintenance dates.

## Decisions

**Service.** `saveSchedule(scheduleId, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit, applyToMonitoring, timeWasPicked)` and `deleteSchedule(scheduleId)`, the identifier being the `gemId`. `ScheduleService` validates everything before it changes anything and computes the confirmation from the stored values.

**Composition.** `ScheduleBoard(schedules)` on the overview holds the calendar, the side lists, the export and the dialog with its state (selected identifier, open, editing). A calendar entry becomes a button and reports its schedule; the unconfirmed list reports one to be edited. The dialog shows the chosen schedule through a loop over at most one, with `ScheduleDetails` or `ScheduleEditor`, and says so if that schedule is deleted meanwhile. The editor copies the schedule into its own fields once, so that a change elsewhere does not overwrite what is being typed.

**Following changes.** A hidden `ScheduleWatch` per schedule shows a value computed from all its attributes read by path, so MontiGem recalculates it on any change; when the result differs from the last one it reports it, the board raises a revision and hands its parts a new list. This uses only MontiGem's own observation.

**Next occurrence** is computed in `gui.logic.CalendarDates` on the unlimited series. "Now" is the browser's local time from one overridable method; the confirmed list is recalculated every 30 s, so that a passed occurrence moves on, and the timer ends with the component.

**Layout.** The side lists stand right of the calendar and wrap below it on a narrow window. The dialog is styled in the global stylesheet like the other dialogs.

## Risks / Trade-offs

- The watcher relies on how the generator observes attributes; only the browser shows it works.
- Deleting asks for no confirmation; the specification asks for none.
