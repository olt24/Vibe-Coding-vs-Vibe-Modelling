## Why

The simulation overview lists runs but shows nothing of what happens inside one, and a run can be stopped or restarted only by command (SRS SIM-5, SIM-6, SIM-7).

## What Changes

- Each run in the list can be opened. Its details show the simulation identifier, a status summary, the mode and, per slot, the slot key, processed and total workpieces, the current state and the action log, collapsed until the user shows it.
- A running run offers stop, an ended run offers restart.
- A view renders at most 400 log lines per slot; details update without reload and stay available after the run ends.

## Capabilities

### New Capabilities

- `simulation-run-details`: looking into a run, and stopping and restarting it, in the UI.

### Modified Capabilities

None. `simulation-runs` already defines stop, restart and the stored logs; `simulation-overview` keeps its requirements.

## Impact

- New GUI models, styles and hand-written Java for the run and slot details; the run list gets a button per run.
- New tests in `frontend/src/test/java`.
- No change to the domain model or the backend.
