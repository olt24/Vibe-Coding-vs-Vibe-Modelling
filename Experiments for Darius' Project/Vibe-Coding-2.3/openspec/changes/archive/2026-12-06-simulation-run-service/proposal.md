# Proposal

## Why

The simulation model exists as a library, but nothing runs it, stores runs, or lets a client start one. Users need to start simulation runs, have them execute in real time (scaled by a speed modifier), keep their results, and read them back, so that the simulation views can be built on a stable API.

## What Changes

- Run the simulation model as live runs: a full run works its slots one after another, a partial run works its slots in parallel, several runs may be active, and plant time is paced to real time divided by the speed modifier.
- Add REST endpoints to start a run (`POST /api/simulations`), list runs and read one run with its slots and results.
- Validate every request against the run parameters and refuse invalid ones with a message that names the problem.
- Persist runs, their configuration copies, slots and results in the in-memory database; runs are never deleted.
- Compute the run-level and slot-level results (real durations, totals, averages, failure reason) and keep them current while a run is active.
- Add a thread-safe progress snapshot to the model's slot processor.
- Not included: stopping runs, restarting, action logs, push messages, UI.

## Capabilities

### New Capabilities
- `simulation-runs`: starting, executing, pacing and persisting simulation runs and their results.
- `simulation-api`: the REST contract for starting and reading runs, including request validation.

### Modified Capabilities

## Impact

- New backend code: simulation run service, real-time pacer, repository, request validation, controller; four new tables in `schema.sql`.
- Small addition to the model: `SlotProcessor.snapshot()` and `SlotOutcome.RUNNING`.
- No change to monitoring, ingestion or the UI.
- Covers SIM-3, MOD-2, MOD-3, MOD-4, MOD-8, PER-3, PER-4, ING-7, DAT-1 to DAT-3, and the run values of AC-5 to AC-8.
