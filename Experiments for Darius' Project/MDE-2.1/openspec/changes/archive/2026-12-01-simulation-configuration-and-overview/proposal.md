# Proposal

## Why

Runs can be started, stopped and restarted by command and are kept as data (step 10), but the user has no way to start one or to see them: the simulation overview is an empty page. SRS SIM-1, SIM-3, SIM-4 and DAT-2 need a form with the parameters of Table 3.3 and a list of runs that follows them live.

## What Changes

- The simulation overview gets a form for a new run with every parameter of SRS Table 3.3 and its default, checked before anything is sent; four problems (blank name, no workpiece, an error chance above 100 %, a partial run without a machine) are refused with a message that names them, and nothing is created.
- Starting sends the `startSimulation` command with the form's values.
- The overview lists all runs with identifier, status, name, duration in s, number of machines, total consumption in Wh and mode, updating while a run works; the list can be filtered by status and sorted by start time, status or name in both directions, newest first by default.
- The checks, defaults, texts, filter and sort are plain Java helpers on the frontend, tested on the JVM.

Out of scope: the estimated time while configuring (step 19), run details, stop and restart buttons (step 12), export and import of a configuration (step 13), comparison (step 14).

## Capabilities

### New Capabilities

- `simulation-overview`: the form for a new run, its defaults and checks, and the live, filterable, sortable list of runs.

### Modified Capabilities

None.

## Impact

- Frontend: `gui/simulation/SimulationOverview.gui` with its Java class and a style file; helper classes in `frontend/src/main/java/gui/logic`; tests in `frontend/src/test/java`.
- No model, backend or command change; the page uses the commands and data of step 10.
