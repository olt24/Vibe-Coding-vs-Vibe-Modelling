# Proposal

## Why

The simulation model (step 09) computes exact results instantly, but the user must start runs, watch them take real time (plant time divided by the speed modifier), keep their results (DAT-3) and read them back. This step runs the model on threads in real time, persists the runs and serves them over REST, so the later steps (stop, logs, UI) have a verified run engine.

## What Changes

- REST `POST /api/simulations`, `GET /api/simulations` and `GET /api/simulations/{id}` with strict validation of the run request (SIM-1, I-9) and the defaults for missing keys (SIM-9).
- A run service: one virtual thread per run and per active slot; full runs work slot after slot and end at the first permanent failure, partial runs work in parallel (MOD-2, MOD-3); real-time pacing with absolute deadlines through a `RealPacer`; a 250 ms tick that persists progress.
- Persistence of `Simulation`, `SimConfig`, `SimMachine` and `SimMachineResult` in H2 with generated ids; runs are never deleted.
- Real-time and run-level results (real durations, run duration, total and average consumption, machine count, failure reason).
- `ModelRunner`'s first-failure selection becomes a shared helper.
- No UI, stop, restart, export, import, estimate or action logs yet.

## Capabilities

### New Capabilities
- `simulation-run-service`: running, pacing, persisting and finishing simulation runs.
- `simulation-api`: the request format, validation and REST endpoints of runs.

### Modified Capabilities

## Impact

- New classes in the `simulation` package (parser, real pacer, repository, service, controller, views); `schema.sql` gets four tables; tests (JUnit and MockMvc, including real-time acceptance runs).
- Machines, statistics, push and UI are unchanged. The service has no dependency on the monitoring package (ING-7).
- Covers SRS: SIM-3, MOD-2, MOD-3, MOD-4, MOD-8, PER-3, PER-4, ING-7, DAT-1, DAT-2, DAT-3, AC-5 to AC-8.
