# Design

## Context

See proposal.md for motivation. The "Machine details view", "Machine pictures", "Colours" and "UI-only computations" decisions of `PLAN.md` and Interpretations I-14 and I-15 apply and are not repeated.

Observed:

- A page loads and subscribes to a `List` parameter of a domain type; a parameter of a single domain type can become part of the page's route.
- `GemDialog` attaches its content as a portal to the CDK overlay on `body`, outside the page's element: component styles scoped with `:host` do not reach it. `isOpen` is two-way bound. Whether the content of an open dialog updates with synchronised changes has not been observed.
- In the browser a domain enum joined onto a string gives its number. Lists bound through `MonitoringMachine` arrive grouped by subtype. `instanceof` on the subtypes works there.
- The installed theme (7.9.0) has no dark mode and no colour properties. `frontend/config/src/styles.scss` is the project's global stylesheet.
- Backend changes made outside a request reach an open page; state changes are written at once and other values every 200 ms.

## Goals / Non-Goals

**Goals:**

- Every readable form decided in plain Java that is tested on the JVM; the `.gui` models only lay out.
- A details component that the dashboard and the flow view can use unchanged.

**Non-Goals:**

- Dashboard and machine flow (steps 07, 08); machine pictures; any change to model or backend.

## Decisions

**Plain logic in `frontend/src/main/java/gui/logic`.** `MachineText`: state name, yes or no, belt direction, gripper axes, temperature, degrees and millimetres, and for each type the ordered labels of the details and the value of a label. `MachineOrder`: line order by machine ID (the last topic segment), the six of Table 1.2 first, others by `registrationOrder`. The line order is defined once more here because backend code cannot be used in the browser; a test compares it with the backend's. Two-decimal numbers are formatted with integer arithmetic, not `String.format`, so that Java and the browser agree.

**Components.**
- `gui.common.StateBadge(machine)`: the state's name on its colour. Seven `@guard` branches with seven distinct instance names, as the "Colours" decision requires.
- `gui.common.MachineDetails(machine)`: display name, badge, then a two-column list of labels and values taken from `MachineText`. It takes the domain object, so it updates with it. No dialog inside, so the caller chooses how to show it.
- `gui.monitoring.MonitoringOverview(machines, …)`: two buttons to switch the layout, the entries, and the dialog.

**A whole entry is one button.** Card and row are each a `GemButton` whose content is the name and the badge, so the entry as a whole opens the details and is reachable with the keyboard. Alternative: a card with a separate "Details" button; rejected as more to click and to repeat.

**The selection is an observed page parameter that is not part of the route.** Found while generating: a template value is cached and recomputed only when a page or component parameter, or a domain object read through one, notifies; a plain Java field is not observed, so a selection kept in a field would never reach the dialog. The page therefore has the parameter `selectedTopic` (a `String`; primitive and text parameters do not enter the route, checked in the generated routing) and derives from it the machine, none or one, that `MachineDetails` is built for. The flags `listView` and `detailsOpen` are parameters for the same reason; the generated page leaves them `null`, so `init` sets their values.

**One call site per helper.** The GUI generator rejects a helper method that is used twice in one `.gui`, even with the same arguments. Each layout therefore has its own list and click method, and `StateBadge` has one condition method per state. Two `@guard` blocks, or an `@iterate` followed by a component, cannot stand directly in a `components` array; the layouts use `@guard … else`, and the loop of the dialog has a column of its own.

**A nested component starts without its machine.** Found in the browser: inputs of a nested component arrive asynchronously, so `StateBadge` inside `MachineDetails` is drawn once before it has a machine. Its helpers and those of `MachineDetails` answer for no machine (no badge, no rows, empty text) instead of failing.

**No new lists on every redraw.** The sorted list that the `.gui` iterates over is cached and replaced only when the set or order of machines changes. Angular asks for it on every change detection; a new list each time could rebuild all entries, losing focus and clicks.

**Colours** are seven custom properties pairs (background and text) in `styles.scss`, each with `light-dark()`. `color-scheme: light dark` is set on the badges only, not on `:root`: the theme has no dark mode, so switching the whole page would darken the canvas under the theme's dark text. Each badge carries its own text and background, so it is readable on either. The badge rules are global, because the dialog content lies outside the component's element; for the same reason dialog styling is scoped through the overlay container.

**Layout styles** are co-located `.scss` files that target instance names; the theme's button styles (minimum width, margin, row layout) are reset on the entry buttons.

**Tests.** JUnit tests of `MachineText` and `MachineOrder` in `frontend/src/test/java` for every readable-form rule and the line order. SimulatedGUI tests with `DtpsMockTestSetup`: the overview created and initialised like a page, asserting the order and the rendered names and states, selection and both layouts; the details component for every type, asserting rendered labels and values and that they follow a change of the machine. The live behaviour is checked in real browsers.

## Risks / Trade-offs

- [The open dialog may not update, or computed lists may be rebuilt on each change detection] → Checked first in the running application; both decide the page structure.
- [`SimulatedGUI` tests do not render Angular templates, so layout, dialog, colours and live updates are not covered by them] → A browser check covers them.
- [With open pages every changed value is sent to each of them, which may slow the writer] → The status line's delay is measured with two pages open during a replay.
