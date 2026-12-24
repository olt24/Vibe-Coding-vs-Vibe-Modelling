# Tasks

## 1. The helper

- [x] 1.1 Add `RunComparison` to `frontend/src/main/java/gui/logic` (row labels and texts, the aggregates over the slots that have a result, `oneDecimal`, `secondsText`, the slots with results in line order, the per-machine texts); verify with JVM tests for the AC-5 and AC-6 aggregates with unrounded throughputs (548.6 and 579.6, 144 Wh, 24 Wh, 0 s, 12, 0, 6; 120 Wh, 60 Wh, 2), downtime in whole and fractional seconds, rounding edges, machines without a result, a run without slots and `null`

## 2. The view

- [x] 2.1 Build `SimulationComparison` with its Java class (two choices of a run by identifier, the aligned rows, the runs followed as the overview does); verify with mock tests that nothing chosen shows empty rows, a chosen run shows its rows, both sides work at once and for the same run, the options list new runs and keeps its instance, a choice survives a new run, and that `gradle build -x testApp` passes
- [x] 2.2 Add the expandable machine results (`ComparisonMachines` component and a toggle on each side); verify with tests that a side is collapsed by default, expands alone, lists the slots with results in line order with the values of SRS Table 7.2, and that the build passes

## 3. Acceptance in the browser

- [x] 3.1 Verify in the running application that comparing an AC-5 run with an AC-6 run shows 144 Wh, 24 Wh, 548.6 pkg/h, 0 s, 12, 0 and 6 machines against 120 Wh, 60 Wh, 579.6 pkg/h and 2 machines, that expanding the AC-5 side shows Table 7.2, that a running run's values follow it live and a new run appears in the choices without reload, and that the seven views open without browser errors and the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the helper, the component and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
