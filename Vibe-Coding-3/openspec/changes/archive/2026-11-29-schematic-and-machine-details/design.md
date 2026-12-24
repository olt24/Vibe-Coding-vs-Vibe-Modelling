# Design

## Context

`MonitoringComponent` renders a card per machine from `LiveConnection.twins$`; all data both new views need already arrives. Figure 2 of the SRS (page 17) places `SortingLine01`, `VacuumGripper02` and `ConveyorBelt01` in a left column from top to bottom, and `HighBay01`, `VacuumGripper01` and `MultiProcessing01` in a right column. PLAN.md Decision "Schematic" is binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:** views that step 13 can extend with simulated twins and packages without redrawing the layout.

**Non-Goals:** backend changes, packages, run values, a routed details page, zooming.

## Decisions

### Schematic (`SchematicComponent`)
An inline SVG with a fixed `viewBox` that scales to the available width, up to a maximum; on narrow screens it scrolls sideways rather than becoming unreadably small. Node positions and the six edges are constant data (`E1`–`E6` with source, target and path), laid out as in Figure 2; E4 and E5 are two parallel lines between the same nodes, with arrow heads showing opposite directions. Each edge carries its SRS label. A node is a `<g>` with a rectangle, the machine name and the state word, white on the state colour. It takes the twins as an input and is `OnPush`. A machine without a twin is drawn as an outline without a state, so nothing is claimed before data arrives; the schematic as a whole appears once twins exist, like the cards. The SVG is a group whose accessible name (`aria-label`) says that it shows the line along the package path; it is not an image, so screen readers still read the texts in it, and each edge has a title naming its source and target.
Alternative: HTML boxes with CSS connectors — rejected by the Decision.

### State colours in one place
The three colours become CSS custom properties in `styles.css`, used by the card badge, the schematic and the details, so they cannot drift apart.

### Details
- `machine-attributes.ts` holds, per machine type, the attributes of Table 3.1 in table order with their unit, and a pure function that formats a twin into `{name, value}` rows: booleans as `true`/`false`, unset options as `none`, `mm` for gripper height and forward, rotation with one decimal and `°`, `counts` for the high bay. The list comes from this table and not from the received data, so a missing value shows as `–` instead of vanishing. The exact attribute names are shown. A browser test compares the dialog's names with those of `GET /api/twins` for all six machines, so the list cannot drift from the backend.
- `MachineDetailsComponent` is an Angular Material dialog that gets only the machine name and reads the twin and the connection status from `LiveConnection`, so it updates while open.
- `MachineCardComponent` stays presentational: it emits `details` when the card is clicked or its "Details" button is used. The button is the keyboard and screen-reader way in; a click on it reaches the card once. `MonitoringComponent` opens the dialog. Material's dialog handles focus, Escape and returning focus.
Alternative: making the whole card `role="button"` — rejected: it would nest the chart and text inside a button.

### Tests
Karma: the schematic (nodes, edges and their end points, colours as computed by the browser, text, no state without a twin), the attribute table for all five types, the dialog for all five types and its updates, and opening from the card. The step 06 test that asserted the view has no button now asserts there is no refresh button. Browser: a processed `isExecuting` turns the schematic node green and updates an open dialog; keyboard open and close; the attribute names equal the API's.

## Risks / Trade-offs

- [The attribute list repeats the backend's model] → the browser test fails if they differ.
- [A dimmed page behind the dialog hides the connection notice] → the dialog has its own.
