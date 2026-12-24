## Why

FT-DT has to store every simulation run with its parameters and results (SRS Table 5.1, Figure 3) before runs can be started, listed, compared or learned from. So far only twins, snapshots and activity samples are stored.

## What Changes

- The domain model gains `SimulationRun`, `SimulationParameters` and `MachineResult`: every run has exactly one set of parameters and six machine results.
- A backend helper `ftdt.sim.RunStore` stores a run with its parameters at its start (flagged running, with six empty machine results) and its results at its end.
- Runs survive a restart, get unique positive IDs from the database in order of creation, and nothing in the code deletes them.
- Out of scope: running a simulation, computing results, validating parameter ranges, and any UI.

## Capabilities

### New Capabilities

- `run-storage`: what is stored about a simulation run, when it is written, and how long it is kept.

### Modified Capabilities

None.

## Impact

- `models/Ftdt.umlp`: three classes and two compositions. The database schema changes, so an existing local database in `backend/data/` has to be deleted.
- Backend: new `ftdt.sim.RunStore` with plain value types for its input, and tests.
- No new dependencies.
