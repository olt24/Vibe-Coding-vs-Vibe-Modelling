# Tasks

## 1. Texts, numbers and order (plain Java)

- [x] 1.1 Make `MachineText.twoDecimals` hold large numbers and add tests with large totals; verify they fail before the fix and pass after it, and check the transpiled code keeps whole numbers
- [x] 1.2 Add `gui.logic.DashboardText` and `UiConstants`, and in `MachineOrder` the first N in registration order and the machine of a topic, with JUnit tests for N/A, every band limit, both totals and the preview order; verify `gradle :frontend:test` passes

- [x] 1.3 Guard the GUI sources against builds that delete them (added while applying); verify the restore step brings back a deleted throwaway file with a warning, that a forced rerun of `setupFrontend`, a sync and a UI start leave every GUI source unchanged, and that the dev server still rebuilds after a sync

## 2. Dashboard

- [x] 2.1 Build the dashboard page with health score, totals, strip, details dialog, preview and link, with its HWC, and let the overview use the shared topic lookup; verify the GUI sync and the build succeed, the route stays `dashboard/Dashboard` and the existing tests pass
- [x] 2.2 Add `SimulatedGUI` tests for N/A, the three bands, two-decimal totals, strip order, active mark, selection and dialog state, and preview order, each following backend changes; verify they pass
- [x] 2.3 Add the band colours to `styles.scss` and the co-located layout styles; verify in a browser, in light and dark mode, that the bands differ and are readable, that a running entry stands out, and that the layout fits a narrow window
- [x] 2.4 Check in the running application that the dialog opens and closes, the link opens the overview without a page load, and the browser console stays free of errors

## 3. Documentation

- [x] 3.1 Describe the dashboard in `README.md` and record new layout and observed traps in the project notes of `AGENTS.md`; verify only the editable section of `AGENTS.md` changes

## 4. Integration checks

- [x] 4.1 Verify a clean `gradle build -x testApp` passes
- [x] 4.2 After a fresh start, verify in a browser that the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1 and that the details of every machine show a temperature of 43.00 to 65.00 °C and an RPM of 100 to 140
- [x] 4.3 With a restarted broker, run one replay pass with the dashboard open; verify that totals, states and active marks change without reload, that it ends with `41000.00 g`, `109.21 kWh` and `N/A`, and that the status lines show no delay of 1 s or more
- [x] 4.4 Verify the seven views are still reachable without browser errors and the backend log shows no new errors

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
