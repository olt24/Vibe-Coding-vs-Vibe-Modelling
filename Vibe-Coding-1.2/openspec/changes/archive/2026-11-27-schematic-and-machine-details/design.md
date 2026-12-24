# Design

## Context

`MonitoringComponent` renders one `MachineCardComponent` per twin from `LiveConnectionService`, which keeps the latest twins, keeps unchanged twin objects across messages and reports the connection state. The backend already sends every attribute of Table 3.1, so this change needs nothing from it. PLAN.md fixes the schematic (decision "Schematic"): hand-written inline SVG. All components are standalone and use OnPush.

## Goals / Non-Goals

**Goals:**
- One source of truth for state colours, so schematic and cards cannot disagree.
- A details list that cannot silently miss an attribute.

**Non-Goals:**
- Packages, legend, overload, overheating counter and simulated values (they need a run, later steps).
- Opening details from the schematic. MON-3 names the card.
- Deep links or routes for a machine.

## Decisions

### Layout of the schematic
Figure 2's connections, laid out sideways: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01 and HighBay01 in one row, MultiProcessing01 below VacuumGripper01 with E4 going down and E5 coming up. The edges carry the labels E1 to E6, which is how the order along the path, and the second visit to VacuumGripper01, can be read. The figure's own two-column layout is about as tall as wide and would push the cards off the screen.

Nodes and edges are constant data in the component; the template loops over them. The SVG scales with its container down to a minimum width and then scrolls inside it, so the page never scrolls sideways. It sits above the cards, inside the same container that is dimmed while the connection is lost.

The SVG is not given `role="img"`, which would hide its texts from screen readers. It is a labelled group, and each node's texts stay readable.

### State colours
The three background and text colour pairs become CSS custom properties in `styles.css`. The card badge and the schematic node both use them, keyed by a `data-state` attribute.

### The list of attributes
`machine-attributes.ts` lists, per machine, the attribute names of Table 3.1 in the table's order, with a unit where the table gives one (degrees, mm, counts). The dialog renders that list and looks each value up in the twin.

Alternative: render whatever keys the twin has. Rejected because the order would depend on how the backend builds its maps, there would be no units, and a missing attribute would simply not appear, with nothing to test against.

Two checks keep the list honest: Karma compares the dialog with a second copy of Table 3.1 typed into the spec file, and the browser test compares the dialog's names with the attribute names the real backend returns from `/api/twins`. A listed attribute without a value in the twin shows "unknown", never "none" or a made-up value.

### Formatting values
Booleans as `true` and `false`, null as `none`, numbers with their unit, rotation with one decimal as on the card (360.0 shown as 0.0). The rotation formatting is moved so that card and dialog share it.

### Dialog and live updates
The dialog receives only the machine name and derives its twin from `LiveConnectionService.twins$`, so it follows changes by the same path as the cards. Passing the twin object would freeze it. It also reads `connection$` and shows its own outdated notice, because its backdrop covers the view's banner.

The monitoring component opens the dialog; the card only emits a request. MatDialog handles Escape, the backdrop, focus trapping, focus return and closing on browser back. Its default height limit for the content ignores the title and the buttons, which pushed them off short windows (found in verification), so the content is also limited to the window height less theirs.

### Making the card clickable
The card handles clicks anywhere on it. The machine name in its title is a real `<button>`, so keyboard users get Tab, Enter and Space natively, and its click reaches the card's single handler.

Alternative: `role="button"` on the whole card. Rejected: it makes the card's content presentational, hiding the summary and chart text from screen readers.

The existing Karma test that forbids any `button` or `input` was meant to rule out refresh and polling controls (MON-4). It becomes: no inputs, and the only buttons are the ones that open details, checked with the cards present.

## Risks / Trade-offs

- [The frontend list and `MachineType` can drift apart] → the browser test compares them against the running backend.
- [SVG elements created inside Angular control flow could end up outside the SVG namespace and stay invisible] → the browser test reads the computed fill of a node and checks that it is drawn with a size.
- [The dialog module grows the first download] → check the production build against the 1 MB budget warning.
- [OVERHEATED never occurs in live data] → covered by a Karma test with a fake twin only.
