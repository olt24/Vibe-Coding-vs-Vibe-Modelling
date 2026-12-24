# Tasks

## 1. Parameters

- [x] 1.1 Add `RunParameters` and `RunParametersParser`. Verify: JUnit tests for the limits, every out-of-range value, wrong kinds of numbers, huge exponents, missing, unknown and repeated fields, over-long and deeply nested bodies, and the parameter vector's order pass

## 2. Storage

- [x] 2.1 Add the four tables and `RunStore` with the writes at start and end. Verify: tests against stored rows for both writes, rollback of a failing write, IDs across a reopened file database, equal values after reopening, and `SqlRulesTest` extended to find removing statements in the Java sources pass
- [x] 2.2 Store a run of 365 days in a file database. Verify: the test finds every result and package record and prints how long the write took

## 3. Lifecycle

- [x] 3.1 Add the `Random` bean and `RunService` with start, ticks, end at T, stop and the status. Verify: tests with a controllable clock for the pace, the end at T, stop at the current time, nothing to stop, a second start, the status before, during and after, and AC-7 and AC-8 pass
- [x] 3.2 Cover concurrent starts and failing writes at start and end, including the retry. Verify: those tests pass
- [x] 3.3 End and store the active run at shutdown. Verify: tests that restart the whole application on a file database after an orderly shutdown and after an abandoned run pass

## 4. API

- [x] 4.1 Add `SimulationController`. Verify: tests on a real port for 201, 200, 400, 409, 415 and 500 with their messages, the JSON shape of the status, and DELETE requests removing nothing pass
- [x] 4.2 Add tests that a run changes no live twin while messages are processed, and that `simulation.run` imports nothing else from the live side. Verify: they pass

## 5. Deployment and documentation

- [x] 5.1 Give the backend `stop_grace_period` in `compose.yaml` and describe the API, the parameters and what is stored in `README.md`. Verify: `DeploymentFilesTest` checks the setting, and the README's `curl` commands work as written

## 6. Integration

- [x] 6.1 Run `gradle clean build` and `gradle clean build -x testApp`, then with `gradle bootRun` do AC-7 by hand with `curl`: start, wait 15 s, stop. Verify: both builds pass and `GET /api/simulation` shows `running` false with the expected counts
- [x] 6.2 With `gradle composeUp`, run one run to its end and stop the containers during another. Verify: both are stored with results after a restart and no run is active; then remove this project's containers and volume and leave other Docker data unchanged

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
