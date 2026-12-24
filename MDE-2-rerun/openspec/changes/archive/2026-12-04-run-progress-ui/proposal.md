## Why

A run can be started from the browser, but nothing shows that it is running or how far it is. SRS SIM-6 asks that a run is flagged while active and SIM-7 that the UI shows its progress, on every view.

## What Changes

- A banner on every page while a run is active: elapsed and total simulated time, percentage done, a progress bar, expected, generated and completed packages and overheating events.
- The same block in full size on the simulation page.
- When no run is active, a message names the run that ended last.
- Out of scope: opening the results of the ended run (step 18, when a results view exists), package tracking (step 16).

## Capabilities

### New Capabilities

- `run-progress`: how the UI shows that a run is active, how far it is, and that it has ended.

### Modified Capabilities

None.

## Impact

- Frontend only: two new components with styles, `NavContainer` and `Simulation.gui`, GUI tests. No model, backend, schema or dependency change.
