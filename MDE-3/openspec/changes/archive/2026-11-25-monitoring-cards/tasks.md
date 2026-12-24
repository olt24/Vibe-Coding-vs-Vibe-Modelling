# Tasks

## 1. Page skeleton and routing

- [x] 1.1 Add `Monitoring.gui` (parameters, header with the source label, card row, details dialog) with a first `Monitoring.java` carrying the helper signatures, update `NavContainer.gui` and `AppGemRouting.ts`, and delete `Start.gui`, `Start.java` and `StartTest`; verify `gradle :frontend:sync_gui2java2ts` and `gradle build -x testApp` pass

## 2. Card content

- [x] 2.1 Implement `getMachineNames`, `getStateText` and `getSummaryText` (all five types, hand-formatted numbers); verify SimulatedGUI tests (`page.init()`): six names in process order, state text for IDLE and RUNNING, summary of a vacuum gripper with rotation 124.7, height 54, forward 124, and a summary for each other type
- [x] 2.2 Implement `getChartData` (own machine only, newest 60 by `gemId`, 1.0 for running and 0.0 otherwise, fresh series per call); verify tests: values 1, 1, 0 in time order, at most 60 points with the newest kept, samples of other machines ignored, no samples gives an empty series

## 3. Details

- [x] 3.1 Implement `openDetails` and `getDetailLines` for every type (name, state, all Table 3.1 attributes); verify tests: each type lists exactly its attributes (including all eight of the high bay and all seven of multi-processing), `openDetails` sets the selected machine and opens the dialog, and a backend change shows in the lines after synchronisation

## 4. Layout and live behaviour

- [x] 4.1 Add `Monitoring.scss` with instance-name styles for the card row and cards, then run `gradle :frontend:sync_gui2java2ts`; verify `gradle build -x testApp` passes
- [x] 4.2 Add a SimulatedGUI test that changes a twin in the backend context and finds the new state text and summary in the client context; verify `gradle :frontend:test` passes
- [x] 4.3 Browser check with backend, Mosquitto and the replay (Puppeteer): six cards in process order with state, summary and chart, the "Live" label, a click opening the details with all attributes, and cards and dialog updating while the replay runs; verify and record the observed texts and a screenshot
- [x] 4.3a Measure the idle browser load of the page (script time and layouts per 10 s with the replay and backend running); verify it stays below 25 percent of one core
- [x] 4.4 Five-tab latency: with five pages open, publish alternating `isExecuting` values for one machine through a persistent publisher and measure the time until each page shows the change; verify at least 95 percent of 5-page samples are within 1 second and record the numbers

## 5. Integration checks

- [x] 5.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc, no `publish(` under `ftdt/service` and `ftdt/ingest`) and the schema check; verify the build passes and the greps print nothing; verify that no `Start` file remains

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
