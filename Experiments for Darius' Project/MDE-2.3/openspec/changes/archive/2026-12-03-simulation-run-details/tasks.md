# Tasks

## 1. Logic

- [x] 1.1 Add `MAX_LOG_LINES` to the UI constants and implement `gui.logic.RunDetailsFormat` (summary, slot keys, line order, log cut), with unit tests

## 2. Views

- [x] 2.1 Build `SlotDetails` (slot key, processed of total, state, collapsible log)
- [x] 2.2 Build `RunDetails` (identifier, summary, mode, stop or restart, slots)
- [x] 2.3 Open the details from the run list in a dialog on `SimulationOverview`

## 3. Tests

- [x] 3.1 SimulatedGUI tests with the generated mock setup: all four summaries, collapsed logs, slots of finished and failed runs, stop and restart offered and executed

## 4. Verification

- [x] 4.1 Run `gradle build -x testApp`, start backend and UI, and check AC-5 to AC-10 in the running UI and the verbose run with 1,000 + 1,000 workpieces at speed 10,000 (responsive page, new lines at most 5 s apart, "lines skipped")
- [x] 4.2 Update `README.md` to the state after this step
