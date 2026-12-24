# Proposal

## Why

A run cannot be stopped or repeated, records nothing about what happened in it, and its progress is visible only by asking again and again.

## What Changes

- `POST /api/simulations/{id}/stop` ends a running run within 1 s; `POST /api/simulations/{id}/restart` starts a new run with the parameters and seed of an ended one.
- Every slot keeps a timestamped action log of at most 400 lines, stored with the run and returned by `GET /api/simulations/{id}`.
- Run progress and log windows are pushed over `/ws` as `simulation` and `simulationLog` messages.
- A run whose final state could not be stored is kept and written again.
- `README.md` documents the endpoints, logs and messages.

## Capabilities

### New Capabilities
- `action-logs`: what the slots of a run log, how the log is bounded, stored and served.

### Modified Capabilities
- `simulation-runs`: stopping and restarting runs, effects of a stop on states and results, pushed progress and logs.

## Impact

- Backend: `simulation/` gains the log, stop and restart; a new column for the log; the simulation package uses the push endpoint.
- API: two new endpoints, `actionLog` in the slots of a single run, two new message types. The UI ignores them until the following steps.
- Covers SRS SIM-6, SIM-7, MOD-7, PER-5, DAT-3 and AC-9, AC-10 and the log lines of AC-6.
