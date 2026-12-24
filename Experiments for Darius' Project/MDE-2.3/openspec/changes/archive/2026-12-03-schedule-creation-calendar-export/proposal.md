## Why

DTPS plans recurring maintenance (SRS 3.4), but the scheduling overview shows only its heading and there is no schedule in the domain model.

## What Changes

- The domain model gains `Schedule` (SRS Table 5.1) and `SchedulingService.createSchedule`.
- The scheduling overview gets a create form; invalid input creates nothing, checked in the UI and in the command.
- A month calendar with previous, next and today navigation shows every occurrence of every schedule up to two years after its start, coloured per machine, with a warning mark for unconfirmed schedules.
- All schedules can be exported as `schedules.csv`.

## Capabilities

### New Capabilities

- `maintenance-scheduling`: creating maintenance schedules, showing their occurrences in a calendar and exporting them.

### Modified Capabilities

None.

## Impact

- `models/Dtps.umlp`; new backend package `dtps.schedules`, a command and a browser-safe bridge; wiring at backend start.
- New views under `gui.scheduling`, calendar arithmetic and checks in `gui/logic`, six machine colours in the global styles.
- New tests in `backend/src/test/java` and `frontend/src/test/java`.
