## Why

The monitoring page shows the six machines as separate cards, so a user cannot see how they are connected or where along the line something is happening. SRS MON-2 asks for a schematic of the line along the package path, with each machine coloured by its state.

## What Changes

- The `Monitoring` page gains a schematic of the line (new component `gui.LineSchematic`) above the machine cards.
- The schematic draws the six machines as boxes along the package path of SRS Figure 2, with `VacuumGripper01` linked both to `MultiProcessing01` (there and back) and to `HighBay01`.
- Each box shows the machine name and `state` and is coloured grey (`IDLE`), green (`RUNNING`) or red (`OVERHEATED`).
- The schematic is handed the six states from outside, so that a later step can pass the states of simulated twins.
- Out of scope: drawing packages and the legend (PLAN step 16), simulated twins (step 17).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `monitoring`: adds the line schematic and the colouring of its machines by state.

## Impact

- Frontend only: new `LineSchematic.gui`, `LineSchematic.scss`, a box component, one helper in `gui.Monitoring`, a GUI test.
- No model, backend, dependency or data changes.
