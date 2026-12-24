# Tasks

## 1. Backend

- [x] 1.1 Add running colour and lead-time totals and the latest packages to the engine; verify with engine tests that they agree with the values from all packages throughout a run with more than 100 packages, and that the engine's results do not change
- [x] 1.2 Add `RunTracking` to the run service and `RunFeed`; verify with tests for the 100-package limit and order, progress and machine at both VacuumGripper01 passes and at the ends of the path, statistics over all packages, no lead time before the first completion, and the empty form without an active run
- [x] 1.3 Send `tracking` on connect and every 500 ms while a run is active; verify with outbox and socket tests (on connect with and without a run, the rate, silence after the end), with `gradle :test` passing

## 2. Frontend

- [x] 2.1 Read `tracking` in `LiveConnectionService`; verify with Karma tests, including unreadable data
- [x] 2.2 Add the `/tracking` view with its route and navigation link, and move the package colours to the global styles; verify with Karma tests for no run, waiting, rows and their order, progress texts, statistics with two decimals and "—", data of another run, a lost connection, rows that stay the same elements and the time 100 rows take to update

## 3. Whole system

- [x] 3.1 Add a browser test that sees a package row and statistics during a run and the note after it; verify with `gradle :testApp`
- [x] 3.2 Describe the view and the message in `README.md`; verify the text against the running application
- [x] 3.3 Run `gradle clean build`, then check `gradle bootRun` by hand (headless browser) with T = 600 min, s = 500, g = 1.0: more than 100 packages are generated and the view never lists more than 100 rows; verify by recording row counts through the whole run, with no page errors, and look at screenshots

## Workflow follow-up

- Verify the change, then archive it with the specs synced, and check `gradle build` and `gradle bootRun` once more.
