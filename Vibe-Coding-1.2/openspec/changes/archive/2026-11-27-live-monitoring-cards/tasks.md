# Tasks

## 1. Push backend

- [x] 1.1 Add `live.ActivityHistory` and `live.ClientOutbox`. Verify: tests show the 60-sample limit and order, coalescing to latest values, one sender per client in order, that a blocked client does not delay another, and that a failed send closes the session
- [x] 1.2 Add `live.LivePush`, `LiveSocketHandler` and `LiveSocketConfig` for `/ws`. Verify: a JUnit test with a real WebSocket client receives all six twins and activity on connect, within 1 s only the changed twin after a processed message, nothing for a timestamp-only message, activity about every second including history from before it connected, and unaffected data after sending a message itself
- [x] 1.3 Verify isolation and origin with tests: processing continues while a client is stalled, processing continues after all clients leave, and a handshake with a foreign origin is refused while the same origin is accepted

## 2. Frontend data and charts

- [x] 2.1 Add the twin types and `LiveConnectionService`. Verify: Karma tests with a fake socket show the URL, merging of partial updates in process order with unchanged objects kept, activity, ignored invalid messages, the connection state and reconnection after 1 s
- [x] 2.2 Add `PlotlyChartComponent` with the lazy loader and declaration file. Verify: Karma tests show `react` calls on creation and on change and `purge` on destroy, also when destroyed before Plotly has loaded; the production build puts Plotly in a separate file and stays within the budget

## 3. Monitoring view

- [x] 3.1 Add `summarize` and `MachineCardComponent`. Verify: Karma tests for all five machine types cover units, one-decimal rotation, "none", false and zero values, the state text and the activity chart with its text
- [x] 3.2 Add `MonitoringComponent` at `/` with the live-twins label and connection status, and adapt the route tests. Verify: Karma tests show six cards in process order, an update without re-creating cards, the connecting and connection-lost texts and no refresh control
- [x] 3.3 Add the browser test: a processed message changes a card without reload, activity charts are drawn, and the connection-lost text appears when the backend stops. Verify: `gradle testApp` passes with no browser errors

- [x] 3.4 Fix the step 03 first-connect race found while building this change. Verify: the test that cuts the connection right after the first success passes 300 times in a row, with the race occurring and being handled

## 4. Documentation and integration check

- [x] 4.1 Describe the monitoring view and `/ws` in `README.md`. Verify: the description matches the checks of 4.2
- [x] 4.2 Check the step's Done when: `gradle build` passes; with `gradle composeUp`, a browser shows six cards in process order whose states and activity charts change by themselves, and `received` keeps rising after every browser tab is closed. Also check that `gradle bootRun` starts
