# Tasks

## 1. Model and backend

- [x] 1.1 Add `SimulatedTwin` and `SimulatedActivitySample` to `models/Ftdt.umlp`; run `gradle :backend:build -x test` and the 63-byte schema check. Verify: the build passes and the check prints nothing.
- [x] 1.2 Create `TwinSnapshot`, `RunSession.twinSnapshots()`, the sink methods and mirror, the controller calls and the start-up initialisation. Verify: `gradle :backend:compileJava` passes.
- [x] 1.3 Write `TwinSnapshotTest` and `TwinMirrorTest` (D7). Verify: they pass, including overload 105 % for heat level 21 with one event (D4).

## 2. Frontend

- [x] 2.1 Create the plain helper class `SimulatedTwinLogic` and extend `Monitoring` (`.gui`, `.java`): parameters for the simulated twins and samples, the new helpers of D5, the label, the notification overrides of D6; sync. Verify: the sync passes.
- [x] 2.2 Write the frontend tests (D7): helper tests and SimulatedGUI tests (label switch, card state follows the simulated twin, schematic state, details rows, chart). Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.
- [x] 2.3 Run `gradle build -x testApp` (back up the `.gui` files outside the tree first). Verify: the build passes without transpiler errors.

## 3. Browser check

- [x] 3.1 Delete the development database, start the backend, then the frontend alone, and with puppeteer start a long run: the label says "Simulation — run <ID>", the schematic colours differ from the live ones (grey/green/red), the cards show the simulated state and chart, the details show the "live" and "simulation" rows, and after the run the page shows "Live" again; the backend log has no errors. Verify: script output and screenshots; defects fixed and tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp` and the schema check again. Verify: the build passes and the check prints nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
