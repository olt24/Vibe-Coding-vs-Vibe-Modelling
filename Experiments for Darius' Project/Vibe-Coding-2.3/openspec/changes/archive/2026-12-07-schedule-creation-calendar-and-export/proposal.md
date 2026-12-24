# Proposal

## Why

The scheduling area is empty: users cannot plan recurring maintenance. SCH-1, SCH-2 and SCH-7 ask for creating schedules, seeing every occurrence in a month calendar and exporting the schedules as CSV. Later steps (editing, slot suggestions, transfer to monitoring) build on this.

## What Changes

- Schedules are persisted with a generated ID; `GET` and `POST /api/schedules`, `GET /api/schedules/occurrences` and `GET /api/schedules/export` are added.
- A WebSocket `schedules` message tells open views to load again after every change.
- The `/scheduling` view gets a create form, a month calendar with previous, next and today, and an export button.

## Capabilities

### New Capabilities
- `schedule-management`: what a schedule holds, how it is created and checked, how its occurrences are calculated and how schedules are exported.
- `schedule-calendar`: the scheduling view with the create form, the month calendar and the export button.

### Modified Capabilities
<!-- none: `schedules` is a new push message described in schedule-management -->

## Impact

- Backend: new package `scheduling`, new table `schedule`.
- Frontend: `scheduling/` (form, calendar), `core/live-data.service.ts`, date adapter in `app.config.ts`.
- Tests (JUnit, Karma, Playwright) and README. No new dependency.
- Lists, details, editing and deleting are step 17.
