## 1. Logic

- [x] 1.1 Write `run-config.ts` (`exportConfig`, `exportFileName`, `parseImport`) and `run-config.spec.ts`: exact key set, percent and second conversion, file name, each default, each rejection, any speed, unknown keys, round trip

## 2. View

- [x] 2.1 Add the Export button (Blob download) to `RunDetailsDialogComponent` with a component test
- [x] 2.2 Add the Import button and file input to `SimulationOverviewComponent` with component tests (valid file starts a run, invalid shows the reason, run count unchanged)

## 3. Verification

- [x] 3.1 Playwright test: export a run, import the downloaded file, a new run appears; an invalid file shows a message and adds no run
- [x] 3.2 Run `gradle build`; AC-12 by hand; update `README.md`
