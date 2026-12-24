## 1. Backend push

- [x] 1.1 Add `MachineChangeListener` and `StatsChangeListener` and call them from `IngestService` and `MonitoringStats`
- [x] 1.2 Write `PushService`, the WebSocket handler and `/ws` configuration
- [x] 1.3 Write the JUnit WebSocket tests (state change, coalescing, stats, maintenance, closed client)

## 2. Frontend live data

- [x] 2.1 Add models, `machine-format.ts` and Karma tests for every formatting rule
- [x] 2.2 Write `LiveDataService` with the socket factory token and its Karma tests
- [x] 2.3 Add the HTTP and animations providers and write the reusable machine details dialog

## 3. Frontend view and tests

- [x] 3.1 Write the monitoring overview (grid/list, indicator, dialog) and adapt the shell Karma test
- [x] 3.2 Write the overview Karma test and the Playwright test

## 4. Verification

- [x] 4.1 Run `gradle build`
- [x] 4.2 With broker, replay, backend and UI running, check live changes and ERROR within 1 s with a throwaway Playwright script; update `README.md`
