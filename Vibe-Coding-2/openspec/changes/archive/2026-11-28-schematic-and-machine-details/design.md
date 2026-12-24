# Design

## Context

The frontend has `LiveConnectionService` (twins as a `BehaviorSubject`), `MonitoringComponent` and `MachineCardComponent`. The `liveTwins` message carries every Table 3.1 attribute, unset enumerations as null. PLAN.md Decisions "Schematic", "Charts and icons" and "Frontend style" are binding and not repeated.

## Goals / Non-Goals

**Goals:**
- A schematic and a dialog that step 13 can feed with simulated data.

**Non-Goals:**
- Packages, legend, overload and counter (step 13).
- Opening details from the schematic: MON-3 asks for the card.
- Any backend change.

## Decisions

### Schematic component
`LineSchematicComponent` takes only a list of `{machineName, state}`. Node positions and the six edges are fixed data in the component, laid out as SRS Figure 2: sorting line, first gripper and conveyor belt down the left; high bay, `VacuumGripper01` and processing station down the right; the two transfers between the last two run side by side. Each edge has an arrowhead and its number 1 to 6, which is its order along the path. The SVG scales with its box (`viewBox`), up to a fixed width, above the cards. Nodes carry `data-machine` and `data-state` and are tracked by name, so updates change them in place. The SVG is a labelled group, not an image, so that screen readers still read names and states.
*Alternative:* draw it with Plotly. Rejected by the "Schematic" decision.

### State colours
The three colours become CSS custom properties in `styles.css`, used by the card's dot and the schematic, so they cannot drift apart. Text on grey is black, on green and red white, for contrast.

### Opening the details
The machine name in the card heading becomes a real button whose clickable area is stretched over the whole card. So a click anywhere on the card opens the details, Enter and space work without extra code, and the card keeps its heading. The card only emits an event; `MonitoringComponent` opens the dialog.
*Alternative:* a click handler and `role="button"` on the card. Rejected: it hides the heading and chart text from screen readers.

### Dialog
`MachineDetailsComponent` receives only the machine name and reads the twin and connection state from `LiveConnectionService` itself, so it stays current while open, including over reconnects. Material closes it on Escape, returns the focus and closes it on navigation.

### Attribute list
A table in the frontend names the attributes of each machine in Table 3.1 order. The dialog lists that table, not the keys it happens to receive, so an attribute cannot silently go missing and the order is fixed. Names are shown as in Table 3.1, and booleans as true or false, because the details are the exact record; the card summary stays the readable one. The degree format is shared with the summary.

### Charts keep their height
Found by the live check of this step: Plotly writes into the layout object it is given, and when it handles a window resize it removes the layout's height and sizes its box to 100 % of the element around it. All cards shared one layout object, and that element had no height, so charts collapsed to nothing. `PlotlyChartComponent` now gives Plotly a copy of the layout, and gives the element the layout's height. A Karma test with two charts sharing a layout showed that either measure alone is not enough. After a resize, Plotly's innermost box can still measure 0 until new data arrives; the chart in it is drawn in full, and the element's height keeps the card's layout, as a run of 21 window resizes confirmed.

### Tests
Karma checks the attribute names of all five types against lists written out in the test, and reads node colours as computed styles. The browser tests feed the processor and read the computed fill of the schematic node.

## Risks / Trade-offs

- [The frontend attribute table repeats the backend's] → tests spell out Table 3.1; the browser test compares the dialog's names with `GET /api/twins` for all six machines.
- [The stretched button covers the card, so its text cannot be selected] → accepted; the same values are selectable in the dialog.
