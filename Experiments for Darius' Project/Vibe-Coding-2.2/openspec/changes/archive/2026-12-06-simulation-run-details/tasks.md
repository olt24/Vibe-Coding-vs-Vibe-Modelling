## 1. Data

- [x] 1.1 Add the details models; add `watch`, `stop` and `restart` to `SimulationDataService` with Karma tests (snapshot, `simulation` and `simulationLog` merging, reload on reconnect, final reload)
- [x] 1.2 Write `run-details.ts` (summary text, slot rows) and `run-details.spec.ts` (the four texts, processed/total)

## 2. View

- [x] 2.1 Write `RunDetailsDialogComponent` (summary, mode, slots, lazy collapsed logs, Stop, Restart)
- [x] 2.2 Make the list rows open the dialog; component Karma tests for the dialog and the row click

## 3. Verification

- [x] 3.1 Playwright tests: start a long run, open, stop, see "Stopped by user after", restart; the 500/500 verbose run shows at most 400 lines with "lines skipped"
- [x] 3.2 Run `gradle build`; AC-10 by hand with a screenshot; update `README.md`
