# Tasks

## 1. Backend: tracking

- [x] 1.1 Add running totals and `tracking(limit)` to the engine, with the package path. Verify: engine tests for the limit of 100 and the order, both VacuumGripper01 passes, completion, the path against the transfer edges, and agreement with `results()` throughout a long run.
- [x] 1.2 Publish the tracking figures from `RunService`. Verify: service tests for the data of an active run with more than 100 packages (machines, progress at both passes, statistics over all) and null without a run.
- [x] 1.3 Send the `tracking` message from the live push. Verify: outbox and push tests for the connect message, the 500 ms cadence, silence without a run and no message after the end; a socket test for its fields.

## 2. Frontend: tracking view

- [x] 2.1 Deliver the tracking figures from the live connection. Verify: Karma tests, including unreadable messages and null.
- [x] 2.2 Build the view and route `/tracking` to it. Verify: Karma tests for no run, waiting, rows, order, progress, statistics, "—", another run's data, in-place updates and a lost connection.

## 3. Fixes to earlier steps

- [x] 3.1 Call m the machine speed multiplier in the simulation view and the README. Verify: a Karma test of the heading; no "power multiplier" is left outside `machinePowerMultipliers` and the archive.
- [x] 3.2 Send `run` first. Verify: outbox and socket tests of the order, which fail without the change; `runEnded` still comes after the `run` message.
- [x] 3.3 Keep the top bar's height at 1024 px when a run starts. Verify: a browser test comparing the height with and without a run, which fails without the change.

## 4. Integration

- [x] 4.1 Add the browser test of PLAN.md's "Done when". Verify: `gradle testApp` passes; it sees a package row and the statistics during a run.
- [x] 4.2 Update the README for the view and the message. Verify: each statement matches the application.
- [x] 4.3 Verify the whole. Verify: `gradle clean build` passes; in the app started with `gradle bootRun`, a run with T = 600 min, s = 500 and g = 1.0 creates more than 100 packages and the view never lists more than 100 rows.

## 5. Verification fixes

- [x] 5.1 Fit the table into a window 360 px wide. Verify: a browser check with six-digit IDs and the longest machine name in every row, which fails without the change.

## Workflow follow-up

- Run the verification, fix what it finds, then sync the delta specs and archive the change.
