# Proposal

## Why

The monitoring page lists the six machines as separate cards, but the analyst also needs to see how the line is built: which machine hands the package to which, and which machines are working right now. A schematic of the package path with every machine coloured by its state shows this at a glance (MON-2) and later becomes the place where simulated packages are drawn.

## What Changes

- New component `gui.LineSchematic`: the six machines as boxes laid out along the package path of SRS Figure 2 (`SortingLine01` → `VacuumGripper02` → `ConveyorBelt01` → `VacuumGripper01` → `MultiProcessing01` and back to `VacuumGripper01` → `HighBay01`), connected by arrows labelled with the transfer edges E1 to E6. `VacuumGripper01` appears once and is visibly used twice (E3 and E5 in, E4 and E6 out).
- New small component `gui.MachineBox`: one box with the machine name and its state, drawn in one of three variants chosen by `@guard`: IDLE grey, RUNNING green, OVERHEATED red.
- `LineSchematic` takes the six machine states as parameters, so the live twins now and the simulated twins later can be passed in.
- The monitoring page embeds the schematic above the cards and passes the live states, so the colours follow the line while it works.
- Colours come from three project colour variables defined once in the stylesheet (with `light-dark()`), not from component parameters.
- Package drawing and the legend are not part of this change (step 16).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities
- `live-monitoring`: requirements are added for the line schematic, the state colours and the schematic following the live states.

## Impact

- Frontend: new `LineSchematic.gui` and `MachineBox.gui` with Java helpers and co-located `.scss` files; `Monitoring.gui` and `Monitoring.java` embed the schematic and provide the six states; new SimulatedGUI tests.
- No backend, model or schema change.
- Covers MON-2 (without the package drawing and legend, which belong to step 16).
