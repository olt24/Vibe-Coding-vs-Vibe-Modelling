# Tasks

## 1. Spike: client propagation

- [x] 1.1 Write a throw-away SimulatedGUI test that builds a twin in the backend context and, in the client context, calls `HighBayTwin_get_filtered` inside try/catch; print result class, `LoadingState`, ids, exceptions, and whether the client participant is registered in the `CommandManager` the server context uses. Verify: the output names the cause (or shows that propagation works).
- [x] 1.2 If the cause is the setup order, fix it in a reusable test base class (e.g. backend manager set up before the clients) and verify the client `FtdtManager.getHighBayTwinList()` now returns the backend object. Result: no fix of the generated setup needed; the cause was a second `_init()` call in our own test (see design D1).
- [x] 1.3 Remove the throw-away code; keep only the base class (if any). Verify: `gradle :frontend:test` still passes.

## 2. Monitoring page

- [x] 2.1 Create `Monitoring.java` (HWC, `@Component()`, extends `MonitoringTOP`) with the process-order name list and helpers `stateOf`, `summaryOf`, `chartOf`, `detailRows`, `openDetails`, `closeDetails`; JSweet-safe, null-guarded, fresh lists only. Verify: unit tests in 2.4 pass.
- [x] 2.2 Create `Monitoring.gui` (page with the five twin lists, `List<ActivitySample>`, `?boolean dialogOpen`, `String selectedMachine`; `@NavContainer` content with the "Live" label, six cards via `@iterate` in their own `GemRow`/`GemColumn`, chart per card, `GemDialog`) with instance names and only simple expressions; add co-located `Monitoring.scss`. Run `gradle :frontend:sync_gui2java2ts`. Verify: the sync and `gradle :frontend:build -x testApp` pass without transpiler errors.
- [x] 2.3 Remove `Start.gui`, `Start.java`, `StartTest.java`; set the `""` redirect in `AppGemRouting.ts` to `gui/Monitoring`; replace the "Home" entry in `NavContainer.gui` with "Monitoring". Verify: `grep -r "gui/Start\|StartTOP" frontend/src frontend/config` prints nothing and the build passes.
- [x] 2.4 Write `MonitoringTest` (helper unit tests with directly set lists): process order, state and summary per machine type, detail rows per type incl. HighBay and gripper, chart (max 60, newest kept, 0/1, time order, other machines excluded, empty), missing twin shown as unknown, helpers do not change their inputs. Verify: `gradle :frontend:test` passes.
- [x] 2.5 Write the SimulatedGUI test (`page.init()` called): six cards in process order and a backend twin change changing the card text in the client context . Verify: the test passes and fails when the helper binding is broken on purpose.

## 3. Browser verification

- [x] 3.1 Start Mosquitto, `gradle :backend:bootRun`, `gradle :frontend:runApp`, and the replay; with a puppeteer script kept outside the project open five pages on `http://localhost:4200/gui/Monitoring`, and check six cards in order, the "Live" label, and that a twin change shows in every page within 1 s. Verify: script output and screenshots saved under the scratchpad; findings written to the verify notes.
- [x] 3.2 Click a card of each machine type and compare the listed attributes with Table 3.1 for that type; check that the chart moves and the page does not churn. Verify: attribute lists match; any defect is fixed and 2.4/2.5 extended.
- [x] 3.3 Stop all processes started for the check. Verify: ports 1883, 4200, 8081 free again (the Mosquitto container is stopped and kept for reuse).

## 4. Reviews and wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp` and the 63-byte schema check (no model change expected; it must still print nothing). Verify: build green, check prints nothing.
- [x] 4.3 Update the `live-twins` main spec purpose line (no start page any more) when syncing. Verify: `openspec validate --specs` passes.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
