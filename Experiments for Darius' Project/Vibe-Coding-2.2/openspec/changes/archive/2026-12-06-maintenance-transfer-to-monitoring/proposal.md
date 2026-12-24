# Proposal

## Why

Schedules and monitoring are still separate: a schedule marked "apply to monitoring" changes nothing on the machines. Monitoring should show when a machine was last maintained and when maintenance is due, and the health score should follow (SCH-8, MON-6, AC-15).

## What Changes

- A transfer of maintenance dates from the applied schedules to the monitored machines: after every save of an edited schedule (and on creating an applied one) and every 30 minutes (`MAINTENANCE_APPLY_INTERVAL`).
- Per machine with at least one applied schedule: `lastMaintenance` is the date of the latest occurrence at or before now ("Never" if none), `maintenanceDue` the date of the earliest occurrence after now ("Unknown" if none); other machines keep their values.
- The health score is recomputed and changed machines and statistics are pushed, so dashboard and details update without a reload.
- `OccurrenceCalculator` gains the occurrence before and after a moment, not limited by the calendar horizon.

## Capabilities

### New Capabilities
- `maintenance-transfer`: the transfer rules, triggers and effects on monitoring.

### Modified Capabilities

## Impact

- New `MaintenanceTransfer` in the `scheduling` package, called by `ScheduleService`; it uses the existing `MonitoringStats.applyMaintenance`, which persists the machine, pushes it and recomputes the health score.
- No UI change: the existing live views show the new values.
- Covers SRS: SCH-8, MON-6, AC-15.
