# Proposal

## Why

The time-planning view is an empty page; there is no prototype yet of planning maintenance by a machine's expected load.

## What Changes

- The view shows a simulated hourly throughput of a chosen machine for the current month.
- It names the best and second-best maintenance hour and lets the user note one as a draft on the view.
- All schedules are listed there, read-only.

## Capabilities

### New Capabilities
- `maintenance-time-planning`: the simulated timeline, the suggested hours, the draft and the schedules shown.

### Modified Capabilities

## Impact

- Frontend GUI, logic and tests; the time series chart's serialisers in `frontend/config`; README. No change to the model or the backend.
