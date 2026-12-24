# Tasks

## 1. Parameters and progress

- [x] 1.1 Add the engine's progress counts; verify a JUnit test shows they equal the counts of the results at many times of a run with overheating
- [x] 1.2 Add `RunParameters` with its parsing and validation; verify JUnit tests accept the limits of Table 3.2 and I-12, reject each kind of invalid value with a message naming it, and give the model's parameters and the parameter vector in the order of OPT-3

## 2. Storage

- [x] 2.1 Add the four tables to `schema.sql` and `RunRepository` for starting and completing a run; verify JUnit tests check every stored value and the vector order, no column for computed values, increasing positive IDs, nothing stored when a write fails, survival of a database reopen, and storing a 365-day run

## 3. Running

- [x] 3.1 Add `SimulationService` with its clock and the shared `Random` bean; verify JUnit tests with a controlled clock show pacing without drift, the end at the duration, AC-7, AC-8, concurrent starts, a stop without a run, the running flag held until the commit, and retrying after a failed store
- [x] 3.2 End the active run when the application stops; verify a test closes the application during a run on a file database and finds it stored with results, and one shows that a run left by an abrupt end has no results and is not running after the next start

## 4. API

- [x] 4.1 Add the simulation controller; verify HTTP tests show 201, each 400 with its message, 415, 409 on a second start and among concurrent ones, 409 on a stop without a run, the progress fields before, during and after a run, refused deletion, and live twins changed only by messages while a run is active

## 5. Documentation

- [x] 5.1 Describe the simulation API and the stored runs in `README.md`; verify the documented requests work as written in the check of 6.2

## 6. Integration checks

- [x] 6.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 6.2 With `gradle bootRun`, start the AC-3 parameters with `curl`, stop after 15 s, and verify `GET /api/simulation` shows `running` false and sensible values; then stop the application
- [x] 6.3 With `gradle composeUp`, stop the backend during a run with `docker compose stop` and verify from a copy of its database that the run is stored with results

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
