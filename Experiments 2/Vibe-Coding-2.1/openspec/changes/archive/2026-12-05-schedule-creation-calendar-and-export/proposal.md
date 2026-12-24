# Proposal

## Why

Recurring maintenance cannot be planned at all yet; the scheduling overview shows only its title.

## What Changes

- Schedules are stored; `GET` and `POST /api/schedules` list and create them.
- Their occurrences up to two years from each start are served for a range of days, and all schedules can be downloaded as `schedules.csv`.
- The scheduling overview gets a creation form, a month calendar and the export.
- A `schedules` message tells open views to load again.
- `README.md` documents them.

## Capabilities

### New Capabilities
- `schedules`: what a schedule is, creating and listing it, its occurrences and the CSV export.
- `schedule-calendar`: the creation form, month calendar and export in the UI.

### Modified Capabilities
- `live-updates`: changes of schedules are announced.

## Impact

- Backend: new package `scheduling/`, one table, four endpoints.
- Frontend: `scheduling/` gets its overview; the Material datepicker is used for the first time.
- Covers SRS SCH-1, SCH-2, SCH-7, DAT-1, DAT-2 and AC-13 except the list of unconfirmed schedules, which follows with editing.
