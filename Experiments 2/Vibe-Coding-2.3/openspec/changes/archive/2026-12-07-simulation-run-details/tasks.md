# Tasks

## 1. Data and pure logic

- [x] 1.1 Add the detail, slot and log-message types and `runMessages$`, `logMessages$`, `getSimulation`, `stopSimulation`, `restartSimulation` to `LiveDataService`; verify with Karma tests in `live-data.service.spec.ts`
- [x] 1.2 Write `simulation/run-details.ts` (summary text, `mergeRun`, `applyLog`, progress of a slot); verify with `run-details.spec.ts` covering the four summaries, late snapshot, log never losing lines, skipped-line totals and an unstarted slot

## 2. Dialog

- [x] 2.1 Build `run-details-dialog.component.ts` with header, slots, collapsed logs, live updates, reconnect reload, Stop and Restart with error message; verify with a component spec
- [x] 2.2 Open the dialog from the run list; verify with a component spec in `simulation-overview.component.spec.ts`

## 3. End to end and docs

- [x] 3.1 Add `e2e/run-details.spec.ts`: stop a long run after 5 s and check AC-10, restart it, and open the fast verbose partial run (responsive, at most 400 lines, "lines skipped"); verify with `gradle :frontend:testApp`
- [x] 3.2 Update `README.md`; run `gradle build`
