# Proposal

## Why

The monitoring views must show the line as it changes, without reloads (GEN-2), and state changes must reach the UI within a second (PER-2). Machines and totals change on the backend (steps 05 and 06) but nothing pushes them yet, and the UI has only title-only views. This step adds the WebSocket push, the UI live-data service and the first real view, with the machine details dialog (MON-2, MON-3) that later views reuse.

## What Changes

- Backend: a raw WebSocket endpoint `/ws` that pushes `machine` and `stats` messages; state changes at once, other machine changes coalesced and sent within 250 ms, stats when their values change.
- New hooks for changed machines and changed statistics; a push service that serialises on the calling thread and sends through thread-safe session decorators.
- UI: a live-data service (REST snapshots, WebSocket updates, reconnect every 2 s with refetch), attribute formatting functions, a reusable machine details dialog and the monitoring overview (six machines in line order, grid or list, each opening the dialog).
- HTTP client and animations providers in the Angular app; the existing shell test adapts to the overview having content.

## Capabilities

### New Capabilities
- `live-push`: the WebSocket push protocol, its timing and robustness.
- `monitoring-overview`: the UI live data, the overview with grid/list and the machine details dialog.

### Modified Capabilities

## Impact

- New package `push`, hook interfaces in `ingestion`, small hook calls in `IngestService` and `MonitoringStats`; UI files under `core`, `shared` and `monitoring`; tests (JUnit WebSocket client, Karma, Playwright).
- REST APIs and ingestion/statistics behaviour are unchanged; the hooks only add notifications.
- Covers SRS: GEN-2, PER-2, MON-2, MON-3.
