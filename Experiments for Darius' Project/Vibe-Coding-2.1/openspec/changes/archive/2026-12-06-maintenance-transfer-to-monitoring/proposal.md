## Why

Schedules can be applied to monitoring, but nothing carries their dates there: every machine still shows "Never" and "Unknown" and the health score stays unknown (SRS SCH-8, MON-6, AC-15).

## What Changes

- The backend transfers maintenance dates from applied schedules to their machines after every save of an edited schedule, after creating an applied one and every 30 minutes (`MAINTENANCE_APPLY_INTERVAL`).
- `lastMaintenance` is the date of the latest occurrence up to now, `maintenanceDue` that of the earliest one after now, both not limited by the calendar horizon.
- Each transfer recomputes the health score; changed machines and statistics reach open views through the existing pushes.

## Capabilities

### New Capabilities

- `maintenance-transfer`: when and how applied schedules set the maintenance dates of monitored machines.

### Modified Capabilities

- `health-score`: a transfer is an event that recomputes the score.

## Impact

Backend only: a transfer component in the scheduling package, a latest-occurrence calculation, the machine IDs of the schedule keys, and a way to set several machines' dates with one recomputation. No API, database or frontend change.
