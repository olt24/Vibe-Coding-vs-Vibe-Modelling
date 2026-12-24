# Proposal

## Why

The simulation engine works, but nothing runs it: no one can start a run, follow it, stop it or look at it later. This change runs the engine in the backend in real time at the chosen speed and stores every run with its parameters and results, which analysis, suggestions and the user interface will build on (PLAN.md step 11).

## What Changes

- Add an HTTP API to start a run with parameters, stop the active run and read its progress. At most one run is active.
- Check the parameters against Table 3.2 and reject others with a message.
- Advance a run's simulated time at s times real time until it reaches T or is stopped.
- Store each run when it starts, with its parameters, and when it ends, with its results, its machines' results and its packages. Runs are never deleted.
- End and store an active run when the backend is shut down in an orderly way.
- Give the backend's container time to store a large run when it is stopped.

Out of scope: any user interface and the push of run progress (step 12), listing and reading stored runs (step 15), a configurable random seed and run log lines as a requirement (step 20).

## Capabilities

### New Capabilities

- `run-lifecycle`: starting, pacing, following, stopping and ending a simulation run, and the API for it.
- `run-storage`: what is stored of each run, when, and with which guarantees.

### Modified Capabilities

None.

## Impact

- Code: a new package `simulation/run`, new tables in `schema.sql`, `compose.yaml`, `README.md` and tests. Live twins, ingestion and the monitoring view do not change.
- API: `POST /api/simulation/start`, `POST /api/simulation/stop`, `GET /api/simulation`.
- Database: four new tables; existing data stays as it is. No new dependencies.
- Covers: SIM-3, SIM-4, SIM-5, SIM-6, SIM-9, ING-9, DAT-1, DAT-2, SEC-2, MOD-10, PER-3, AC-7, AC-8.
