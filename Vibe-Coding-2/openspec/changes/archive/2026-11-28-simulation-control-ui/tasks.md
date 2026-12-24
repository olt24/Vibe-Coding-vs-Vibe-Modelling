# Tasks

## 1. Push of the run

- [x] 1.1 Add `RunFeed` and implement it in `SimulationService`: end listeners called once per run after its end is stored; verify with tests in `SimulationServiceTest` for stop, reaching T, a failing store (no call until it succeeds) and a throwing listener
- [x] 1.2 Give `ClientOutbox` the run flag and the ended IDs, sent in the order twins, activity, run, runEnded; verify in `ClientOutboxTest`, including two ends while a send is blocked
- [x] 1.3 Make `LivePush` send `run` on connect, on each tick while running and after each end, then `runEnded`; verify with socket tests against the real application: connect, progress at most per 200 ms, end by stop, a run shorter than a tick, silence without a run, and `runEnded` only after the run is stored
- [x] 1.4 Verify that a failing store keeps `run` saying active and holds back `runEnded`, and that the existing push tests (stalled client, latency) still pass with `gradle :test`

## 2. Frontend

- [x] 2.1 Read `run` and `runEnded` in `LiveConnectionService` (`run$`, `runEnded$`); verify with Karma tests, including unreadable data and a reconnect
- [x] 2.2 Add the form service with defaults, I-12 validators, T and real duration; verify with Karma tests for every limit, decimals, empty fields, the total duration, the two examples of the spec and that values survive
- [x] 2.3 Add the API service for start and stop with `HttpClient`; verify with Karma tests for the request body, the backend's message and an unreachable backend
- [x] 2.4 Add the `/simulation` view (form, T and real duration, buttons, progress, lost-connection notice) and its route; verify with component tests for defaults, errors blocking start, buttons, the refusal message, progress and its end
- [x] 2.5 Add the navigation link and the run indicator to the app shell; verify with Karma tests that it shows on several routes, links to the view, is marked when the connection is lost and goes when the run ends

## 3. Whole system

- [x] 3.1 Add `SimulationBrowserTest`: defaults show 150 min and 1:15:00, start, progress, indicator on `/`, kept values, refusal on a second page, stop seen by both pages; verify with `gradle :testApp`
- [x] 3.2 Describe the view and the two messages in `README.md`; verify the text against the running application
- [x] 3.3 Run `gradle clean build` and check `gradle bootRun` by hand (headless browser): the default form shows T = 150 min and real duration 1:15:00, a run shows progress and the indicator, and stopping removes them; verify no page errors and look at screenshots

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
