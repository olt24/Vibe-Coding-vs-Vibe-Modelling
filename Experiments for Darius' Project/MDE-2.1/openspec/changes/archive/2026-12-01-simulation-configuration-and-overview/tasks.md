# Tasks

## 1. Form and list logic

- [x] 1.1 Add `SimulationForm` to `frontend/src/main/java/gui/logic` (presets, six slot keys in line order, defaults, default name, key text, check with messages naming the field); verify with JVM tests for the defaults, the default name, each of the four refusals, bad numbers and ranges, the key text in line order and that the keys equal the backend's `SlotKey`
- [x] 1.2 Add `SimulationList` (status and mode texts, filter, sort by start time, status or name in both directions, ties newest first); verify with JVM tests for every filter, all six sort orders, ties and case-insensitive names

## 2. The page

- [x] 2.1 Build the new-run form in `SimulationOverview.gui` with its Java class: all parameters of Table 3.3 with their defaults, the default name following the run count, messages, and Start calling `startSimulation`; verify with a mock GUI test that a refusal sends nothing and leaves the run count unchanged and that a clean form sends the right arguments, and that `gradle build -x testApp` passes
- [x] 2.2 Build the run list with filter and sort inputs; verify with tests that the displayed order follows the filter and sort parameters, and that the build passes

## 3. Acceptance in the browser

- [x] 3.1 Verify in the running application that the AC-5 configuration appears as running and becomes finished with 6 machines and 144 Wh without reload, that the AC-6 run finishes after about 6 s with 120 Wh and 2 machines, that each refusal shows its message and creates nothing, and that filter and sorts work while runs change; verify the seven views open without browser errors and the backend log shows no new errors

## 4. Documentation

- [x] 4.1 Record the page, the helpers and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 5. Integration checks

- [x] 5.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
