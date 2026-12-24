## Why

The engine, the results and the storage of runs exist, but nothing in the application can start a run. SRS SIM-1 to SIM-6 ask for runs that a user starts and stops, that advance at s times real time and that are stored.

## What Changes

- The domain model gains the singleton `SimulationService` with the state of the active run as synchronised attributes and the methods `startRun(…)` and `stopRun()`.
- Starting checks the ranges of Table 3.2, allows at most one active run, stores the run at once and simulates it at s times real time, publishing progress as it goes.
- A run ends at its duration or when stopped; its results are then stored.
- A backend that shuts down ends an active run and stores its results; one that crashed marks the interrupted run as ended at the next start.
- Run starts and ends and overheating events are logged.
- Out of scope: any UI (steps 14 to 17), package tracking and simulated twins.

## Capabilities

### New Capabilities

- `run-control`: starting, pacing, progress, stopping and ending of simulation runs.

### Modified Capabilities

None.

## Impact

- `models/Ftdt.umlp`: one singleton service. The schema changes.
- Backend: two hand-written commands, a run controller and pacing in `ftdt.sim`, a runner bean in `ftdt.service`, `RunStore` gains the closing of an interrupted run.
- A local database in `backend/data/` has to be set aside.
