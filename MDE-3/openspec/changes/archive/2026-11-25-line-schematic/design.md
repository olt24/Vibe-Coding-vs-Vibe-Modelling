# Design

## Context

The monitoring page (step 07) shows cards from the live twins and already has helpers that find a twin by machine name. SRS Figure 2 shows the layout: a left column `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01` with E1 and E2 pointing down, E3 pointing right from `ConveyorBelt01` to `VacuumGripper01` in the right column, `MultiProcessing01` below `VacuumGripper01` with E4 down and E5 up, and E6 pointing up from `VacuumGripper01` to `HighBay01` at the top right. The framework's theme in this version does not provide the central colour variables of the styling skill (the component stylesheets contain none), so colours need project variables. A new `.scss` is only applied if `frontend/build/hwc` is a junction to `frontend/src/main/gui` (project note). Colours cannot be component parameters; the instance name is the only CSS hook.

## Goals / Non-Goals

**Goals:** a readable schematic of the package path, state colours chosen by `@guard`, states given as parameters, live colour changes on the monitoring page.

**Non-Goals:** drawing packages and the legend (step 16), simulated states (later), clicking a box.

## Decisions

- **Two components.** `MachineBox(String name, MachineState state)` draws one box; `LineSchematic(MachineState sortingLine01State, vacuumGripper02State, conveyorBelt01State, vacuumGripper01State, multiProcessing01State, highBay01State)` arranges six of them. A separate box component avoids repeating the three-variant `@guard` block six times. Alternative (18 guarded blocks inside `LineSchematic`) rejected.
- **Variants.** `MachineBox` contains three guarded blocks with the instance names `idleBox`, `runningBox` and `overheatedBox`, selected by helper methods `isIdle()`, `isRunning()` and `isOverheated()` of `MachineBox.java` (wrapper return type `Boolean`, enum comparison with `==`); exactly one is true for any state, and an unknown or null state counts as idle. Each variant shows the machine name and the state as text, so colour is not the only signal.
- **Colours.** `MachineBox.scss` defines three variables on `:host` with `light-dark()` (`--schematic-idle`, `--schematic-running`, `--schematic-overheated`, plus a text colour) and styles the three instance names with them; no colour appears anywhere else. Light and dark mode work through `light-dark()`; which half applies follows the `color-scheme` that the framework sets on the page. The component deliberately does not set `color-scheme` itself: a first version that did followed the operating system, so the boxes turned dark on a page that was still light.
- **Layout.** `LineSchematic.gui` uses one `GemGrid` with three fixed-width columns of 13rem, 6rem and 13rem (machines left, arrows between, machines right; with `auto` the columns stretched across the whole page) and seven rows; machines and arrows are `GemGridCell`s (column first, 1-based): `SortingLine01` (1,1), E1 (1,2), `VacuumGripper02` (1,3), E2 (1,4), `ConveyorBelt01` (1,5), E3 (2,5), `VacuumGripper01` (3,5), E4 and E5 (3,6), `MultiProcessing01` (3,7), E6 spanning (3,2) to (3,4) and `HighBay01` (3,1). Arrows are text glyphs with their edge label (for example `↓ E1`, `→ E3`, `↓ E4 ↑ E5`, `↑ E6`). A co-located `LineSchematic.scss` sets the arrow label style; `MachineBox.scss` holds the colours, so there are two stylesheets, one per component.
- **Integration.** `Monitoring.gui` embeds `@LineSchematic(...)` between the header and the cards; `Monitoring.java` gets `getMachineState(String)` returning the `MachineState` of a twin by name (same lookups as the card helpers; IDLE if the twin is not there) and six zero-argument helpers `getSortingLine01State()` to `getHighBay01State()` for the `.gui`, because the GUI generator rejects one helper called with different literal arguments six times ("method overloading is not yet supported"). The six calls re-run on every change-detection cycle and return enums, so no object identity problem arises (unlike the chart data).
- **Tests.** SimulatedGUI-style tests for `MachineBox` (the three predicates for each state, exactly one true, null as idle, state text) and for `Monitoring.getMachineState` after a backend change (client sees the change); a browser check with the real page: six boxes with the right names, one variant per box with distinct computed colours, arrows E1 to E6 present, a live change from the replay or a published message colouring a box within 1 second, and a screenshot.

## Risks / Trade-offs

- [`light-dark()` unsupported in an old browser] → The project targets current browsers; unresolved colours would fall back to the default text colour, and the state text remains.
- [New `.scss` ignored because of the stale-link problem] → Checked in the browser (computed colours), not assumed.
- [Arrow glyphs missing in a font] → Plain arrow characters with the edge label next to them; the labels carry the meaning.
- [Grid cell coordinates swapped (column first)] → Verified visually and by the browser check of the arrow positions.
