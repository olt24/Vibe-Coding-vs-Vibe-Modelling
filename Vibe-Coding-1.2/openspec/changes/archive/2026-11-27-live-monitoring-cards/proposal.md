# Proposal

## Why

The backend keeps live twins of the six machines, but the UI shows only placeholders. PLAN.md step 06 (`live-monitoring-cards`) pushes the twins to the browser and builds the first view that shows the line.

Covers: MON-1, MON-4, ING-9. Depends on: step 05.

## What Changes

- A WebSocket at `/ws` that pushes data to browsers, server to client only: the six live twins on connect and then the changed ones within 200 ms, and every second each machine's activity, whether it was RUNNING, over the last 60 seconds (PLAN.md I-7).
- Sending never holds up ingestion, and a slow or stalled browser does not delay the others.
- The start page `/` becomes the monitoring view: one card per machine in process order with its state, a short summary of its attributes and a chart of its recent activity.
- The view updates by itself, says that it shows live twins, shows when the connection to the backend is lost, and reconnects.
- The chart library Plotly is used for the first time, through one reusable chart component, and loaded only when needed.

Out of scope: the schematic and the machine details dialog (step 07), performance tests (step 08), simulated twins (step 13).

## Capabilities

### New Capabilities

- `live-push`: how the backend pushes live twins and machine activity to connected browsers over `/ws`.
- `monitoring-view`: what the monitoring view shows for each machine and how it stays current.

### Modified Capabilities

- `web-ui-shell`: the start page is the monitoring view, no longer a placeholder.

## Impact

- New backend package `live/`; no new backend dependencies (the WebSocket starter is already there).
- Frontend: new connection service, chart component and monitoring view; the `/` route changes. Plotly is bundled as a separate file that the browser loads when the first chart appears.
- New network interface: `GET /ws` (WebSocket upgrade), without login (AS-3), open to pages of FT-DT's own origin only.
- The existing browser smoke test and route tests are adapted to the new start page.
- Also fixes a rare fault in the step 03 MQTT code that made the build fail at random (see design.md). No requirement changes.
