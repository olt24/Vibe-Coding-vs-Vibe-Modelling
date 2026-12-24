# Proposal

## Why

A user who changes parameters wants to see how the last runs differ. SRS ANA-2 asks for a comparison of the three most recent runs side by side: start date, real duration, packages per hour, total energy, and expected against generated packages with their difference in percent. The runs have to be selected without loading all runs (PER-5).

## What Changes

- New page `gui.RunCompare` with the three most recent stored runs side by side (fewer if fewer exist, a hint if none): start, real duration, packages per hour (the real throughput), total energy in Wh, expected and generated packages and their difference `(generated − expected) ÷ expected × 100` with one decimal.
- The three runs are chosen by the backend: the page asks the manager for the filtered run list `newest:3` (step 18), so only three runs are loaded.
- A link "Compare runs" on `RunList` and a navigation entry "Compare runs".
- A backend test checks that with 20,000 seeded runs the newest three load in under 3 seconds.
- No model change.

## Capabilities

### New Capabilities
- `run-compare`: the comparison page.

### Modified Capabilities

None.

## Impact

- Frontend: `RunCompare` (`.gui`, `.java`, `.scss`), `RunListLogic` (difference text), `RunList.gui/.java` (link), `NavContainer.gui`, tests.
- Backend: the slow loading test gets a second check.
- Covers ANA-2 and PER-5.
