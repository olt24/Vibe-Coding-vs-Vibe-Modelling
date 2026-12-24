# Tasks

## 1. Backend push

- [x] 1.1 Add `push` package: `WebSocketConfig`, `PushHandler` (sessions in `ConcurrentWebSocketSessionDecorator`, `broadcast(type, data)`); verify a WebSocket client can connect to `/ws` in a `@SpringBootTest` with a random port
- [x] 1.2 Add `MachineChangeListener`, call it from `MessageProcessor` after persisting a changed machine, and implement `MachinePushService` (state change immediately, other changes coalesced within 250 ms); verify JUnit tests: state change < 1 s, attribute change within 250 ms plus margin, burst gives far fewer messages with the last carrying the latest value, unchanged message sends nothing, two clients both receive
- [x] 1.3 Add `StatsChangeListener`, call it from `StatsService` outside its lock, and implement `StatsPushService`; verify a JUnit test that a `stats` message arrives after the 100th accepted message and after maintenance dates are applied

## 2. Frontend live data and formatting

- [x] 2.1 Add `core/models.ts`, `LiveDataService` (snapshot, WebSocket, reconnect every 2 s, refetch on connect, injectable socket factory), `provideHttpClient` and `start()` in `AppComponent`; verify Karma tests with a fake socket and `HttpTestingController` (snapshot, update by id, order by `lineIndex`, reconnect after 2 s, refetch on each connect)
- [x] 2.2 Add `shared/machine-format.ts` (`describeMachine`) and `shared/machine-icons.ts`; verify Karma tests for every machine type, gripper axes none and both signals true, conveyor direction, yes/no, rotation with two decimals, mm, temperature unit, and the icon and state-label mapping

## 3. Frontend views

- [x] 3.1 Add `MachineDetailsDialogComponent` and the `openMachineDetails` helper; verify a Karma test that the dialog shows the rows and updates when the live machine changes
- [x] 3.2 Implement `MonitoringOverviewComponent` (grid/list toggle, six entries in line order, icon, state label, opens the dialog); verify a Karma test with fake data (six entries, order, toggle, click opens the dialog) and `gradle :frontend:assembleApp` passes
- [x] 3.3 Add the Playwright test (six entries in line order, grid/list switching, open the dialog of VacuumGripper #1, check its labels, close it); verify `gradle :frontend:testApp` passes

## 4. Integration

- [x] 4.1 Live check with broker, replay, backend and UI running: states and gripper values in the overview and an open dialog change without reload; publish `not json` to ConveyorBelt #1's `isExecuting` topic with the replay stopped and verify ERROR shows in under 1 s; update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
