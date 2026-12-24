# Tasks

## 1. Readable values

- [x] 1.1 Implement `gui.logic.MachineFormat` with tests for yes/no, direction, every axis combination, degrees with two decimals and millimetres; verify the tests pass

## 2. Views

- [x] 2.1 Add `StateBadge` and the seven state colours with light and dark values; verify the GUI sync and build succeed
- [x] 2.2 Add `MachineDetails` with the five type components; verify `DtpsMockTestSetup` tests assert every shown value of every type on a client
- [x] 2.3 Build the overview with line order, card/list switch and `MachineEntry` with its dialog; verify tests for line order and the layout switch
- [x] 2.4 Add co-located styles and the dark-mode colours; verify screenshots of overview and dialog are readable in light and dark mode

## 3. Documentation and integration

- [x] 3.1 Describe the monitoring overview in `README.md`; verify the description matches the running UI
- [x] 3.2 Verify `gradle build -x testApp` passes without transpiler warnings from hand-written code
- [x] 3.3 Verify with the looping replay that cards, rows and the open details of VacuumGripper #1 change without reload, with no browser errors
- [x] 3.4 Verify with only the broker running that publishing `{"value": true}` to ConveyorBelt01 `isExecuting` changes the state in two open tabs within 1 s
- [x] 3.5 Verify all seven views are still reachable from every view

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
