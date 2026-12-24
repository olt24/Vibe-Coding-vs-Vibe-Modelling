# Tasks

## 1. Rules

- [x] 1.1 Add `UiConstants`, `MachineOrder` (used by the overview too) and the total, percentage and band functions with tests, including large totals; verify the tests and the existing overview tests pass

## 2. Dashboard

- [x] 2.1 Add `StatisticsPanel` with its band styles; verify `DtpsMockTestSetup` tests for N/A, the three bands and two-decimal totals on a client
- [x] 2.2 Add the machine strip with active mark and details dialog; verify tests for line order and the mark
- [x] 2.3 Add the preview with its link and assemble the page; verify tests for the preview order and the link target

- [x] 2.4 Restore the two missing step 06 stylesheets and add a test that fails if a required stylesheet or colour rule is missing; verify state colours and entry styles on dashboard and overview in a browser

## 3. Documentation and integration

- [x] 3.1 Describe the dashboard in `README.md`; verify the description matches the running UI
- [x] 3.2 Verify `gradle build -x testApp` passes without transpiler warnings from hand-written code
- [x] 3.3 Verify on a freshly started backend that the preview lists ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1, every machine's details show a temperature in 43.00–65.00 °C and an RPM in 100–140, and the link opens the overview
- [x] 3.4 Verify with a clean broker and one replay pass that the open dashboard updates live and ends at 41000.00 g, 109.21 kWh and N/A, and that an open dialog stays open while states change
- [x] 3.5 Verify band switching in a browser with temporarily seeded maintenance dates, then remove the seeding; verify screenshots in light and dark mode are readable
- [x] 3.6 Verify all seven views are still reachable from every view

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
