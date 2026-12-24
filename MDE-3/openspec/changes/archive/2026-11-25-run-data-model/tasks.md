# Tasks

## 1. Model

- [x] 1.1 Add `SimulationRun`, `SimulationParameters`, `MachineResult` and the two compositions to `models/Ftdt.umlp`, then run `gradle :backend:build -x test`; verify the build passes and the generated `SimulationRunBuilder`, `SimulationParametersBuilder` and `MachineResultBuilder` exist
- [x] 1.2 Run the 63-byte schema check on `backend/build/umlp2java/resources/Ftdt.sql` and read the generated builders (mandatory fields, composition methods, `Optional` and list setters); verify the check prints nothing and record the builder API in `design.md` if it differs from the plan

## 2. Store

- [x] 2.1 Implement `RunParameters`, `RunResultValues` and `RunStore.createRun` (parts first, run last, vector copied, name, running flag); verify mock-based tests: stored run content, six machine results in process order, parameters stored, vector fields equal their parameters, `timeEnded` empty
- [x] 2.2 Implement `RunStore.finishRun` (results, end time, duration, flag cleared, parameters untouched, unknown id rejected); verify tests: all Table 5.1 results written, machine results updated, parameters unchanged, unknown id throws and changes nothing, two runs get positive distinct increasing ids

## 3. Persistence

- [x] 3.1 Add the database-backed test (generated SQL setup on the in-memory test database): create and finish a run, re-initialise the DAO factory and read run, parameters and six results back; verify the test passes and that `backend/data/ftdt.mv.db` is unchanged by it
- [x] 3.2 Add a test that greps the hand-written sources for run deletion (`deleteSimulationRun`, `deleteSimulationParameters`, `deleteMachineResult`); verify it passes

## 4. Real restart

- [x] 4.1 Delete the development database file, start the backend once so the new schema is created, store and finish a run through a temporary test-only entry point (removed afterwards) or the database test on a file URL, stop the backend, start it again and count the stored run, parameter and result rows with the H2 shell; verify one run, one parameter set and six results remain after the restart and record the output

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`, no run deletion) and the schema check; verify the build passes and the greps print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
