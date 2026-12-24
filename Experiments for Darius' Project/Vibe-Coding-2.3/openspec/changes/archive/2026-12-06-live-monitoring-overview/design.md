# Design

## Context

Backend: machines held live in `MachineRegistry`; `MessageProcessor` has accepted-message and state-change hooks and persists changes; `StatsService` owns the stats. Frontend: step-02 shell with routes and title-only views, `/api` and `/ws` already proxied (4200 to 8080; Playwright uses 4300 to 8090 with MQTT off). PLAN.md Decisions fix the push mechanism (raw WebSocket `/ws`, `{"type","data"}`, `ConcurrentWebSocketSessionDecorator`, RxJS `webSocket`, 2 s reconnect with refetch) and timing (state at once, others within 250 ms, stats when changed).

## Goals / Non-Goals

**Goals:** PER-2 (1 s), no reload (GEN-2), reusable dialog and live-data service for steps 08, 12, 13, 16 and 20.
**Non-Goals:** `simulation`, `simulationLog` and `schedules` message types (later steps), dashboard and flow views (step 08).

## Decisions

### Backend

- **`push` package**: `WebSocketConfig` (`@EnableWebSocket`, registers `PushHandler` at `/ws` with `setAllowedOrigins("*")` since the app is for a trusted network, SEC-1); `PushHandler extends TextWebSocketHandler` keeps a `CopyOnWriteArraySet<WebSocketSession>` of `ConcurrentWebSocketSessionDecorator(session, 5000, 512*1024)`; `broadcast(String type, Object data)` serializes `{"type","data"}` with the Spring `ObjectMapper` once and sends to all, dropping sessions that fail.
- **Machine hook**: `MachineChangeListener.onMachineChanged(MonitoringMachine, boolean stateChanged)` (package `monitoring`); `MessageProcessor` calls it after persisting when the attribute snapshot changed (so an unchanged message sends nothing), with `stateChanged` from the existing state comparison.
- **`MachinePushService`** implements the hook: `stateChanged` → `handler.broadcast("machine", machine)` at once and removes the machine from the dirty set; otherwise add to a dirty `LinkedHashSet` and, if no flush is scheduled, schedule one 250 ms later on a single-thread `ScheduledExecutorService` (daemon). The flush sends every dirty machine's latest values once. Machine serialization happens at send time so the latest values are sent.
- **Stats hook**: `StatsChangeListener.onStatsChanged(GlobalStats)`; `StatsService` calls listeners after `store()` (through `ObjectProvider`, outside its lock to avoid lock-order problems: it takes a snapshot under the lock, notifies after). `StatsPushService` broadcasts type `stats`.
- **Tests**: `@SpringBootTest(webEnvironment = RANDOM_PORT)` with its own database URL, a Spring `StandardWebSocketClient` collecting messages with timestamps; the processor bean receives messages directly. Tests: state change arrives < 1 s (typically immediately); attribute change arrives within 250 ms plus 150 ms margin; a burst of 300 attribute changes produces far fewer messages and the last carries the latest value; same value twice sends nothing; stats message after 100 messages; two clients both receive.

### Frontend

- **Models** (`core/models.ts`): `Machine` interface (common fields plus an index signature for type attributes), `Stats`.
- **`LiveDataService`** (`core/live-data.service.ts`, `providedIn: 'root'`): `machines$` (`BehaviorSubject<Machine[]>` kept in line order by `lineIndex`), `stats$`, `connected$`. `start()` (called once from `AppComponent`) fetches `GET /api/machines` and `/api/stats` with `HttpClient` and opens the socket with RxJS `webSocket({url, openObserver})`; the URL derives from `location` (`ws:`/`wss:`). `openObserver` triggers a refetch of both snapshots on every (re)connect. On `error` or `complete` the service sets `connected$` false and reconnects after `timer(2000)`. A `machine` message replaces the machine with the same `id` (or inserts it) and re-sorts by `lineIndex`; `stats` replaces the stats. A socket factory is injected through an `InjectionToken` so tests pass a fake socket.
- **Formatting** (`shared/machine-format.ts`): pure `describeMachine(m): DetailRow[]` (`{label, value}`) with helpers `yesNo`, `axis(up, down, 'up','down')` (first named wins if both), `degrees(x)` = `x.toFixed(2) + ' °'`, `mm(x)` = `x + ' mm'`; per-type switch on `m.name`. Common rows: Display name, State, Temperature (`x.toFixed(2) + ' °C'`), RPM, Last maintenance, Maintenance due.
- **Icons/labels** (`shared/machine-icons.ts`): type name to Font Awesome class; state text from the state name (e.g. `INITIALIZED_IDLE` shown as `Initialized idle`).
- **`MachineDetailsDialogComponent`** (`shared/`): standalone, opened with `MatDialog.open(Component, {data: {machineId}})`; it `selects` the live machine from `machines$` by `machineId`, renders `describeMachine` rows in a table, close button. Reusable by later views through a small `openMachineDetails(dialog, machineId)` helper.
- **`MonitoringOverviewComponent`**: `MatButtonToggleGroup` (grid/list), `@for` over `machines$` with `mat-card` entries (grid) or table-like rows (list); each entry has `data-testid="machine-entry"`, name, state label, icon; click opens the dialog. Plain CSS grid and flex; Material theme already loaded; Font Awesome CSS already in `styles`.
- **Wiring**: `provideHttpClient()` in `app.config.ts`; `AppComponent` calls `LiveDataService.start()` in its constructor.
- **Tests**: Karma for `describeMachine` (all types, axis none/both, rotation two decimals, mm), icons, and `LiveDataService` with a fake socket and `HttpTestingController` (snapshot, update by id, reconnect after 2 s with `fakeAsync`, refetch on connect). Playwright: six entries in line order, toggle grid/list, open and close the dialog and check labels (backend has MQTT off, so values are initial).

## Risks / Trade-offs

- A burst of attribute changes is coalesced, so intermediate values are never shown (by design, PLAN.md).
- `allowedOrigins("*")` is acceptable for the trusted-network scope (AS-3, SEC-1).
- Playwright cannot show live updates (MQTT off); live behaviour is covered by the JUnit WebSocket tests and a manual check with broker and replay.
