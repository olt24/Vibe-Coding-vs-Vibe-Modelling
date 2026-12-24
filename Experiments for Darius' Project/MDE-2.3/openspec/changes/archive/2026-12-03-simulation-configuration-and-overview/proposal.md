## Why

Runs can be started, stopped and restarted by command, but no view offers it: the simulation overview shows only its heading. Users need to configure a run and see all runs (SRS SIM-1, SIM-3, SIM-4).

## What Changes

- The simulation overview gets a new-run form with every parameter of SRS Table 3.3 and its default; the speed can be chosen only from the preset values.
- Before a run is created the UI refuses a blank name, no workpiece, an error chance above 100 % and a partial run without machines, each with a message naming the problem; a value outside its range in another field is refused with a message naming the field (I-24).
- A valid configuration calls `startSimulation`.
- The overview lists all runs with identifier, status, name, duration, number of machines, total consumption and mode, updates without reload, filters by status and sorts by start time, status or name in either direction, newest first by default (I-25).

## Capabilities

### New Capabilities

- `simulation-overview`: configuring a new run in the UI and listing, filtering and sorting runs.

### Modified Capabilities

None. `simulation-runs` already defines the start action.

## Impact

- New GUI model, styles and hand-written Java under `frontend/src/main/gui/gui/simulation`, `frontend/src/main/java/gui/simulation` and `gui/logic`.
- New tests in `frontend/src/test/java`.
- No change to the domain model or the backend.
