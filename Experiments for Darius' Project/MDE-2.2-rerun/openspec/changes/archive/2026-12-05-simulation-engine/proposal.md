# Proposal

## Why

DTPS cannot simulate the line yet. The run service and all simulation views that follow need the model of SRS chapter 4, with results that depend only on the configuration and its seed.

## What Changes

- A simulation engine in the backend, plain Java without domain objects or UI: the processes of Table 4.1, workpiece batches, full and partial runs, errors with recovery and retries, stop, the results of Table 4.3 and an action log per slot.
- An observer interface through which a run reports slot states, results, log lines and its end.
- The constants of Table 1.3 that the engine uses.

## Capabilities

### New Capabilities
- `simulation-engine`: how a run of the production line behaves, what it reports and which results it computes.

### Modified Capabilities

## Impact

- New backend package `dtps.simulation` with unit tests; `dtps.Constants`.
- No change to the domain model, the UI or any API. Nothing starts a run yet; step 10 connects the engine.
