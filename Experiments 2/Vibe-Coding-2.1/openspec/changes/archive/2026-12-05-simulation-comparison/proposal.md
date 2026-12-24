# Proposal

## Why

Runs can be started and inspected one at a time, but not set against each other; the comparison view shows only its title.

## What Changes

- At `/simulation/comparison` the user chooses two runs and sees their totals side by side.
- Each side can be expanded to the results of every machine of the run.
- Running runs update live.
- `README.md` describes the view.

## Capabilities

### New Capabilities
- `simulation-comparison`: choosing two runs and comparing their results.

### Modified Capabilities

None.

## Impact

- Frontend only: `simulation/`; a browser test. The backend and the live data are unchanged.
- Covers SRS SIM-10 and the comparison part of AC-5.
