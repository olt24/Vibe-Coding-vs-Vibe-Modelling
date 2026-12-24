# Tasks

## 1. Component

- [x] 1.1 Create `LineSchematic.java` (HWC, `@Component()`, extends `LineSchematicTOP`) with `getMachineNames`, `isRunning`, `isOverheated`, `showArrow`, `getLinkText`; instance methods only, `==` for enums, JSweet-safe. Verify: the helper tests in 1.4 pass.
- [x] 1.2 Create `LineSchematic.gui` (six `MachineState` parameters, one `@iterate` in its own `GemRow`, three `@guard` variants per box with instances `boxIdle`/`boxRunning`/`boxOverheated`, arrows, second link line) and `LineSchematic.scss` (theme custom properties only, explicit widths, `fit-content` heights). Run `gradle :frontend:sync_gui2java2ts`. Verify: the sync and `gradle build -x testApp` pass without transpiler errors.
- [x] 1.3 Add `getMachineState` (and one helper per machine, because the .gui cannot call one helper six times with literals) to `Monitoring.java` and place `@LineSchematic(...)` above the cards in `Monitoring.gui`. Run the sync. Verify: build passes and `MonitoringTest` additions pass (state per machine, `null` when the twin is missing).
- [x] 1.4 Write `LineSchematicTest`: box variant per state including null, process order, five arrows and none after the last box, link text, and a SimulatedGUI test (no `_init()` call) where the backend sets `HighBay01` to RUNNING and the client page's `getMachineState` and the schematic variant of `HighBay01` follow. Verify: `gradle :frontend:test` passes and a deliberately broken helper makes it fail.

## 2. Browser verification

- [x] 2.1 Start Mosquitto (`docker start ftdt-mosquitto`), `gradle :backend:bootRun`, `gradle :frontend:runApp` and the replay (one pass); with a puppeteer script kept in the scratchpad open the monitoring page and check six boxes in order, the link line, that the class `boxRunning` appears and changes while the replay runs, that the computed background colours differ per state, and save a screenshot. Verify: script output and screenshot; any defect is fixed and the tests extended.
- [x] 2.2 Measure the page with the replay running (`page.metrics()`: layouts and script time stay low, as in step 07). Verify: no growing layout count; findings written to the verify notes.
- [x] 2.3 Stop the processes started for the check. Verify: ports 1883, 4200, 8081 free (the Mosquitto container is stopped and kept).

## 3. Reviews and wrap-up

- [x] 3.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 3.2 Run `gradle build -x testApp` and the 63-byte schema check (no model change; it must print nothing). Verify: build green, check prints nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta spec.
