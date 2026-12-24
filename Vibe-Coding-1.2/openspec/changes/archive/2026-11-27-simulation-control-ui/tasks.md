# Tasks

## 1. Backend: run messages

- [x] 1.1 Let `RunService` tell listeners that a run is over and whether it was stored. Verify: service tests for a run reaching T, a stop, a failed store, a failing engine tick and a throwing listener; called once each time, with the status idle.
- [x] 1.2 Give `ClientOutbox` the `run` flag and the queue of ended runs. Verify: outbox tests for the order, for merging `run` and for keeping two ended runs of a held-up client.
- [x] 1.3 Send both messages from `LivePush`. Verify: push tests for the cadence while active, silence without a run, and the end with and without storing.
- [x] 1.4 Check both messages on a real WebSocket of the running application. Verify: socket test: connect without a run and during one, `run` equal to `GET /api/simulation`, and `runEnded` only once the results are in the database.

## 2. Frontend: data and form

- [x] 2.1 Deliver the run status from `LiveConnectionService`. Verify: Karma tests, including unreadable `run` messages and keeping the status while the connection is lost.
- [x] 2.2 Add the form service with defaults, validators and the T and real-duration calculation. Verify: Karma tests for every limit on both sides, the decimals, empty input, the total duration and the formatting.
- [x] 2.3 Add the request service. Verify: Karma tests with a test HTTP backend for the body sent and for each kind of error text.

## 3. Frontend: view and shell

- [x] 3.1 Build the form part of the simulation view and route `/simulation` to it. Verify: Karma tests for the defaults, T = 150 min and 1:15:00, live updates, messages, the disabled start button and values kept after leaving the view.
- [x] 3.2 Add start, stop and the progress display. Verify: Karma tests for the requests, the pending state, the rejection message and its removal, the figures, rounding down, no run and a lost connection.
- [x] 3.3 Add the run indicator to the shell. Verify: Karma tests for shown, hidden, outdated and the link.

## 4. Integration

- [x] 4.1 Add the browser test of PLAN.md's "Done when". Verify: `gradle testApp` passes; it starts a run, sees progress and the indicator on another route, gets the rejection on a second page and stops the run.
- [x] 4.2 Update the README for the screen and the two messages. Verify: each statement matches the application.
- [x] 4.3 Verify the whole. Verify: `gradle clean build` and `gradle testApp` pass; the app started with `gradle bootRun` shows T = 150 min and 1:15:00 with the defaults, and the view looks right in a screenshot.

## 5. Verification fixes

- [x] 5.1 Send the end of a run once, also when the timer saw the run just before it ended. Verify: a push test with that interleaving, which fails without the change.
- [x] 5.2 Remove the handling of a form submission that no browser makes, and correct the "Change" scenario of the duration display. Verify: Karma passes; Enter in such a form submits nothing in headless Chrome.

## Workflow follow-up

- Run the verification, fix what it finds, then sync the delta specs and archive the change.
