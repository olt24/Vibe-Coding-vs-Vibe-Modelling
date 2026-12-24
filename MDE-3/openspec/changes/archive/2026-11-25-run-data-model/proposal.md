# Proposal

## Why

Simulation runs must be stored with their parameters when they start and with their results when they end, and they must survive restarts and never be deleted (DAT-1, DAT-2, DAT-3, SIM-9). The run control of step 13 and the analysis pages build on this storage, so the data model and a small, tested store for creating and finishing runs come first, before any simulation logic exists.

## What Changes

- `models/Ftdt.umlp` gets the entities of SRS Table 5.1 and Figure 3: `SimulationRun` (name, creation and end time, real duration, the parameter vector of OPT-3 step 2, the stored results of Table 4.3, a running flag), `SimulationParameters` (days, hours, minutes, speed multiplier, package generation interval, the six machine power multipliers in process order) and `MachineResult` (machine name, energy, overheating counter, processed steps).
- A run owns exactly one parameter object and six machine results, expressed as two compositions with short role names.
- New plain-Java store `ftdt.sim.RunStore` over the generated builders: `createRun(parameters, startTime)` stores a run with its parameters and six empty machine results, flagged as running; `finishRun(runId, results, endTime, realDurationMs)` writes the results Table 5.1 lists and clears the running flag.
- Two small plain input holders, `RunParameters` and `RunResultValues`, so the store and its later users need no framework types.
- Runs are never deleted anywhere in the code.
- No user interface and no simulation logic in this change.

## Capabilities

### New Capabilities
- `run-storage`: persistent storage of simulation runs with their parameters and per-machine results, created when a run starts and completed when it ends, with unique database-generated ids, surviving restarts and never deleted.

### Modified Capabilities

(none)

## Impact

- Model: `models/Ftdt.umlp` (new classes and two compositions); the generated backend and frontend code and the SQL schema change; the standing schema check (63-byte limit) is re-run.
- Backend: new `ftdt.sim.RunStore`, `RunParameters`, `RunResultValues` and tests (mock-based and database-backed).
- No frontend page change, no schema migration (the development database file is recreated; MontiGem never migrates a schema).
- Covers DAT-1, DAT-2, DAT-3, CON-4, SIM-9.
