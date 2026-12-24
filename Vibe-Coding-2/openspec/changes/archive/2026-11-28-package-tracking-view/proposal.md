# Proposal

## Why

During a run the analyst sees where the packages in the line are, but not how far each has come, which have finished, or how the run is doing with packages as a whole. A tracking view shows the latest packages with their progress, and statistics over all of them (PLAN.md step 14; SIM-8).

## What Changes

- New view `/tracking`, linked from the navigation. While a run is active it lists the last 100 created packages (MAX_PACKETS), newest first, with ID, colour, current machine and progress along the package path (PLAN.md I-19).
- It shows packages per colour, average lead time in simulated seconds and real throughput in packages/h, the last two with two decimals, all over every package of the run. The lead time reads "—" until a package is completed.
- Without an active run the view says that tracking is available during a run.
- New WebSocket message `tracking`, sent on connect and every 500 ms while a run is active.

Not in this change: stored runs and their package records in the UI (steps 15 and 16).

## Capabilities

### New Capabilities
- `package-tracking`: following the packages of the active run, one by one and as statistics.

### Modified Capabilities
- `live-push`: the new `tracking` message, which a new connection receives too.

## Impact

- Backend: the simulation engine keeps running totals of colours and lead times; the run service publishes the tracking data beside the run status; the live push sends it.
- Frontend: a new view and route, one more navigation link and message type. The package colours move to the global styles so that the schematic and the tracking view share them.
- No change to the REST API, the database or how the simulation behaves. No new dependency.
- `README.md`.
