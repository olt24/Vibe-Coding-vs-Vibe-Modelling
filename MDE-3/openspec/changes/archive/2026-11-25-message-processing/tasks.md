# Tasks

## 1. State holder

- [x] 1.1 Implement `TwinValues` (all Table 3.1 attributes with initial values, `timestamp`, copy) and `TwinState` (six machines in process order, transition counter, changed marker, `get`, `takeChanged`, `clearChanged`, `isChanged`, all synchronized); verify with unit tests for initial values, copies being independent, marker and transition counting via `gradle :backend:test`

## 2. Message rules

- [x] 2.1 Implement `MessageProcessor.process` for topic split, payload parsing, value kinds, unknown machine/signal/type, arrival timestamp, `isExecuting`, and the never-throws guarantee, returning `Outcome`; verify with tests for a 6-segment topic, non-JSON payload, payload without `value`, unusable value kinds, unknown machine, signal of another type, wrong value type, null inputs
- [x] 2.2 Add the Table 3.1 rules for `SortingLine01` (conveyor, colour from `command`, ejectors) and the vacuum grippers (rotation, height, forward); verify with tests including RED then ejector gives MIDDLE, ejector without colour, ejector false, rotation 2690 gives about 343.5, height 1770 gives 118, forward 909 gives 61, decimal counters
- [x] 2.3 Add the Table 3.1 rules for `ConveyorBelt01`, `MultiProcessing01` and `HighBay01` (including `highbayActUp`/`highbayActDown`); verify with tests including gripper position rules with false values and the six booleans of each

## 3. Recording

- [x] 3.1 Add the test-only `M1Csv` reader and a test that feeds all 31,911 lines of `material/simple_process.csv` in file order and asserts Table 7.1 (rotation 124.7 and 296.5 to one decimal, heights, forwards, colour/branch, multi-processing, high bay, all states IDLE) and the transition counts 2, 4, 2, 14, 2, 4; verify `gradle :backend:test` passes
- [x] 3.2 Add a test with a malformed line between two valid messages (the valid ones apply) and a test that every one of the 31,911 lines is processed without an exception; verify `gradle :backend:test` passes
- [x] 3.3 Run `gradle build -x testApp` (the frontend transpiler must accept the erased classes) and the standing greps (no carrental, no jdbc); verify both print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
