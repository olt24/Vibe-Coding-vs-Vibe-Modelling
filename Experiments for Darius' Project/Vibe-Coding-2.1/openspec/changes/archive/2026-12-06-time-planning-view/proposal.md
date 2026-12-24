## Why

The time-planning view is only a title. The SRS asks for a prototype that lets the user pick a machine, shows its simulated hourly throughput for the current month with the best and second-best maintenance hour, lists all schedules read-only and lets a suggested hour be noted as a draft (SCH-9, AC-16).

## What Changes

- The backend computes a machine's hourly timeline of the current month from a seeded generator, so it never changes, and picks the best and second-best hour (`GET /api/schedules/timeline?machine=<key>`).
- `/scheduling/time-planning` shows a machine picker, a Plotly timeline, the two suggested hours with an "Apply" action, the drafts and all schedules read-only.
- Applying a suggestion records a draft in the open view only; no schedule is created or changed and no write endpoint is called.

## Capabilities

### New Capabilities

- `time-planning`: the timeline of a machine's month, its best hours, and the view that shows them with drafts.

### Modified Capabilities

None.

## Impact

Backend: a timeline generator, a new read-only endpoint. Frontend: the time-planning component and a chart helper. README documents the endpoint and the view. No database change.
