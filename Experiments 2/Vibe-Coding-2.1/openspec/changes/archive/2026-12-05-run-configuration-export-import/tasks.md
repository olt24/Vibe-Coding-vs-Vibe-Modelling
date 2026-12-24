# Tasks

## 1. Backend

- [x] 1.1 Add `readFile` to the request reader with tests for every default and every refusal; verify `gradle test` passes
- [x] 1.2 Add the file record, the export with its file name and both endpoints, with HTTP tests for the exact key set, names, 404, AC-12, an unlisted speed, UTF-8 and refusals leaving the run count unchanged; verify they pass

## 2. Frontend

- [x] 2.1 Add the export link to the run details with a component test; verify `gradle :frontend:testUnit` passes
- [x] 2.2 Add the import component to the overview with component tests for success, refusal and picking the same file again; verify they pass

## 3. Browser tests, documentation and check

- [x] 3.1 Add Playwright tests that export a run, import the downloaded file and refuse a bad file; verify `gradle testApp` passes
- [x] 3.2 Document export and import in `README.md`; verify its examples run as written
- [x] 3.3 With `gradle bootRun` and `gradle :frontend:serve`, carry out AC-12 in a browser and compare the file and the results
- [x] 3.4 Verify `gradle build` passes
