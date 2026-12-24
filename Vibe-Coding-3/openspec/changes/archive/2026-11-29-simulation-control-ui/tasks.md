# Tasks

## 1. Push

- [x] 1.1 Add `RunListener` to `RunService`. Verify: JUnit tests that a listener receives every status in order, the end only after storing, and that a failing listener changes nothing in the run pass
- [x] 1.2 Send `run` and `runEnded` from `LiveBroadcaster` and `ClientChannel`, including `run` on connect. Verify: JUnit tests with fake clients for the cadence, one end per run, a run shorter than the interval, the order with the next run, a new and a slow client, and the adjusted existing tests pass
- [x] 1.3 Add a test over the real WebSocket: a run started through the API arrives as `run` messages, and `runEnded` only once the run is stored. Verify: it passes

## 2. Simulation view

- [x] 2.1 Accept `run` and `runEnded` in `LiveConnection` and add their types. Verify: Karma tests for both messages, malformed ones and a new client's status pass
- [x] 2.2 Add the form service with defaults, validators and the request body, and the duration functions. Verify: Karma tests for every limit, one decimal, whole numbers, empty fields, the total, T and h:mm:ss, and the kept values pass
- [x] 2.3 Add the simulation view with the form, durations and the lazy route and navigation link. Verify: Karma tests that errors show and block starting and that T = 150 min and 1:15:00 show for the defaults pass
- [x] 2.4 Add the API service, start, stop and the messages for their outcomes. Verify: Karma tests for the request sent, a refusal's message, an unreachable backend and the buttons' states pass
- [x] 2.5 Add the progress panel. Verify: Karma tests for the seven values, their updates, the percentage at the very end and the notice after a run pass
- [x] 2.6 Show the active run in the shell. Verify: Karma tests for appearing, progress, disappearing, the link and a lost connection pass, and `gradle testFrontend buildFrontend` has no new warnings

## 3. Browser test and documentation

- [x] 3.1 Add the browser test of "Done when" with two pages. Verify: `gradle testApp` passes
- [x] 3.2 Describe the view and the two messages in `README.md`. Verify: the text matches the running UI

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` check by hand in a browser that the defaults show T = 150 min and 1:15:00, start and stop a run with two tabs open, and review screenshots including a narrow window. Verify: both builds pass, the observations hold, and no page errors occur

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
