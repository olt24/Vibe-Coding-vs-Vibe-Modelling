# Proposal

## Why

Maintenance is planned in recurring schedules (SCH-1, SCH-2, SCH-7). Nothing of the scheduling area exists yet: no storage, no way to create a schedule, no calendar and no export. This step adds the backend model and the first scheduling view; lists, details and editing follow in step 17.

## What Changes

- Persist `Schedule` (description, machine as schedule key, duration with unit, repeat interval with unit, start time, `exactTimeSpecified`, `applyToMonitoring`) in H2 with generated ids.
- `POST /api/schedules` with strict validation (invalid input creates nothing), `GET /api/schedules` in creation order.
- Occurrence calculation in the backend only: start + k x interval from the original start up to and including start + 2 years (CALENDAR_HORIZON), served by `GET /api/schedules/occurrences?from=&to=`.
- `GET /api/schedules/export`: `schedules.csv` in the exact SCH-7 format.
- A `schedules` WebSocket message after every change.
- UI at `/scheduling`: create form (clears after creating), month calendar with previous, next and today, occurrences coloured per machine with a warning mark for unconfirmed schedules, a CSV export button.

## Capabilities

### New Capabilities
- `schedule-api`: storage, validation, create and list, push.
- `schedule-occurrences`: the occurrence rule and endpoint.
- `schedule-csv-export`: the CSV file.
- `schedule-calendar-ui`: the create form, the calendar and the export button.

### Modified Capabilities

## Impact

- New `scheduling` package, `schema.sql` table `schedule`, `PushService` sends `schedules`, UI scheduling overview, tests (JUnit, MockMvc, Karma, Playwright).
- Covers SRS: SCH-1, SCH-2, SCH-7, DAT-1, DAT-2, AC-13 (except "listed as unconfirmed", completed by step 17).
