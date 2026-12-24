# Design

## Context

Step 05 persists changed machines and step 06 persists changed statistics; both have listener hooks. The frontend shell (step 02) has seven routes, dev proxy for `/api` and `/ws`, Karma and Playwright. PLAN.md Decisions fix the push mechanism, message types and timing. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** a push that meets PER-2, a UI that follows it, one reusable details dialog.
**Non-Goals:** dashboard and flow (step 08), simulation and schedule messages (later), authentication.

## Decisions

- **Hooks** (`ingestion`): `MachineChangeListener.onMachineChanged(machine, stateChanged)` called by `IngestService` after persisting a changed machine, and by `MonitoringStats.applyMaintenance`; `StatsChangeListener.onStatsChanged(GlobalStats)` called by `MonitoringStats` whenever it persists. Both via `ObjectProvider`, like the existing hooks, so no new coupling cycles.
- **`PushService`** (`push`): implements both hooks. It serialises the machine to a JSON string on the calling (ingest) thread, so the string is a consistent snapshot and no live object is read by another thread. A state change broadcasts at once and drops the machine's pending entry; another change stores the string in a `ConcurrentHashMap` (last wins) and, if no flush is scheduled, schedules one in 200 ms (below the 250 ms limit, leaving room for sending) on a daemon single-thread scheduler; the flush sends the pending machines in line order. Stats changes broadcast at once. Alternative: sending serialised live objects from the scheduler thread - rejected as a data race.
- **Sessions** (`push`): `PushWebSocketHandler extends TextWebSocketHandler`; sessions are wrapped in `ConcurrentWebSocketSessionDecorator` (5 s send limit, 512 KB buffer) and held in a `CopyOnWriteArraySet`; a failing send closes and removes the session. `WebSocketConfig` registers `/ws` with `setAllowedOrigins("*")`, because the dev proxy keeps the browser origin and SEC-1 assumes a trusted network.
- **`LiveDataService`**: `connect()` is idempotent; it fetches the snapshots with `HttpClient`, then opens the socket from the `LIVE_SOCKET_FACTORY` token (default `rxjs/webSocket` at `ws(s)://<host>/ws`); state lives in `BehaviorSubject`s (`machines$`, `stats$`, `connected$`); on close or error it waits 2 s (`timer`) and starts over, refetching after each open. Alternative: a state library - not in the stack.
- **Formatting** (`shared/machine-format.ts`): pure functions `machineIcon`, `machineDetailRows`, so every MON-3 rule is a plain Karma test. Axis rule: first named signal wins (I-6).
- **Dialog**: standalone component in `shared`, data `{machineId}`, subscribes to `machine$(id)`; a static `open(dialog, id)` helper for later views.
- **Overview**: `MatButtonToggleGroup` (grid default), cards or rows from one `ngFor` over `machines$`, `data-testid`s for tests; connection indicator from `connected$`.
- **Providers**: `provideHttpClient()` and `provideAnimations()` in `app.config.ts`.
- **Tests**: JUnit WebSocket client tests (`StandardWebSocketClient`, `RANDOM_PORT`); Karma for formatting, service, overview; Playwright for the overview against the MQTT-off backend; a throwaway Playwright script (scratchpad) for the live checks with broker and replay.

## Risks / Trade-offs

- [Timing assertions can be flaky] -> thresholds with slack; generous waits only as upper bounds.
- [`allowedOrigins("*")`] -> accepted by SEC-1 and AS-3 (trusted network).
- [Playwright cannot change machine state with MQTT off] -> live behaviour is covered by JUnit, Karma and the live script.
