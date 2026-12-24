# Proposal

## Why

The overview lists runs, but nothing shows what happened inside one: why it failed, what each slot processed or logged. A running run cannot be stopped and an ended one not repeated from the UI.

## What Changes

- Each listed run can be opened to its details: identifier, status summary, mode, totals and per slot the processed workpieces, current state, results and action log.
- The details offer stop while the run is running and restart once it has ended.

## Capabilities

### New Capabilities
- `simulation-run-details`: what the user sees of one run and which actions the run offers.

### Modified Capabilities

## Impact

- Frontend GUI and hand-written Java under `frontend/src/main/`; frontend tests.
- No change to the model or the backend.
