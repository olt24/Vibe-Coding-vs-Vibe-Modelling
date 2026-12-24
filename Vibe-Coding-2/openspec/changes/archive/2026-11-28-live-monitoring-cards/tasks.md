# Tasks

## 1. Push backend

- [x] 1.1 Add `ActivityHistory` and `ClientOutbox`; verify unit tests show 60-sample rings, oldest first, one sender at a time, messages built from the latest values, values never going back, bounded pending work, and that a client whose send blocks neither delays another client nor the thread that marks changes
- [x] 1.2 Add `LivePush`, `LiveSocketHandler` and `LiveSocketConfig` for `/ws` with the decorator and send limits; verify a WebSocket test on a real server covers full data on connect, a changed twin within 1 s and alone, at most one update per 200 ms with the final value, silence for a timestamp-only change, activity every second, refusal of a foreign origin, ignored client text and ingestion after all clients left, and a test shows a send stuck for more than 5 s ends its connection

## 2. Monitoring view

- [x] 2.1 Add the twin types, `LiveConnectionService` and its WebSocket token; verify Karma tests with a fake socket show merging of partial updates, activity, connection state, reconnecting 1 s after each loss and ignoring unreadable messages
- [x] 2.2 Add the Plotly chart component with its type declaration; verify Karma tests show a chart is drawn, updated in place when its data changes and removed with the component, and the production build has no warnings
- [x] 2.3 Add the machine card with its attribute summary; verify Karma tests cover the summaries of all five machine types, "none" for unset values, units and one decimal, the state as text and a chart rebuilt only for new samples
- [x] 2.4 Make the monitoring view the start page (six cards in process order, live-twin label, connecting and lost-connection notices) and remove the placeholder; verify Karma tests show order, the label, the notices and that updates reuse the cards, and update the shell tests

## 3. Browser test and documentation

- [x] 3.1 Add a `testApp` test in which a processed message changes a card without reload, and one for the lost-connection notice and reconnection; update the smoke test; verify `gradle testApp` passes without page errors
- [x] 3.2 Describe the monitoring view and the WebSocket in `README.md`; verify the statements in the checks of group 4

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 4.2 With `gradle composeUp`, open the view in a headless browser; verify six cards in process order change state and activity charts on their own without errors, then close every browser and verify `received` keeps rising; check that a restarted backend is picked up by the open page
- [x] 4.3 Run `gradle bootRun`; verify the start page and `/ws` work, then stop it

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
