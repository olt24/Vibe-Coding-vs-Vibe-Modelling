# Proposal

## Why

Schedules marked "apply to monitoring" have no effect yet, so no machine ever has maintenance dates and the health score stays unknown (SCH-8, MON-6, AC-15 of the SRS).

## What Changes

- The backend transfers maintenance dates of applied schedules to the monitored machines: when a schedule is created with apply to monitoring, when any schedule is saved, and every 30 minutes.
- After each transfer the health score is recomputed.
- Deleting a schedule transfers nothing at once.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `maintenance-scheduling`: adds the transfer of maintenance dates to monitoring and its triggers.

## Impact

Backend only: new classes in `dtps.schedules`, a constant, and the start-up wiring in `DtpsServerApplication`. No model, command or UI change; the monitoring views and the dashboard already show the attributes and follow the backend.
