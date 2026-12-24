# Tasks

## 1. Model

- [x] 1.1 Add `SimulationService` (attributes, `startRun`, `stopRun`) to `models/Ftdt.umlp`, run `gradle :backend:build -x test`, then the 63-byte schema check; verify the build passes, the check prints nothing and the generated command classes exist
- [x] 1.2 Read the generated singleton and command API and record it in `design.md`; verify the design names the real classes and setters

## 2. Control layer

- [x] 2.1 Implement `RunRequest.validate` and tests for every range, the decimal rule, the duration limits and a valid input; verify the tests pass
- [x] 2.2 Implement `Clock`, `RunStatusSink` and `RunController` (start, second-start rejection, pacing, progress every 250 ms, stop, end with stored results, reset, logging); verify unit tests with a fake clock and a recording sink: rejection leaves nothing changed, speed arithmetic, progress never above total, stop and end store results, log lines
- [x] 2.3 Add the acceptance tests AC-7 (T = 10, g = 3, s = 20, stopped after 15 s fake time: generated 2, completed 1, energy about 20.26 Wh within 5 %) and AC-8 (AC-5 parameters at s = 10 and s = 500 within 5 %); verify they pass

## 3. Integration

- [x] 3.1 Implement the production status sink on the generated singleton, the two commands and `RunTicker`; verify mock-based tests that start and stop through the command classes and read the singleton and the stored run
- [x] 3.2 Add the database-backed test: run, then re-initialise the managers and read run, parameters and six results back; add the live-twin test (values unchanged by a run); verify they pass
- [x] 3.3 Add the integration test with the real ticker and the system clock (short run at high speed) and run the backend once to see the start-up reset line in its log; verify the test passes and the log shows the reset

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`, the standing greps (no carrental, no jdbc, no `publish(` in service and ingest, no run deletion) and the schema check; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
