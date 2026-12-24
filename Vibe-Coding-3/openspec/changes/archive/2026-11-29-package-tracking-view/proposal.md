# Proposal

## Why

During a run the monitoring view shows which packages are in the line, but not what has happened to the packages so far or how well the line is doing. A tracking view should list the latest packages with their progress and show the run's package statistics while it runs (PLAN.md step 14).

## What Changes

- Add the view `/tracking`, reachable from the navigation. During a run it lists the latest 100 packages with ID, colour, current machine and progress along the package path, and shows the packages per colour, the average lead time and the real throughput of the whole run.
- Without an active run the view says that tracking is available during a run.
- Push this data with a new WebSocket message, `tracking`, on connect and every 500 ms while a run is active.

Out of scope: the results of ended runs (later steps).

## Capabilities

### New Capabilities

- `package-tracking`: the tracking view and what it shows about the packages of the active run.

### Modified Capabilities

- `live-push`: adds the `tracking` message.

## Impact

- Code: `frontend/` (new view, route, navigation, connection service), the backend's `live` package and the run service's listener, tests, `README.md`.
- API: a new WebSocket message. The HTTP API does not change.
- No new dependencies.
- Covers: SIM-8.
