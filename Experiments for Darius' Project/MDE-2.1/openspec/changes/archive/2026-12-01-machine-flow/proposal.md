# Proposal

## Why

The machine flow view only shows its heading. The overview and the dashboard list the machines, but no view shows how a workpiece moves through the line, in particular that the second gripper handles it twice (SRS 1.3, MON-4).

## What Changes

- The machine flow view draws the six machines of the line as a connected flow: SortingLine #1 to VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, back to VacuumGripper #2 and on to HighBay #1.
- VacuumGripper #2 is drawn once, with two connectors in and two out; every connector shows its direction.
- Each machine is coloured by its state, with its name and state written on it.
- Selecting a machine opens its details dialog.
- The states update by themselves.

## Capabilities

### New Capabilities

- `machine-flow`: the drawing of the line's flow with its machines and directed connectors, their state colours, opening the details from it, and that it stays current.

### Modified Capabilities

None. The state colours and the details dialog of `monitoring-views` are reused as they are.

## Impact

- Frontend only: `gui.monitoring.MachineFlow` with hand-written logic and styles, and a lookup by machine ID in `gui/logic`.
- `MachineDetails`, `StateBadge` and the state colours of step 06 are reused unchanged.
- The connectors are Material icons whose shape the view's style sheet draws itself, so that they do not need the icon font the application shell loads from Google Fonts.
- No change to the model or the backend.
