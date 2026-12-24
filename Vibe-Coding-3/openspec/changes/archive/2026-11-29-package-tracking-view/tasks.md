# Tasks

## 1. Backend

- [x] 1.1 Add `RunTracking` and pass it to listeners with each status of an active run. Verify: JUnit tests of the 100-package limit, the machine and progress of a package along the whole path with both visits of `VacuumGripper01`, statistics over all packages and no completion yet pass
- [x] 1.2 Send `tracking` from `LiveBroadcaster` and `ClientChannel`. Verify: JUnit tests with fake clients for the cadence, a new client, no run, after a run, a new run and a slow client, and the existing push tests pass
- [x] 1.3 Extend the real-WebSocket test: `tracking` arrives during a run and none after it. Verify: it passes

## 2. Tracking view

- [x] 2.1 Accept `tracking` in `LiveConnection`. Verify: Karma tests for the message and malformed ones pass
- [x] 2.2 Add the `/tracking` view, route and navigation link. Verify: Karma tests for no run, waiting, a new run, rows, their order and progress, the statistics and `—`, a lost connection and the navigation pass, and `gradle testFrontend buildFrontend` has no new warnings

## 3. Browser test and documentation

- [x] 3.1 Add the browser test: a package row and the statistics during a run, and the notice after it. Verify: `gradle testApp` passes
- [x] 3.2 Describe the view and the message in `README.md`. Verify: the text matches the running UI

## 4. Integration

- [x] 4.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` check by hand a run with T = 600 min, s = 500 and g = 1.0: more than 100 packages are generated and no more than 100 rows are ever listed; review screenshots including a narrow window. Verify: both builds pass, the observations hold, and no page errors occur

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
