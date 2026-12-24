# Proposal

## Why

Users who change parameters want to see whether a run did better than the one before. The run list shows one row per run, and the results page shows one run; nothing puts runs next to each other (SRS ANA-2). The comparison must stay fast with 20,000 stored runs (PER-5), so it may not load all runs.

## What Changes

- New page `gui.RunCompare`: the three most recent stored runs side by side, newest first (fewer if fewer exist; a hint when none exist). One column per run with start date, real duration, packages per hour (= real throughput, interpretation 7), total energy (Wh), expected packages, generated packages and the difference in % = (generated - expected) / expected x 100 with one decimal (AC-5 run: expected 150, generated 86, -42.7 %).
- The three runs are chosen by the three highest IDs: the IDs of all runs are read (without loading any run), sorted, and only the newest three are loaded with one batch call.
- A link "Compare runs" from the run list page, and a navigation entry "Compare" under "Runs".
- The figures and the difference come from a plain, unit-tested helper class.
- Out of scope: choosing other runs than the newest three, charts of the comparison, any model or backend change.

## Capabilities

### New Capabilities
- `run-compare`: the page that shows the three newest runs side by side.

### Modified Capabilities

(none)

## Impact

- Frontend only: new `RunCompare.java` / `RunCompare.gui` (+ scss) and helper `RunCompareRules.java`, one button in `RunList.gui`, one entry in `NavContainer.gui`, tests (JVM helper test, SimulatedGUI page test with four runs and the AC-5 run, a 20,000-run timing test, a placement test). No model, schema or backend change.
- Covers ANA-2, PER-5.
