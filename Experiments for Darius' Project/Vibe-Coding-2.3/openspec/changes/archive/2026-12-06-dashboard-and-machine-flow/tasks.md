# Tasks

## 1. Shared helpers

- [x] 1.1 Add `dashboard/dashboard-format.ts` (`healthBand`, `formatHealth`, `formatTotal`, `PREVIEW_COUNT`, `previewMachines`) and `shared/state-colors.ts` (seven colours, `stateColor`, `ALL_STATES`); verify Karma tests: bands including N/A and the boundaries 80, 79, 50, 49, "N/A" and "63 %", two-decimal totals, preview in registration order and limited to 3, seven pairwise distinct state colours, fallback colour

## 2. Views

- [x] 2.1 Implement `DashboardComponent` (health with band, totals, strip with active marking, preview with link, opens details); verify Karma tests with a fake `LiveDataService`: band and text per score, totals text, six strip entries in line order, active marker only for RUNNING, preview names in registration order, link target, strip click opens the dialog, live update on a new stats value
- [x] 2.2 Implement `MachineFlowComponent` (SVG nodes, six edges, arrowhead marker, state colours, legend, opens details); verify Karma tests: six nodes, six edges, two incoming and two outgoing edges at VacuumGripper #2, node fill follows the state and changes live, legend has seven entries, node click opens the dialog

## 3. Browser tests and integration

- [x] 3.1 Add Playwright tests for `/dashboard` (six strip entries in line order, three preview entries in registration order, health N/A, totals 0.00 g and 0.00 kWh, strip entry opens details) and `/monitoring/flow` (six nodes, six edges, node opens details); verify `gradle :frontend:testApp` passes
- [x] 3.2 Live check: after one replay pass the dashboard shows 41000.00 g, 109.21 kWh and N/A (AC-2); AC-4 by hand (preview lists ConveyorBelt #1, HighBay #1, MultiProcessingwithOven #1; temperatures 43.00 to 65.00 and RPM 100 to 140 in the details); update `README.md`; run `gradle build`

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
