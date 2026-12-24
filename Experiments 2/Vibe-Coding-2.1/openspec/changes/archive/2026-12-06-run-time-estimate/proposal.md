## Why

Before starting a run the user cannot tell how long it will take, and a run at speed 1 can occupy the line for hours. The SRS asks the form to show the estimated plant and real time while the user edits, and to flag long ones (SIM-2, MOD-9, AC-11).

## What Changes

- A pure function estimates plant time and real time of a run from the form values (MOD-9).
- The new-run form shows both estimates, updating with every edit, and a flag when the real time is above 10 minutes.
- No estimate is shown while there is no workpiece, no machine in a partial run, or an invalid number.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-overview`: the form shows the run-time estimate.

## Impact

Frontend only: a new function and its tests, and the run form. No API, backend or data change. Colour surcharges stay out of the estimate (PLAN.md).
