# Proposal

## Why

The monitoring page shows each machine as a separate card, but not how the machines are connected. SRS MON-2 asks for a schematic of the line in which each machine is coloured by its state, so a user sees at a glance where the packages are and which machine is running or overheated. The component must also accept the six states as parameters, so the simulated twins of step 17 can reuse it.

## What Changes

- New component `gui.LineSchematic` taking the six machine states as parameters: six boxes in process order along the package path of SRS Figure 2, with an arrow between consecutive boxes and a second link from `VacuumGripper01` to `HighBay01` (the package is carried twice).
- Each box is coloured by its state: IDLE grey, RUNNING green, OVERHEATED red; an unknown state shows as idle. The colour comes from three `@guard` variants per box and from theme custom properties in one co-located `.scss`, not from a colour parameter and not from literal colours.
- The `Monitoring` page shows the schematic above the cards, fed with the states of the live twins; a new helper in the page returns a machine's state from the twin lists.
- Package drawing and legend are not part of this change (step 16).

## Capabilities

### New Capabilities
- `line-schematic`: the schematic of the production line with the six machines in process order, linked as in SRS Figure 2, each coloured by its state, usable with any set of six states.

### Modified Capabilities

None. The `monitoring-cards` requirements are unchanged; the schematic is an added section of the same page and is specified in its own capability.

## Impact

- Frontend: new `frontend/src/main/gui/gui/LineSchematic.gui`, `LineSchematic.scss`, `frontend/src/main/java/gui/LineSchematic.java`; edited `Monitoring.gui` and `Monitoring.java`.
- Tests: new `LineSchematicTest`; additions to `MonitoringTest`.
- No model, backend or build file change.
- Covers MON-2.
