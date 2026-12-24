# Tasks

## 1. Workpiece limit

- [x] 1.1 Limit red and blue counts to 100,000 in `RunRequest` and `RunForm` with constants and tests; add I-29 to `PLAN.md`

## 2. Files

- [x] 2.1 Implement `gui.logic.RunConfigFile` (export text, file name, reading with defaults and checks) with unit tests for the exact keys, every default and every rejection
- [x] 2.2 Build `FileDownloadButton` and `FileUploadButton` (GUI model and TypeScript HWC)
- [x] 2.3 Add export to the run details and import with a message to the simulation overview

## 3. Tests

- [x] 3.1 SimulatedGUI tests with the generated mock setup: export–import round trip through the page, refused files create no run

## 4. Verification

- [x] 4.1 Run `gradle build -x testApp`, start backend and UI, and check in the running UI AC-12 with a real download and file pick, and that a non-JSON file creates no run
- [x] 4.2 Update `README.md` to the state after this step
