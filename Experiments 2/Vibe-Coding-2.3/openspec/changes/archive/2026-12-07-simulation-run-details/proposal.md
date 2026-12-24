# Proposal

## Why

The run list (step 12) cannot show what a run is doing. SIM-5 to SIM-7 ask for run details with progress, states and action logs, and for stopping and restarting runs from the UI; the backend for all of this exists (steps 10 and 11).

## What Changes

- Opening a run from the list shows a details dialog: simulationId, a status summary ("Running for d", "Completed in d", "Failed after d: reason", "Stopped by user after d"), the mode, and per slot its name and slot key, processed and total workpieces, current state and an action log that is collapsed by default.
- The dialog offers Stop while the run is RUNNING and Restart once it has ended; restart switches the dialog to the new run and the old run stays listed.
- The dialog is filled from `GET /api/simulations/{id}` and kept current by the `simulation` and `simulationLog` push messages; each message replaces a slot's log window.
- Collapsed logs are not rendered, so fast verbose runs do not freeze the UI (PER-5).
- No backend change.

## Capabilities

### New Capabilities
- `simulation-run-details`: the details of one run, its live updates, its action logs and the stop and restart actions.

### Modified Capabilities
<!-- none -->

## Impact

- Frontend only: `core/live-data.service.ts`, `core/models.ts`, new `simulation/run-details.ts` and `simulation/run-details-dialog.component.ts`, a button in the run list, Karma and Playwright tests, README.
- Export from the details (step 14) is not part of this change.
