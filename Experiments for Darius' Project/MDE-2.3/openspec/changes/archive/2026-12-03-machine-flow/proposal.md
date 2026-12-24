# Proposal

## Why

The machine flow view is still an empty page. MON-4 asks for the line drawn as a connected flow in which
the state of every machine can be read by its colour and its details can be opened.

## What Changes

- The machine flow view draws the six machines connected as in SRS 1.3: SortingLine #1 to VacuumGripper #1
  to ConveyorBelt #1 to VacuumGripper #2 to MultiProcessingwithOven #1 and back to VacuumGripper #2 to
  HighBay #1, with VacuumGripper #2 drawn once.
- Each of the six connectors shows its direction.
- Each machine is filled with a colour of its own for each of the seven states.
- Selecting a machine opens its details. States change without reload.

## Capabilities

### New Capabilities
- `machine-flow`: the drawing of the production line as a connected flow, its state colours and the way to
  a machine's details.

### Modified Capabilities

## Impact

- `frontend/src/main/gui/gui/monitoring/MachineFlow.gui` and `.scss`; new component `FlowNode` with
  stylesheet; hand-written Java for both and a helper in `frontend/src/main/java/gui/logic`.
- New GUI tests in `frontend/src/test/java/gui`.
- No change of model, backend or dependencies.
- `README.md` state paragraph.
