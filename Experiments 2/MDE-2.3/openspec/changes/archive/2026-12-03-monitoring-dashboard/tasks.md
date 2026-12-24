# Tasks

## 1. Logic

- [x] 1.1 Add `DtpsUiConstants` and `DashboardFormat` and move the selection helper into `MachineFormat`; verify `DtpsMockTestSetup` tests for health text and bands, totals and preview order, and that the overview tests still pass

## 2. View

- [x] 2.1 Build `MetricsPanel` and the dashboard with strip, preview, link and details dialog; verify the GUI sync succeeds with unchanged routes and SimulatedGUI tests for N/A, the three bands, two-decimal totals, preview order, active marking and selection
- [x] 2.2 Document the dashboard in `README.md`; verify the text matches the running UI

## 3. Integration checks

- [x] 3.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 3.2 After a fresh start, verify the preview lists ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, every machine's details show temperature 43.00-65.00 °C and RPM 100-140, and the link opens the monitoring overview
- [x] 3.3 Replay one pass from a clean broker with the dashboard open; verify values change without reload and end at 41000.00 g, 109.21 kWh and N/A
- [x] 3.4 Verify all seven views remain reachable and the hand-written sources are complete

## 4. Fix: frontend setup deletes hand-written sources

- [x] 4.1 Remove the `build/app/hwc` link before `setupFrontend` and restore it afterwards in `frontend/build.gradle`; verify in a copy of the project that full reruns of the task, which deleted sources before, keep all files

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
