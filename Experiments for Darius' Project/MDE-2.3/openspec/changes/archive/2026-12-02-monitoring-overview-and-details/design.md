# Design

## Context

Seven heading-only pages share `gui.common.NavContainer`. The monitored machines are domain objects synchronised by MontiGem; the backend writes state changes at once and other changes every 200 ms. The decisions "Machine details view", "Machine pictures", "Colours" and "UI-only computations" of `PLAN.md` and interpretation I-15 apply. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- Formatting and ordering testable on the JVM.
- Details and state badge reusable by dashboard and flow.

**Non-Goals:**

- No pictures, no dashboard (step 07), no flow drawing (step 08).

## Decisions

### Loading
The overview page takes `List<MonitoringMachine> machines`; MontiGem loads and subscribes it. The view switch, the dialog flag and the selected machine's identifier are further page parameters with defaults. If the generator turns such parameters into route segments, they have to move into a component below the page; this is checked right after the first sync.

### Pure helpers
`gui.logic.MachineFormat` (plain JSweet-safe Java): line order by `lineIndex`, the row labels of a machine and the value of each, including all readable forms. No streams, no `String.format`; two-decimal numbers are built from whole hundredths.

### Components
- `gui.common.StateBadge(String state)`: seven `@guard` branches with distinct instance names, coloured through `--dtps-state-*` variables in the global stylesheet.
- `gui.common.MachineDetails(MonitoringMachine machine)`: a card titled with the display name and one row per value; used inside a `GemDialog` by pages.
- Entries of the overview are buttons, so that a whole card or row is clickable.

### Updates
No polling and no observer code: values are bound through helper calls that receive the machine, so the generated change detection watches that object. Whether this also covers attributes of the subclasses is verified live.

### Tests
`DtpsMockTestSetup` tests in `frontend/src/test` instantiate the page and the helpers on synchronised objects: line order, switching, selection, every readable-form rule and a change arriving at an initialised page. Live checks use headless Chrome over the DevTools protocol with the broker.

## Risks / Trade-offs

- [Generated change detection might not notice attribute changes through a superclass binding] -> verified live with the replay; if it fails, the binding is changed before the step is complete.
- [Dialog content is rendered outside the page's host element] -> its styles live with the component that renders it.
- [The installed theme has no dark mode] -> state colours are declared with `light-dark()` and resolve to the light value until a step sets `color-scheme`.
