# Proposal

## Why

The run list shows a run in one line, but nothing shows what a run is doing: which slot is working, in which state, what it has processed or logged, why a run failed. Nothing in the UI can stop a run that works or repeat one that has ended either. SRS SIM-5, SIM-6, SIM-7, MOD-7, PER-5 and DAT-3 and the acceptance cases AC-5 to AC-10 need run details with live action logs and the stop and restart actions.

## What Changes

- A row of the run list can be selected; it opens the details of that run.
- The details show the run's `simulationId`, its mode and a status summary: "running for d", "completed in d", "failed after d" with the failure reason, or "stopped by user after d".
- For each slot of the run, in line order: its slot key, the workpieces processed and in total, its current state and its action log; the log is collapsed until the user opens it.
- A log shows at most 400 lines including a "lines skipped" line, so that a fast, verbose run cannot freeze the page.
- Stop is offered only while the run is running, restart only once it has ended; they send the `stopSimulation` and `restartSimulation` commands of step 10.
- Details and logs stay available after the run has ended and follow the run live.
- The texts, the slot order and the log cut are plain Java helpers on the frontend, tested on the JVM.

Out of scope: the estimate while configuring (step 19), export and import (step 13), the comparison and its averages (step 14).

## Capabilities

### New Capabilities

- `simulation-run-details`: the details of a run, its status summary, slots and action logs, and the stop and restart actions.

### Modified Capabilities

None.

## Impact

- Frontend: the simulation overview page gains the details dialog; a new reusable component `gui.simulation.RunDetails` with its Java class and a style file; helper classes in `frontend/src/main/java/gui/logic`; tests in `frontend/src/test/java`.
- No model or backend change: the details read the data of step 10.
