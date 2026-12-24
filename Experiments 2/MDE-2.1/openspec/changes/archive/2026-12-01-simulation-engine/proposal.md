# Proposal

## Why

DTPS shall simulate the line (SRS 1.1, chapter 4), and nothing does yet. Starting, listing and comparing runs (steps 10 to 14) need a model that computes what a run does and how long it takes.

## What Changes

- A simulation model of the six slots, as plain Java in the backend: it takes a run configuration and a seed and simulates the run with the processes, timings, extra times, errors and result formulas of SRS chapter 4.
- Full runs pass the batch from slot to slot; partial runs work in parallel.
- A run takes real time according to its speed modifier and can be stopped at any time.
- It reports the slots' states and results, their action log lines and the end of the run to an observer.
- Equal configurations with equal seeds give equal plant results at every speed.

Nothing in the UI or the data changes: no view starts a run yet (step 10 connects the model to the domain).

## Capabilities

### New Capabilities

- `simulation-model`: how a simulated run behaves: its workpieces, the order and timing of its slots, errors and recovery, stopping, run and slot results, action logs, and reproducibility.

### Modified Capabilities

None.

## Impact

- Backend only: a new package `dtps.simulation`, excluded from the translation for the browser; the constants of SRS Table 1.3 that it uses are added to `DtpsConstants`.
- Tests in `backend/src/test/java/dtps/simulation`; some measure real time.
- No change to the model, the UI or existing behaviour.
