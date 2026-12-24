# Proposal

## Why

The backend mirrors the line, but nothing shows it: the monitoring overview is empty, and a change could only be seen by asking the API again.

## What Changes

- WebSocket endpoint `/ws` that pushes `machine` and `stats` messages: state changes at once, other machine changes within 250 ms.
- A UI live-data service that loads a REST snapshot after each connect, applies pushed updates and reconnects every 2 s.
- The monitoring overview at `/monitoring`: the six machines in line order as a grid of cards or a list of rows, with display name, state and a type icon.
- A reusable machine details dialog with the values of MON-3 in readable form, updating while open.
- `README.md` describes the view and the push messages.

## Capabilities

### New Capabilities
- `live-updates`: how changes in the backend reach open views without a reload.
- `monitoring-overview`: the overview of the monitored machines and their details.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Backend: new package `push/`; saving a machine and changing the statistics notify listeners.
- Frontend: first view content, HTTP client, shared formatting and dialog.
- API: new WebSocket `/ws`.
- Covers SRS GEN-2, PER-2, MON-2 and MON-3.
