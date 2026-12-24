# Proposal

## Why

The simulation model of step 09 runs only in tests: nothing starts a run, keeps it, shows its progress to clients or lets the user stop and repeat it. The simulation views (steps 11 to 14) need runs as data that every open view sees (SRS SIM-3, SIM-6, DAT-1 to DAT-3).

## What Changes

- The model gains the entities of SRS Table 5.1 for runs: `Simulation`, its `SimConfig`, the slots (`SimMachine` with five subtypes and their internal attributes) and their `SimMachineResult`, with the enums they use.
- A service with three commands: start a run from the parameters of SRS Table 3.3, stop a running run, and restart an ended one.
- Starting creates a RUNNING run with its configuration, its seed and its slots, and runs the model at once; several runs can be active.
- While a run works, its slots, results, log and duration reach every client by themselves: values within 200 ms, log text and duration every second.
- Runs are never deleted; a restart keeps the old run and repeats it with the same seed.
- Runs never change a monitored machine or the global statistics.

No view changes: step 11 builds the form and the list.

## Capabilities

### New Capabilities

- `simulation-runs`: how a run is started, kept as data, shown to clients while it works, stopped, restarted and kept afterwards.

### Modified Capabilities

None.

## Impact

- Model `models/Dtps.umlp` (the backend must be restarted after it changes), the generated domain code, commands and test setup.
- Backend: a service with its commands, and the publisher that writes progress through `DomainWriter`; the test mock gains the list of the abstract slot class.
- Tests with the generated mock setup in `frontend/src/test/java` and plain tests in `backend/src/test/java`.
- Nothing in the UI changes. Data of existing entities and the monitoring views are not touched.
