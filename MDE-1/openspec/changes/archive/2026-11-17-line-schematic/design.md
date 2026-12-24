# Design

## Context

Step 07 added the `Monitoring` page with six cards, bound to the five twin lists; its HWC already holds the process-order name list and a twin lookup (`findTwin`). See proposal.md for the motivation. Findings from step 07 that constrain this change: helper methods called from `.gui` must be instance methods (static ones break the Angular build), enum values are numbers in the browser unless `name()` is called, tests must not call `_init()`, and the generated getters re-run a helper only when an observed object changes, so a helper result that is a new object each time can make a component redraw continuously. Theme tokens available: `--color-success`, `--color-error`, and neutral tokens (`--color-surface`, `--text-muted`, `--color-border`).

## Goals / Non-Goals

**Goals:**
- One reusable component with the six states as parameters, one `.gui`, one `.scss`.
- Colour by three `@guard` variants per box, from theme tokens only.
- The page feeds it from the live twins.

**Non-Goals:**
- Package drawing, legend, and any animation of packages (step 16).
- Simulated twins as a source (step 17); the component is only prepared for it.

## Decisions

**D1: Component `LineSchematic(MachineState sortingLine01, vacuumGripper02, conveyorBelt01, vacuumGripper01, multiProcessing01, highBay01)`.** Six parameters in process order, typed with the model enum. Alternative (one list of states) rejected: positions would be implicit and a missing entry would shift the boxes.

**D2: One `@iterate` over the fixed name list, three guards per box.** The `.gui` iterates over the six machine names in its own `GemRow`; inside, each box is a `GemColumn` in one of three variants chosen by `@guard(isRunning(name, ...six))` / `@guard(isOverheated(...))` / else idle, with instances `boxIdle`, `boxRunning`, `boxOverheated`. This keeps one `.gui` and one `.scss`. Alternative (six hand-written boxes with 18 usages, or a `MachineBox` sub-component with its own scss) rejected: more duplication or a second scss for no gain.

**D3: Colours from the theme, in the scss.** `.boxRunning` uses `--color-success`, `.boxOverheated` `--color-error`, `.boxIdle` neutral tokens; text colour from the matching on-colour token or `--text-on-primary`, checked in the browser for contrast in light mode. No literal colours.

**D4: Helpers.** Instance methods returning `Boolean`: `isRunning(name, s1..s6)`, `isOverheated(name, s1..s6)` (a null state is neither, so it shows idle); `getMachineNames()`; `showArrow(name)` (true for all but the last); `getLinkText()` for the second link. States are compared with `==`; the box label is the machine name only, so no enum text is printed.

**D5: Second link.** A line under the boxes, "VacuumGripper01 -> HighBay01 (package carried twice)", in a row aligned under those two boxes; a drawn curved connector is left for step 16.

**D6: Page integration.** `Monitoring` gets `getMachineState(name, five twin lists)` returning the machine's `MachineState` or `null`, reusing `findTwin`; `Monitoring.gui` places `@LineSchematic(...)` above the cards with six such calls. Because the generated getter observes the twins, a state change re-runs only the helpers of the boxes.

**D7: Tests.** Unit tests of the helpers with directly set values (variant per state including null, order, arrows, link text), tests of `getMachineState` in `MonitoringTest`, and a SimulatedGUI test: the backend sets `HighBay01` to RUNNING, the client page gives RUNNING and the schematic variant for `HighBay01` is the running one. Browser run with puppeteer: six boxes in order, class `boxRunning` appears and changes while the replay runs, computed colours differ per state, screenshot, and no churn (page metrics).

**D8: Findings from the browser run.**
- The generated components had no stylesheet at all (`styleUrls: []`), for `Monitoring.scss` of step 07 as well: the generator looks for co-located scss in `frontend/build/hwc`, which here was an empty plain folder instead of a junction to `frontend/src/main/gui` (the `app/hwc` link was fine). It was replaced by a junction (build folder, not generated code); after a clean build on this machine the same fix may be needed. Only then did the styles apply.
- The 7.9 runtime does not define the theme custom properties of the styling skill (`--color-success` and so on are empty), so `LineSchematic.scss` defines local tokens as `var(--color-success, light-dark(...))`: theme value when present, fallback for light and dark mode otherwise.
- `GemColumn` and `GemText` set an inline `width: 100%`; box and arrow widths are parameters in the `.gui`, because scss cannot override an inline style.
- Page load with the replay running is high (about 190 layouts and 0.64 s of script per second in headless Chrome), identical with and without the schematic. It follows the rate of live counter changes (rotation, encoder values); the idle page is calm. Not caused by this change; recorded as an open point for the monitoring page.
- The recording never overheats a machine, so the red variant is verified by unit tests and by forcing the class in the DOM (computed colour `rgb(198, 40, 40)`), not by live data.

## Risks / Trade-offs

- [Enum comparison in the transpiled code] -> compare with `==` in the HWC and confirm colours in the browser.
- [Overlapping `GemRow` layout, 100% heights, `wrap` stacking] -> set widths and `fit-content` heights in the scss and check the screenshot.
- [Contrast of text on the coloured boxes in dark mode] -> use theme tokens only and look at both modes if the theme switch is reachable; otherwise record as not checked.
- [Extra redraws from the schematic] -> measure page metrics with the replay running, as in step 07.
