# Proposal

## Why

A schedule can be created and seen in the calendar, but it cannot be looked at closely, corrected or removed, and nothing says which maintenance is due next or which schedules still need their time fixed. SRS SCH-3, SCH-4 and SCH-5 ask for two lists beside the calendar, details of an occurrence with edit and delete actions, and editing with the rule that decides when a schedule counts as confirmed (the warning marks of step 15 disappear only then).

## What Changes

- Beside the calendar, a list of up to 3 confirmed schedules ordered by their next occurrence (the first one at or after now), each with machine, duration and that date and time; and a list of up to 3 unconfirmed schedules in the order of creation, each with machine, duration, a warning mark and an action that opens it for editing.
- Selecting an occurrence in the calendar opens the details of its schedule: description, machine, start, duration, interval, whether it is applied to monitoring and, while it is unconfirmed, a hint to fix its time, with actions to edit and to delete it.
- Editing changes all fields of the create form with the same checks, the start date and a freely entered time of day, and whether the schedule is applied to monitoring. Saving confirms the schedule if it already was confirmed, if the time of day differs from the stored one, or if the save says a time was picked (a flag that the slot suggestions of step 17 will set; the form here never sets it). A confirmed schedule never becomes unconfirmed again, and a date-only change leaves an unconfirmed schedule unconfirmed.
- The service gains the commands `saveSchedule` and `deleteSchedule`, which address a schedule by its identifier; a save that fails its checks changes nothing.
- The calendar, both lists and an open detail view update live when a schedule is saved, confirmed or deleted.
- The next occurrence, the list selection and the checks are plain Java helpers on the frontend, tested on the JVM.

Out of scope: slot suggestions and the peak window (step 17), the transfer of maintenance dates to monitoring (step 18), the time-planning view (step 20).

## Capabilities

### New Capabilities

- `schedule-lists`: the lists of confirmed and unconfirmed schedules beside the calendar and the next occurrence they are ordered by.
- `schedule-editing`: occurrence details, editing with its checks, the confirmation rule and deleting.

### Modified Capabilities

None.

## Impact

- Model `models/Dtps.umlp` (the backend must be restarted after it changes): two more methods of `SchedulingService`, their generated commands and the hand-written command classes; the backend handler and its rules.
- Frontend: `gui/scheduling/SchedulingOverview.gui` with its Java class, a reusable details component, a changed calendar-day component whose entries are buttons that report their selection, helper classes in `frontend/src/main/java/gui/logic`, styles for the entries as buttons, tests in `frontend/src/test/java`.
