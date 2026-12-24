# Design

## Context

See proposal.md for motivation. The "Machine flow drawing", "Machine details view" and "Colours" decisions of `PLAN.md` apply and are not repeated.

Observed:

- `gui.common.MachineDetails` and `StateBadge` exist; the overview and the dashboard open the details in a dialog with the page parameters `selectedTopic` and `detailsOpen`. The panel style and the state colours (`--state-*-bg`, `--state-*-text`, as `light-dark()` pairs) are in `styles.scss`.
- `StateBadge` draws one element per state, each with its own class.
- A machine ID is the last segment of the machine's topic. `MachineOrder` knows the six IDs of Table 1.2.
- `GemGrid` takes `x` and `y` (column and row sizes) and `cells`; `GemGridCell(a = [column, row], content)` counts from 1, column first.
- From the project notes in `AGENTS.md`: a helper may be used once per `.gui`; a loop cannot stand beside other items in a `components` array; only parameters and domain objects read through them are observed.

## Goals / Non-Goals

**Goals:**

- A drawing whose nodes and connectors can be read off the `.gui` file.
- Colours that cannot drift from those of the other views.

**Non-Goals:**

- Drawing further machines or other paths; animating workpieces; connector lines with free routing; any change to model or backend.

## Decisions

**Grid.** Nine columns (five node columns with a connector column between each pair) and three rows. Row 1: SortingLine, gripper 1, belt, gripper 2, high bay, with right arrows between them. Row 2, under gripper 2: a down arrow and an up arrow side by side. Row 3, under gripper 2: the multi-processing station. Every cell is written out in the `.gui`, each connector with an instance name that names its ends. Alternative: a loop over a list of nodes with computed positions; rejected, as the arrows would need a second loop in the same array, which does not parse, and the drawing would no longer be readable from the file.

**Finding the machine of a node.** `MachineOrder.withMachineId(machines, id)` returns none or one. Each node loops over that list, so a missing or not yet loaded machine leaves the cell empty. The generator allows one call site per helper, so each node has its own list method and click method; both are one line. The six IDs stay in `MachineOrder`, which gives them by position.

**Arrows without the icon font (revised in the browser check).** The connectors are `GemIcon`s, as the "Machine flow drawing" decision says, but the application shell loads their font from Google Fonts. With that blocked, each connector showed the cut-off start of the icon's name, so no direction; the first assumption, that the name would still be readable, was wrong. DTPS runs in a local network that need not reach the internet (SRS 2.1). Material draws the glyph from the element's `fonticon` attribute, so the view's style sheet replaces it with the shape of Material's own arrow, an inline SVG mask filled with the text colour, turned according to the icon name. (Unicode arrows of a system font were tried first: the down arrow was barely visible, and the look would depend on each computer's fonts.) The icon name in the `.gui` stays the only place that says which way a connector points. Alternatives: text arrows instead of `GemIcon`, against the decision; a local copy of the icon font, a new dependency for six arrows.

**A node.** A `GemButton` whose content is the display name and the `StateBadge`, so the whole node opens the details and is reachable with the keyboard.

**Colour.** The style sheet of the view colours a node from the badge class it contains (`:has(.badgeRunning)` and so on), using the state's variables from `styles.scss`, and sets `color-scheme: light dark` on the node, which brings its own background and text. Inside a node the badge itself is transparent, so only the state's name remains on the node's colour. Alternative: seven guarded buttons per node, as the badge does; rejected as 42 buttons. The "Colours" decision is still met: the colour is selected by the `@guard` branches of `StateBadge`.

**Dialog.** As on the overview and the dashboard.

**Narrow windows.** The grid scrolls sideways inside its own area.

**Tests.** JUnit for the lookup by machine ID, including other configurations. `SimulatedGUI` tests with `DtpsMockTestSetup`: each of the six node lists holds its machine, gripper 2 appears in one only, the six connectors carry their arrow, each node's click opens its machine, node state follows the backend. A browser check measures that each arrow lies between its two nodes and points to the target, the colours of all seven states in both modes, and live behaviour.

## Risks / Trade-offs

- [`SimulatedGUI` tests cannot see positions or colours] → Both are measured in the browser.
- [`:has()` needs a current browser] → The state's name is on the node without it.
