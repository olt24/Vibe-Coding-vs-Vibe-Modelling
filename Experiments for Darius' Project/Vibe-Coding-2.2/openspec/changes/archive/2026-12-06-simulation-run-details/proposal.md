# Proposal

## Why

The overview lists runs, but the user cannot look inside one, read what each machine did, stop a run that takes too long or repeat a finished one (SIM-5, SIM-6, SIM-7, PER-5, AC-10). The backend already offers details, logs, stop, restart and pushes; this step adds the view.

## What Changes

- A run details dialog opened by selecting a run in the list: `simulationId`, a status summary ("Running for d", "Completed in d", "Failed after d: reason", "Stopped by user after d"), the mode, and per slot name with slot key, processed and total workpieces, current state and an action log collapsed by default.
- Stop while the run is RUNNING and Restart once it has ended; restart opens the new run and leaves the old one listed.
- Live details: REST snapshot with logs, then the `simulation` messages replace the run data and each `simulationLog` replaces a slot's window; a reconnect reloads.
- Each slot renders at most 400 lines (the window), only while expanded, so fast verbose runs keep the UI responsive.

## Capabilities

### New Capabilities
- `simulation-run-details-view`: the details dialog, its live updates, stop and restart, and the log display.

### Modified Capabilities

## Impact

- Frontend only: models, `SimulationDataService` (`watch`, `stop`, `restart`), `run-details.ts`, `RunDetailsDialogComponent`, clickable rows in the overview, tests (Karma, Playwright).
- Covers SRS: SIM-5, SIM-6, SIM-7, PER-5, AC-10.
