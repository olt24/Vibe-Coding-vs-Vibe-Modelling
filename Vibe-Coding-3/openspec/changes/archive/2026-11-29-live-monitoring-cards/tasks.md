# Tasks

## 1. Backend push

- [x] 1.1 Move the twin JSON record to `live/` and add `ActivityHistory` with tests (60 samples, oldest first, process order, only RUNNING counts). Verify: `gradle test` passes
- [x] 1.2 Add `ClientChannel` with fake-session tests: full data first, latest values, one sender per client, order kept, nothing queued while stalled, a failing send closes the client. Verify: `gradle test` passes
- [x] 1.3 Add `LiveBroadcaster` with tests: only changed twins, none without change, activity every second without clients, a stalled client delays neither others nor processing and is disconnected after 5 s, clean shutdown. Verify: `gradle test` passes
- [x] 1.4 Register `/ws` and add the real-port WebSocket test: both messages on connect, a processed change within 1 s at two clients, activity each second, client input ignored, a foreign origin refused. Verify: `gradle test` passes

## 2. Frontend

- [x] 2.1 Add the message types and `LiveConnection` with Karma tests: merging in process order, reconnect after 1 s, status, silence after 5 s, bad messages ignored. Verify: `gradle testFrontend` passes
- [x] 2.2 Add the Plotly declaration, loader and chart component with tests: `react` on every input change, purge on destroy, no leak when destroyed before loading, and one drawing with the real library. Verify: `gradle testFrontend` passes
- [x] 2.3 Add the summaries and the machine card with Karma tests for all five machine types, units, one decimal, `none`, zero values, state text and the activity description. Verify: `gradle testFrontend` passes
- [x] 2.4 Add the monitoring view in place of the placeholder, with Karma tests: six cards in process order, live heading, updates keep the same card elements, connection notice appears and disappears. Verify: `gradle testFrontend` and `gradle buildFrontend` pass without warnings about Plotly

## 3. Browser test and documentation

- [x] 3.1 Update the browser tests: shell and deep link show the monitoring view; a processed message changes a card without reload; charts render; no external request or error. Verify: `gradle testApp` passes
- [x] 3.2 Update `README.md` with the monitoring view and `/ws`. Verify: the described messages match what a client receives

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, and start `gradle bootRun`. Verify: both pass; the UI at `/` shows the cards
- [x] 4.2 With `gradle composeUp`, watch the UI in headless Chrome. Verify: six cards in process order; states and activity charts change on their own (screenshots checked); stopping the backend shows the notice and restarting removes it; after all browsers are closed `received` keeps rising; then stop the system and leave other projects' Docker data unchanged

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
