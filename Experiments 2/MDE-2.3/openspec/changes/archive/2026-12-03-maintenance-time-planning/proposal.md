# Proposal

## Why

The time-planning view is still empty. It is to give a first impression of choosing maintenance hours from a throughput timeline (SCH-9, AC-16 of the SRS), as a prototype with simulated data.

## What Changes

- The user picks a machine and sees a simulated hourly throughput timeline of the current month.
- The view names the best and second-best maintenance hour with date, hour, throughput and error rate.
- It lists all schedules, read-only.
- A suggested hour can be applied as a draft that exists on this view only.

## Capabilities

### New Capabilities

- `maintenance-time-planning`: the prototype view with the simulated timeline, the suggested maintenance hours and drafts.

### Modified Capabilities

None.

## Impact

Frontend only: a plain Java helper in `gui.logic`, the page `gui.scheduling.TimePlanning`, first use of `GemTimeSeriesChart` (its serialisers are registered in the application component). No model, command or backend change.
