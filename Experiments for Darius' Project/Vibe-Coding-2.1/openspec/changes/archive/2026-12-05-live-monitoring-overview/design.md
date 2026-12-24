# Design

## Context

Machines and statistics are changed on the ingest thread (and later by scheduling threads) under the registry lock and written through their repositories. The UI has a title-only overview and no HTTP use. `PLAN.md` fixes the endpoint, message format, timing, client reconnect and I-6. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One live-data service and one dialog that later views reuse.

**Non-Goals:**
- Dashboard and machine flow (step 08), push types of later features.

## Decisions

**Change notification.** `MachineRegistry.save(machine)` writes the machine and tells registered listeners; all writers use it. `GlobalStatsService` offers the same for the statistics. Listeners register themselves, so `monitoring/` does not depend on `push/`.

**Push** (`push/`). `PushHandler` is the raw `TextWebSocketHandler` at `/ws` and broadcasts a type with data. `MachinePush` listens to changes. A machine whose state differs from the last one sent is serialised and sent at once; otherwise it is marked and sent by a task scheduled 200 ms after the first mark, leaving margin within 250 ms. Serialisation happens under the registry lock, so messages are consistent snapshots in order.

**Slow clients.** Each session, wrapped in `ConcurrentWebSocketSessionDecorator`, has a bounded queue drained by its own virtual thread; broadcasting only enqueues. A client whose queue fills is closed and refetches after reconnecting. Sending from the ingest thread was rejected because one stalled browser would stop ingestion.

**Origin.** Spring's default same-origin check stays; the UI server forwards the browser's host and origin.

**UI data** (`core/`). `LiveDataService` opens RxJS `webSocket` on `/ws`. After the socket opens it fetches `/api/machines` and `/api/stats`, holds back pushes until both arrived, applies the snapshot and then the held pushes in order. Pushes are full objects, so replaying an older one is corrected by the following one. On error, close or a failed fetch it drops the socket and connects again after 2 s. The socket factory is injected so tests can replace it.

**Views.** `shared/` holds pure formatting functions (testable without DOM), the type icons (Font Awesome) and `MachineDetailsDialogComponent` with a small `MachineDetails` service that opens it by machine ID; the dialog subscribes to the live data. The overview keeps its grid/list choice in the service so it survives navigation.

**Tests.** JUnit with a real WebSocket client against a random port in its own context. Karma for formatting, the live-data service with a fake socket, and the view. Playwright for layout switching and the dialog; showing machines proves the socket opens through the proxy, as they load only after it.

## Risks / Trade-offs

- [Browser tests cannot change machines, as their backend has MQTT disabled] -> Live behaviour is checked against the running system with a browser script.
- [The UI server's proxy rewrites the host and the origin check rejects the socket] -> The browser test fails visibly; verify early.
