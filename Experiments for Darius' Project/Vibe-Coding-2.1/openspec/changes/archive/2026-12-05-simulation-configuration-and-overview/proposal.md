# Proposal

## Why

Runs can only be created and watched through the API; the simulation overview shows only its title.

## What Changes

- The overview at `/simulation` gets a form for a new run with every parameter of Table 3.3 and its default; invalid input is refused with a message before anything is created.
- It lists all runs, filtered by status and sorted by start time, status or name, and updates by itself.
- The UI's live data includes the runs.
- `README.md` describes the view.

## Capabilities

### New Capabilities
- `simulation-overview`: configuring and starting runs in the UI and listing them.

### Modified Capabilities
- `live-updates`: the UI keeps the runs current too.

## Impact

- Frontend only: `simulation/` and `core/`; Angular Material form controls; a browser test. The backend is unchanged.
- Covers SRS SIM-1, SIM-3, SIM-4 and DAT-2 in the UI. The run-time estimate (SIM-2), run details and export follow in later changes.
