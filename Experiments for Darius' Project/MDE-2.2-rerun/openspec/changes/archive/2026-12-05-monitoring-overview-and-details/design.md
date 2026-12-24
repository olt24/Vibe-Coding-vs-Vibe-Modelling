# Design

## Context

Pages are GUI-DSL models; a page parameter of a domain type is loaded and subscribed automatically, and generated code re-evaluates bindings through observers on the domain values that `.gui` expressions read. `@iterate` tracks entries by `gemId`. `GemDialog` renders its content in an overlay outside the page. The theme of `mc_version` 7.9.0 has no CSS variables and no dark mode. `PLAN.md` fixes the Decisions Machine details view, Machine pictures, Colours, UI-only computations and I-14, I-15.

## Goals / Non-Goals

**Goals:** overview and details that stay current without any update code of their own, with the readable forms testable on the JVM.

**Non-Goals:** the dashboard and machine flow (steps 07, 08), pictures, editing anything.

## Decisions

- **Formatting in `gui.logic.MachineFormat`**, JSweet-safe static Java: yes/no, direction, axis, two-decimal degrees, millimetres. Component classes delegate to it.
- **Domain values are read in `.gui`** and passed into the formatting methods, so that the generated observers see every value a text depends on. Alternative: methods that take the machine and read inside Java; rejected, the dependency would be hidden from the generator.
- **One details component per type.** `gui.common.MachineDetails(machine)` shows the common values and, through one `@guard` per type, a component typed with that subclass; its Java class tests and casts with `instanceof` (Decision "Domain model"). Layouts are fixed; nothing iterates over computed strings.
- **Entry component owns its dialog.** `gui.monitoring.MachineEntry` renders one machine as card or row as a button and holds the open flag of a `GemDialog` containing `MachineDetails`. No page-level "selected machine" is needed, which as a domain variable would become a route parameter.
- **Line order** by the stored `lineIndex` (I-14), sorted into a new list in the page's Java class.
- **`gui.common.StateBadge(state)`** shows the state name with one `@guard` branch and instance name per value; its styles use seven custom properties.
- **Colours.** The properties are declared in the global stylesheet with `light-dark()`, and `:root` declares `color-scheme: light dark`. Because the theme styles only the light case, the global stylesheet also sets page, card, button and navigation colours with `light-dark()`. Dialog styles are global, as the overlay lies outside any component.
- **Tests** use `DtpsMockTestSetup` with one client: page and component classes are instantiated and their generated value getters asserted. Visual behaviour, dialogs and timing are checked in a browser.

## Risks / Trade-offs

- [Whether bindings inside the overlay and inside the typed sub-components refresh cannot be told from the generator documentation] → verify early in a real browser; adjust the structure if a value stays stale.
- [Overriding theme colours for dark mode covers only what the views use now] → later views add their own colours in the same way.
- [Each machine entry carries its own dialog] → six closed dialogs cost nothing visible.
