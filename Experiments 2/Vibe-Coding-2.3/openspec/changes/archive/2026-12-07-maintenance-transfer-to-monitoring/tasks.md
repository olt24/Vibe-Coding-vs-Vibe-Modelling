# Tasks

## 1. Backend

- [x] 1.1 Add `Occurrences.previous` and `MaintenanceTransfer` with its timer; verify with fixed-clock tests (several schedules, future only, not applied, deleted, 30-minute trigger)
- [x] 1.2 Call the transfer after saving, push changed machines and serialize machine writes; verify with an integration test of AC-15 including the ERROR step and the pushed messages

- [x] 1.3 Switch off database result reuse, which let finished runs read as RUNNING; verify with a settings test and repeated full test runs

## 2. End to end and docs

- [x] 2.1 Playwright: apply a schedule in the UI and see dashboard and machine details change; verify with `gradle :frontend:testApp`
- [x] 2.2 Update `README.md`; run `gradle build`; check AC-15 against the running backend with a real broker
