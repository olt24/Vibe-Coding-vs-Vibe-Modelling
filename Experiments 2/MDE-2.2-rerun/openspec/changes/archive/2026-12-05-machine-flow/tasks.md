# Tasks

## 1. Flow view

- [x] 1.1 Add `gui/monitoring/FlowNode.gui` and `FlowNode.scss`: wraps the card entry of a machine and colours its button by each of the seven states
- [x] 1.2 Build `MachineFlow.gui` and `MachineFlow.scss`: grid with six machine places, six named directed connectors, "not configured" for a missing line machine
- [x] 1.3 Put the lookup of a machine by line position in `gui/logic/MachineOrder` (JSweet-safe)

## 2. Tests

- [x] 2.1 GUI tests: each place of the flow holds the right machine, a missing line machine leaves its place unconfigured, a node follows a state change and opens its details
- [x] 2.2 Unit test of the lookup by line position
- [x] 2.3 Extend `StylesheetsTest` to the flow stylesheets

## 3. Fixes and notes

- [x] 3.1 Describe the flow view in `README.md` and record the build-folder hazard there and in the editable project context of `AGENTS.md`

- [x] 3.2 Stop the frontend build from deleting GUI sources through `build/app/hwc`, shown with a throwaway source file before and after

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes through quiet-gradle and the GUI sources are intact afterwards
- [x] 4.2 Backend and UI start; in the browser: six machines, six visible arrows with direction, VacuumGripper #2 once; light and dark mode with seven distinct state colours
- [x] 4.3 Looping replay changes the node colours without reload; `not json` on one `isExecuting` topic colours that node ERROR; clicking each node opens the right details and a dialog stays open across state changes
- [x] 4.4 Run the jsweet-reviewer and implementation-reviewer checks over the changed files
