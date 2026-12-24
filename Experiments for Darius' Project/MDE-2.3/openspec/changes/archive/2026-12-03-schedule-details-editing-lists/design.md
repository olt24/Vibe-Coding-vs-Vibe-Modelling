## Context

`maintenance-scheduling` covers creation, calendar and export. The scheduling overview is the page, so it is told about added and deleted schedules. `Occurrences.within` stops at the calendar horizon. Domain-object parameters of service operations become identifiers in the commands. MontiGem's date and time inputs pass `yyyy-MM-ddTHH:mm:ss`. A component's own change of a two-way parameter does not reach the page; events do.

## Goals / Non-Goals

**Goals:** side lists, details, editor, save, delete.

**Non-Goals:** slot suggestions (step 17), transfer to monitoring (step 18). A save passes "time was picked" as false.

## Decisions

### Operations
`saveSchedule(Schedule schedule, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit, applyToMonitoring, timeWasPicked)` and `deleteSchedule(Schedule schedule)`; the commands carry the identifier. The backend checks everything before it changes anything and sets only values that differ.

### Confirmation
confirmed = already confirmed, or picked, or new time of day differs from the stored one (I-9).

### Next occurrence
`Occurrences.next(start, every, unit, now)` has no horizon (I-4). Fixed units jump to the first step at or after now; month units count from the start. A next occurrence after the year 9999 counts as none and sorts last. "Now" is the local date and time to the minute, behind a method tests replace. It is read when a list is evaluated; a list is not re-evaluated merely because time passes.

### Following changes
Lists, calendar days and export are built by plain helpers, so the page walks over the schedules first, in a method that returns them. A method without a return value is transpiled without the functions that register what a view watches; with such a helper nothing followed an edit (seen in the browser, invisible to SimulatedGUI tests).

### Views
The overview places calendar and side lists next to each other. Occurrences in the calendar become buttons. One dialog on the page shows `ScheduleDetails` or `ScheduleEditor` for the selected identifier; both ask the page through events to close or to switch to editing. The editor takes the stored values when its schedule is handed to it. In the browser the dialog can create the component before that value has arrived, so filling the fields in `init` left the first editor empty.

### Naming
The GUI DSL does not accept a handler named `remove`, one handler bound in two places of a view, or a helper named like the generated getter of a parameter (`isEditing` for `editing`, which broke only the Angular build).

### Editor fields
The checks of creation (`ScheduleInput`) apply, plus the time. Date and time are taken out of the entries of the inputs.

## Risks / Trade-offs

- [A button per occurrence is heavier than a text] → a month of an hourly schedule is measured in the browser.
- [A deleted object may linger in an open view] → deletion is checked in two tabs.
