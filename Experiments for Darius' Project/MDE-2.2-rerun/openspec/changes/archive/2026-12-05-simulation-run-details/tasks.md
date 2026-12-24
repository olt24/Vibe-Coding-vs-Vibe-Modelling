# Tasks

## 1. Wording

- [x] 1.1 `gui.logic.RunDetailsText`: summaries, slot keys and line order, workpiece and result texts, log limit

## 2. View

- [x] 2.1 `SlotResultView` and `SlotDetails` with the collapsed log
- [x] 2.2 `RunDetails` with summary, totals, slots and stop or restart
- [x] 2.3 Open the details from `RunRow` through `RunList`, and style the new components

## 3. Tests

- [x] 3.1 Simulated GUI tests: the four summaries, collapsed logs, offered actions, stop and restart from the details, slots in line order with their texts
- [x] 3.2 Tests of the wording and the log limit
- [x] 3.3 Extend `StylesheetsTest`; describe the details in the README

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 4.2 Backend and UI start; in the browser AC-5 to AC-10 with their expected values (AC-5 without comparison values), live updates, details staying open under a filter, light and dark mode
- [x] 4.3 A verbose run of 1,000 red and 1,000 blue workpieces at speed 10,000 with logs shown: page responsive, new lines at most 5 s apart, a lines skipped line
- [x] 4.4 Run the jsweet-reviewer and implementation-reviewer checks over the changed files
