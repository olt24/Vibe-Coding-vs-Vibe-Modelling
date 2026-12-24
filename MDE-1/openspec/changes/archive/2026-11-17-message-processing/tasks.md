# Tasks

## 1. Catalog correction

- [x] 1.1 Change the HighBay signals in `MachineCatalog` to `highbayActUp` and `highbayActDown` and extend `MachineCatalogTest` (HighBay list contains them, does not contain `highbayActCantileverUp/Down`, size stays 9); verify `gradle :backend:test` passes

## 2. State model

- [x] 2.1 Add `MachineRecord` and `TwinState` in `ftdt.ingest` (six machines in process order, initial values of Table 3.1, per-machine lock, state-transition counter, changed marker, `drainChanged()` returning immutable copies, attribute comparison excluding `timestamp`); verify with `TwinStateTest` (initial values, transition counting, marker set and cleared, copies are independent)

## 3. Message processing

- [x] 3.1 Add `MessageProcessor.process(topic, payload, arrival)` with topic parsing, machine and signal checks via `MachineCatalog`, payload parsing with Jackson, value-type checks, counters, logging (WARNING for type errors, unknown signals only counted) and the catch-all that never throws; verify with `MessageProcessorTest` for a 6-segment topic, a non-JSON payload, a payload without `value`, an `object`/`array`/`null` value, an unknown machine, an unknown signal, a signal of another machine type, a wrong value type, and a malformed message followed by a valid one
- [x] 3.2 Implement the Table 3.1 rules for SortingLine (conveyor, colour from `command`, ejectors with `colorPresent` NONE and false cases), VacuumGripper (rotation, height, forward, decimal counts), ConveyorBelt (`forward`, `conveyorRunning` from `isExecuting`), MultiProcessing (gripper position, six booleans, false values leave the position unchanged) and HighBay (six booleans including `highbayActUp`/`highbayActDown`, two counters as whole numbers), `timestamp` = arrival time and `isExecuting` for all types; verify with one unit test per rule including `cantileverUp` and `cantileverDown`

## 4. Recording M-1

- [x] 4.1 Add a test-only reader for `material/simple_process.csv` (quoted JSON with doubled quotes, six fields, project-root lookup) and `RecordingM1Test` that feeds all 31,911 messages in file order; verify the final state equals SRS Table 7.1 (rotation 124.7 and 296.5 to one decimal, `SortingLine01` RED/MIDDLE, `MultiProcessing01` TURNTABLE with `turntablePosBelt` and `sensOven` true, all `HighBay01` booleans false, all six IDLE), the transition counts in process order are 2, 4, 2, 14, 2, 4, and the ignored count is at least 27

## 5. Final checks

- [x] 5.1 Run `gradle build -x testApp`, the SEC-2 grep (`grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java`), the `grep -rn "publish(" backend/src/main/java/ftdt/ingest` check and `grep -ri carrental backend/src frontend/src models`; verify all print nothing and the build passes

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code, then verify (`openspec-verify-change`) and archive (`openspec-archive-change`) the change.
