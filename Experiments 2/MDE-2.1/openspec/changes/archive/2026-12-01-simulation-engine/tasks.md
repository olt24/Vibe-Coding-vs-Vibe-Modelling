# Tasks

## 1. The model's fixed parts

- [x] 1.1 Add the constants, `SlotKey` with Table 4.1, `SlotState`, `RunConfig`, `Batch` and `ActionLog`; verify with tests that compare every slot's transitions, durations and cycle with Table 4.1 (44,000 ms in all), cover batch order and shuffle, refused configurations and the log limit

## 2. One slot in plant time

- [x] 2.1 Add `SlotProcess` with the results of Table 4.3: transitions, effects and resets, extra times, errors, recovery, retries, permanent failure and log lines; verify with tests that step single slots without waiting, including the slot values of AC-5 to AC-8, the effects, quiet and verbose logs, and the rules for errored transitions

## 3. Runs in real time

- [x] 3.1 Add `SimulationRun` and `RunObserver`: full and partial runs, event order, real time by speed, run states and results, stop; verify with tests of AC-5 to AC-8 within the tolerances of SRS chapter 7, the observer's order, a waiting slot, the first of two failures, and an observer that throws
- [x] 3.2 Verify with tests that equal seeds give equal plant results at speed 1,000 and 10,000 for full and partial runs with errors, that 1,000 gripper workpieces at speed 10,000 take under 3 s, that a stop at speed 1 and at speed 10,000 ends within 1 s with the results of the stopping rules, and that a verbose run keeps at most 400 lines per slot; run them repeatedly to check they are stable

## 4. Documentation

- [x] 4.1 Record the package, its interface and the assumptions in the project notes of `AGENTS.md`, and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes, leaves every GUI source in place and puts no simulation class into the browser code
- [x] 5.2 Verify backend and UI start, the views open without browser errors and the backend log shows no new errors

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
