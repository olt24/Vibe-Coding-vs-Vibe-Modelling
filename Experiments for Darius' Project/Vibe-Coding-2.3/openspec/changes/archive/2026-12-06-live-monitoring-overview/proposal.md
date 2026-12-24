# Proposal

## Why

The UI cannot yet show what the line is doing. Users must see machine states and values change by themselves within one second, without reloading, and open a machine's details. This step adds the WebSocket push, the UI's live-data service, and the monitoring overview with a reusable details dialog that later views (dashboard, flow) reuse.

## What Changes

- Backend: a `/ws` WebSocket endpoint that pushes `machine` and `stats` messages; state changes immediately, other machine changes within 250 ms, stats when their values change.
- Backend: hooks that tell the push service about machine changes and statistics changes.
- UI: a live-data service (REST snapshot, WebSocket updates, reconnect every 2 s with refetch) that all views share.
- UI: the monitoring overview at `/monitoring` with grid and list modes, type icons and state labels.
- UI: a reusable machine details dialog showing all attributes in readable form, updating live.

## Capabilities

### New Capabilities
- `live-push`: the WebSocket push protocol, its message types and timing guarantees.
- `monitoring-overview`: the live monitoring overview, the live-data behaviour of the UI, and the machine details dialog.

### Modified Capabilities

## Impact

- Backend: new package `push`; small changes to `MessageProcessor` and `StatsService`.
- Frontend: `core/` live-data service and models, `shared/` details dialog and formatting, `monitoring/` overview.
- Tests: JUnit WebSocket test, Karma tests, Playwright test.
- Covers GEN-2, PER-2, MON-2, MON-3.
