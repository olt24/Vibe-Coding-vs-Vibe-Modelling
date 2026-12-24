# Proposal

## Why

Schedules can be created, edited and confirmed, and each carries an "apply to monitoring" flag, but nothing reads it: the monitored machines still show `Never` and `Unknown` for their last and next maintenance, and the health score stays unknown. SRS SCH-8 asks DTPS to transfer maintenance dates from the applied schedules to monitoring, and MON-6 to recompute the health score after it.

## What Changes

- A backend transfer sets, for each machine (found by its schedule key) that has at least one schedule applied to monitoring, `lastMaintenance` to the `yyyy-MM-dd` date of the latest occurrence at or before now over those schedules (`Never` if there is none) and `maintenanceDue` to the date of the earliest occurrence after now (`Unknown` if there is none). Machines without an applied schedule keep their values. The health score is then recomputed.
- Occurrences come from the unlimited series, not limited by the calendar's two-year horizon (I-4), with the date rules of the calendar (I-6): occurrence k is the start plus k times the interval, months and years keep the day of the month and are clamped to the last day of a shorter month, hours to weeks are wall-clock arithmetic. Now is the local time of the machine running DTPS (I-7).
- The transfer runs when a schedule is created with apply to monitoring (the create form never sets the flag, I-2, but the backend logic honours it), whenever any schedule is saved, and every `MAINTENANCE_APPLY_INTERVAL` (30 minutes of real time, the first run one period after start). Deleting a schedule triggers nothing at once (I-3). The period is a parameter, so tests can use a short one.
- The monitoring views already show the two dates and the dashboard the score; they change by themselves.

Out of scope: the time-planning view (step 20) and any change to the schedule screens.

## Capabilities

### New Capabilities

- `maintenance-dates`: the latest and the earliest occurrence of a schedule around now, over the unlimited series.
- `maintenance-transfer`: when the transfer runs and what it writes to the machines and the health score.

### Modified Capabilities

None.

## Impact

- Backend only: a new plain-Java helper for the occurrences and the transfer (erased, in `backend/src/main/java/dtps`), `MAINTENANCE_APPLY_INTERVAL` in `DtpsConstants`, calls from `SchedulingCommandHandling` after a create with the flag and after every save, the periodic task started with the other timers in `DtpsServerApplication`, tests in `backend/src/test/java` and `frontend/src/test/java` (the latter for tests that need the domain manager and for the cross-check with the frontend's occurrence logic). No model or GUI change.
