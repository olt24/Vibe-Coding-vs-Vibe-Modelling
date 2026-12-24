# Proposal

## Why

Schedules say when a machine is maintained, but the monitored machines still show "Never" and "Unknown", so the health score stays unknown.

## What Changes

- Applied schedules set a machine's last maintenance and maintenance due, after which the health score is recomputed.
- The transfer runs when a schedule is saved, when an applied one is created and every 30 minutes.

## Capabilities

### New Capabilities
- `maintenance-transfer`: which dates applied schedules give a machine and when they are transferred.

### Modified Capabilities

## Impact

- Backend only: the schedule service, a new transfer with its timer, wiring at start; backend and frontend (mock) tests; README.
- No change to the model or the UI.
