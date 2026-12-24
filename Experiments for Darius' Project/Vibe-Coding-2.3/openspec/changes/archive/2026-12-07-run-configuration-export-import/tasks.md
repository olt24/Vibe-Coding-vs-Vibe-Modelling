# Tasks

## 1. Backend

- [x] 1.1 Add export to the service and controller (`configOf`, key order, file name); verify with JUnit tests for the exact key set, AC-12 values, drawn seed, file name and 404
- [x] 1.2 Add `parseImport` and `POST /api/simulations/import`; verify with JUnit tests for each default, each rejection with unchanged run count, speed 3, unknown keys, umlauts and the AC-6 results after re-import

## 2. Frontend

- [x] 2.1 Add the Export link to the run details and `importSimulation` plus the Import button to the overview; verify with Karma tests

## 3. End to end and docs

- [x] 3.1 Add a Playwright test: run AC-6, export, check the file, import it, compare; a non-JSON file shows a message; verify with `gradle :frontend:testApp`
- [x] 3.2 Update `README.md`; run `gradle build`
