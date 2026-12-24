# Proposal

## Why

Simulation runs must be stored permanently with their parameters and results (SRS Table 5.1, Figure 3), so that they survive restarts and can later be listed, compared and used for optimisation. Everything that follows (the engine, the run control, the analysis pages and the optimiser) reads and writes runs, so the data model and a single, safe way to write it come first. Nothing may delete a run (SIM-9).

## What Changes

- `models/Ftdt.umlp` gets three classes `SimulationRun`, `SimulationParameters` and `MachineResult` and two compositions with the short roles `run`, `params` and `results`; a run always has one parameter object and exactly six machine results.
- A backend helper `ftdt.sim.RunStore` with `createRun` (stores a running run with its parameters and six empty results) and `finishRun` (writes the final results and ends the run), using only the generated builders and manager, plus small plain value classes for the parameters and results it takes.
- Runs are never deleted anywhere in the code.
- The first task is a spike on the generated API: whether the mandatory two-way composition can be built at all and in which order, whether `timeEnded` can stay unset, and how the list attributes are written and read. The outcome decides how `RunStore` creates the objects.
- **BREAKING (local data):** the schema changes, and there is no schema migration, so the development database `data/` must be deleted before the next start. It only holds live twins, snapshots and samples, which the replay recreates.
- No UI change.

## Capabilities

### New Capabilities
- `run-data`: the persistent storage of simulation runs: a run with its parameters and six machine results, created at the start and completed at the end, with database-generated ids, surviving restarts, and never deleted.

### Modified Capabilities

None.

## Impact

- Model: `models/Ftdt.umlp` (a model change needs a backend restart and the 63-byte schema check).
- Backend: new `ftdt/sim/RunStore.java` and value classes; tests under `backend/src/test/java/ftdt/sim`.
- No frontend change; no build file change.
- Covers DAT-1, DAT-2, DAT-3, CON-4, SIM-9.
