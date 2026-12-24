# Proposal

## Why

The overview lists runs, but what happens inside a run, and its action logs, cannot be seen, and a run cannot be stopped or restarted from the UI.

## What Changes

- Each listed run opens a details dialog with identifier, status summary, mode and, per slot, name, workpieces, state and a collapsed action log, all updating live.
- The dialog stops a running run and restarts an ended one.
- The UI receives the pushed log windows.
- `README.md` describes the dialog.

## Capabilities

### New Capabilities
- `simulation-run-details`: showing one run with its slots and logs, stopping and restarting it.

### Modified Capabilities
- `live-updates`: the UI passes on pushed log windows and tells views when it has loaded again.

## Impact

- Frontend only: `simulation/` and `core/`; browser tests. The backend is unchanged.
- Covers SRS SIM-5, SIM-6 and SIM-7 in the UI, PER-5, AC-10 and GEN-2.
