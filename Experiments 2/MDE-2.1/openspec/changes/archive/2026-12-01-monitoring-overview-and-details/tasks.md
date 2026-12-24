# Tasks

## 1. Readable form and order (plain Java)

- [x] 1.1 Add `gui.logic.MachineText` and `MachineOrder` with JUnit tests for every readable-form rule, the labels of every type and the line order including further instances and its agreement with the backend's; verify `gradle :frontend:test` passes

## 2. Views

- [x] 2.1 Add `StateBadge`, `MachineDetails` and the monitoring overview with its two layouts, selection and dialog, with their HWC; verify the GUI sync and the build succeed and check the generated routes
- [x] 2.2 Check in the running application that the page address stays `gui/monitoring/MonitoringOverview`, that entries are not rebuilt without a change, and that the open dialog updates live; revise the structure and design if not; verify in a browser
- [x] 2.3 Add `SimulatedGUI` tests for the line order and rendered entries, both layouts, selection and dialog state, and for the rendered details of every type and their update after a change; verify they pass
- [x] 2.4 Add the state colour properties and badge rules to `styles.scss` and the co-located layout styles; verify in a browser, in light and dark mode, that the seven badge colours differ and are readable, and that cards and rows look as intended

## 3. Documentation

- [x] 3.1 Describe the overview and details in `README.md` and record layout and observed traps in the project notes of `AGENTS.md`; verify only the editable section of `AGENTS.md` changes

## 4. Integration checks

- [x] 4.1 Verify a clean `gradle build -x testApp` passes (through quiet-gradle)
- [x] 4.2 With the looping replay running, verify in a browser that cards, rows and the open details of VacuumGripper #1 change without reload, and that the status lines meanwhile show no delay of 1 s or more
- [x] 4.3 With only the broker running, verify that publishing `{"value": true}` to ConveyorBelt01 `isExecuting` changes the state in two open browser tabs within 1 s of the publish
- [x] 4.4 Verify the seven views are still reachable without browser errors and the backend log shows no new errors

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
