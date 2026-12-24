# Tasks

## 1. Machine box

- [x] 1.1 Add the `MachineBox` component (name and state parameters, three guarded variants `idleBox`, `runningBox`, `overheatedBox`, state text) with `MachineBox.java` (`isIdle`, `isRunning`, `isOverheated`, `getStateText`) and `MachineBox.scss` (three `light-dark()` colour variables); verify `gradle :frontend:sync_gui2java2ts` passes and tests show that for IDLE, RUNNING, OVERHEATED and null exactly one predicate is true and the text is right

## 2. Schematic

- [x] 2.1 Add the `LineSchematic` component (six state parameters, `GemGrid` along Figure 2 with the six `MachineBox` instances and the arrows E1 to E6) and `LineSchematic.scss`; verify `gradle :frontend:sync_gui2java2ts` passes and the generated component lists both style sheets (`styleUrls`)

## 3. Monitoring integration

- [x] 3.1 Add `getMachineState(String)` to `Monitoring.java`, embed `@LineSchematic(...)` in `Monitoring.gui` with the six live states; verify `gradle :frontend:test` passes with tests: the state of each machine follows the live twin (IDLE by default, RUNNING and OVERHEATED after a backend change seen from the client context) and an unknown machine gives IDLE

## 4. Browser check

- [x] 4.1 With backend, Mosquitto and frontend running (Puppeteer): verify six boxes with the six names, one variant per box, distinct computed background colours for the grey, green and red variants, the arrows E1 to E6 present, the box positions following Figure 2 (left column top to bottom, right column with `HighBay01` above `VacuumGripper01` above `MultiProcessing01`), and take a screenshot
- [x] 4.2 Publish `isExecuting` true and then false for one machine and measure the time until its box changes variant; verify the change shows within 1 second in at least 95 percent of 20 trials and record the numbers

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`) and the schema check; verify the build passes and the greps print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
