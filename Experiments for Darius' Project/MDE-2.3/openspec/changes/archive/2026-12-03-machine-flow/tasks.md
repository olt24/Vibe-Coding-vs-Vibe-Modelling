# Tasks

## 1. Logic

- [x] 1.1 Add `gui/logic/FlowLayout.java` with the machine IDs of the line and the lookup of a machine by ID

## 2. Views

- [x] 2.1 Add component `FlowNode` (`.gui`, `.scss`, Java) with one guard and fill colour per state
- [x] 2.2 Build `MachineFlow.gui` as the grid with six nodes, six arrow icons and the details dialog, with `.scss`
- [x] 2.3 Sync the GUI and write the Java of `MachineFlow`

## 3. Tests and check

- [x] 3.1 Add `MachineFlowTest`: machine per position, a missing machine, one guard per state, a backend state change, selection
- [x] 3.2 Update the state paragraph of `README.md`
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 Run broker, replay, backend and UI: six nodes and connectors, seven distinct colours in both schemes, colours change without reload, `not json` shows ERROR, every node opens its details
