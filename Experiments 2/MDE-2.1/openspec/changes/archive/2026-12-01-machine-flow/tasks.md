# Tasks

## 1. Lookup by machine ID

- [x] 1.1 Add to `MachineOrder` the machine of a machine ID (none or one) and the ID at a line position, with tests for the six delivered machines, a missing one, a further one and an empty list; verify `gradle :frontend:test` passes

## 2. Machine flow view

- [x] 2.1 Build the grid with six nodes, six connectors and the details dialog, with its HWC; verify the build succeeds, the route stays `monitoring/MachineFlow` and the existing tests pass
- [x] 2.2 Add `SimulatedGUI` tests for the six nodes, gripper 2 once, the six connectors, each node's selection, another configuration and node states following the backend; verify they pass
- [x] 2.3 Add the co-located styles for the grid and the node colours; verify in a browser that every connector lies between its two machines and points to the target, that all seven state colours differ and are readable in light and dark mode, that the diagram scrolls in a narrow window, and what the view looks like without the icon font
- [x] 2.4 Check in the running application that clicking each of the six nodes opens the right details, the dialog closes, and the console stays free of errors

## 3. Documentation

- [x] 3.1 Describe the machine flow in `README.md` and record layout and observed traps in the project notes of `AGENTS.md`; verify only the editable section of `AGENTS.md` changes

## 4. Integration checks

- [x] 4.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place
- [x] 4.2 With the looping replay running, verify in a browser that node colours and state names change without reload, and that the backend status lines show no delay of 1 s or more
- [x] 4.3 Verify that publishing `not json` to one `isExecuting` topic shows that node in the ERROR colour within 1 s
- [x] 4.4 Verify the seven views are still reachable without browser errors and the backend log shows no new errors

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
