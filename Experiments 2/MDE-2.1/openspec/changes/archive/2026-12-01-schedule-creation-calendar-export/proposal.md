# Proposal

## Why

DTPS plans recurring maintenance of the line, but no schedule can be created, seen or taken out of the application: the scheduling overview is an empty page and the model has no schedule. SRS SCH-1, SCH-2, SCH-7 and AC-13 ask for creating a schedule from a form, seeing every occurrence of every schedule in a month calendar and exporting the schedules as a CSV file. The later steps (details, editing, suggestions, transfer to monitoring, time planning) all build on this data and calendar.

## What Changes

- The model gains the entity `Schedule` with the attributes of SRS Table 5.1 (`description`, `machine` as schedule key, `duration`, `durationUnit`, `repeatEvery`, `repeatUnit`, `startTime`, `exactTimeSpecified`, `applyToMonitoring`) and the service `SchedulingService` with the command `createSchedule`.
- The command checks its input again and creates nothing for invalid input; a created schedule starts at 00:00 of its date, is unconfirmed (`exactTimeSpecified` false) and is not applied to monitoring.
- The scheduling overview gets a form to create a schedule (description, machine, start date, duration with unit, interval with unit), checked before anything is sent, which clears after a schedule is created.
- It shows a month calendar with previous, next and today navigation. Every occurrence of every schedule from its start up to two years later (inclusive) is shown, labelled with description and machine, coloured per machine, and marked with a warning on occurrences of unconfirmed schedules.
- It can export all schedules as `schedules.csv`.
- The occurrence arithmetic, the checks and the CSV text are plain Java helpers on the frontend, tested on the JVM; the file download component of step 13 learns the type of the file it hands over.

Out of scope: the list beside the calendar, details, editing and deleting (step 16), suggested slots (step 17), transfer to monitoring (step 18), the time-planning view (step 20).

## Capabilities

### New Capabilities

- `schedule-creation`: schedules as data, creating one, its checks, and the commands behind it.
- `schedule-calendar`: the month calendar with its occurrences, colours and warning marks, and the CSV export.

### Modified Capabilities

None.

## Impact

- Model `models/Dtps.umlp` (the backend must be restarted after it changes), the generated domain code, commands and test setup.
- Backend: the command class of `createSchedule`, a handler that does its work and is installed with the application, the schedule keys.
- Frontend: `gui/scheduling/SchedulingOverview.gui` with its Java class, a reusable calendar-day component, helper classes in `frontend/src/main/java/gui/logic`, styles for the machine colours, tests in `frontend/src/test/java`; `FileDownloadButton` gets a content-type parameter.
