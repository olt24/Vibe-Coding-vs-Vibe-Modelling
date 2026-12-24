# Proposal

## Why

The backend keeps the live twins up to date, but the only way to see them is to call the API; the UI is a placeholder. This change pushes the twins to the browser and shows the first monitoring view (PLAN.md step 06).

## What Changes

- Add a server-to-client WebSocket at `/ws` that sends all six live twins and their recent activity on connect, then changed twins every 200 ms and the activity every second.
- Keep, in the backend, the last 60 one-second samples of whether each live twin was RUNNING.
- Replace the placeholder start page with the monitoring view: one card per machine in process order with its state, a short summary of its attributes and a chart of its recent activity. It says that it shows live twins, updates by itself, reconnects by itself and says when the connection to the backend is lost.
- Make sure that no browser, however slow, delays message processing or the other browsers.

Out of scope: the line schematic and the machine details (step 07), the performance proof for PER-1 and PER-2 (step 08), simulated twins.

## Capabilities

### New Capabilities

- `live-push`: what the backend sends over the WebSocket, when, and how slow or lost clients are handled.
- `live-monitoring`: what the monitoring view shows and how it stays current.

### Modified Capabilities

- `web-delivery`: the requirement "UI served by the backend" now has the monitoring view at `/` instead of a placeholder start page.

## Impact

- Code: new backend package `live/`; `web/TwinController` shares its JSON shape with the push; `frontend/` gains a connection service, a chart component and the monitoring view, and loses the placeholder page.
- API: new `/ws`.
- The UI starts to use Plotly, which is loaded only when charts are shown.
- Covers: MON-1, MON-4 (live part), ING-9.
