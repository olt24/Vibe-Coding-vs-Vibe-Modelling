# Proposal

## Why

The live twins can only be read as JSON through `GET /api/twins`. PLAN.md step 06 pushes them to the browser and shows them in a monitoring view that updates by itself. Covers SRS MON-1, MON-4 and ING-9.

## What Changes

- New WebSocket `/ws`, from server to browser only: `liveTwins` with all six twins on connect and then the changed ones every 200 ms, and `activity` with the last 60 one-second samples of whether each machine was RUNNING, on connect and every second.
- A browser that is slow or stops reading delays neither the others nor ingestion.
- The start page `/` becomes the monitoring view: one card per machine in process order with its state, a short summary of its attributes and a chart of its recent activity. It says that it shows live twins, and when the connection to the backend is lost. It reconnects by itself.

Not included: the schematic and machine details (step 07), the performance proof for PER-1 and PER-2 (step 08), and simulated twins (step 13).

## Capabilities

### New Capabilities

- `live-push`: what the backend pushes to browsers over the WebSocket, when, and how it treats slow or lost connections.
- `monitoring-view`: what the monitoring view shows and how it stays current.

### Modified Capabilities

- `web-application`: the start page at `/` is the monitoring view instead of a placeholder.

## Impact

- Backend: new package `live`. No change to the REST API.
- Frontend: connection service, monitoring view, machine card and a reusable Plotly chart component with a local type declaration. The placeholder page is removed. Plotly becomes part of the bundle.
- Tests: new JUnit, Karma and browser tests. No new dependency: the WebSocket starter and Plotly are already declared.
- Documentation: `README.md`.
