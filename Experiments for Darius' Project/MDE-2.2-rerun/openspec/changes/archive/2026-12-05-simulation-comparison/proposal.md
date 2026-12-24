# Proposal

## Why

Runs can only be looked at one at a time, so judging which of two configurations did better means copying numbers from one details view to another. The comparison view exists only as an empty page.

## What Changes

- The comparison view lets the user choose two runs and shows their key values side by side, updating while a run is going.
- Average throughput, total downtime, processed workpieces and errors are computed from the results of a run's machines.
- Each side expands to the results of every machine of its run.

## Capabilities

### New Capabilities
- `simulation-comparison`: choosing two runs, the values compared and the machine results behind them.

### Modified Capabilities

## Impact

- Frontend GUI and hand-written Java under `frontend/src/main/`; frontend tests; README.
- No change to the model or the backend.
