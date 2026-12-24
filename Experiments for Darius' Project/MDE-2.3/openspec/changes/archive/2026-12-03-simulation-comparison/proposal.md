## Why

Runs can be inspected one at a time, but the comparison view shows only its heading, so users cannot set two runs against each other or see the results of their machines (SRS SIM-10).

## What Changes

- The comparison view lets the user choose two runs and shows them side by side with status, mode, duration, total and average consumption, average throughput, total downtime, processed workpieces, errors and number of machines.
- Each side can be expanded to the results of every machine (SRS Table 4.3).
- The values change without reload while a chosen run executes.

## Capabilities

### New Capabilities

- `simulation-comparison`: comparing two runs and their machines' results.

### Modified Capabilities

None.

## Impact

- New GUI models, styles and hand-written Java for the comparison page, its sides and the machine results; a plain helper in `gui/logic`.
- New tests in `frontend/src/test/java`.
- No change to the domain model or the backend.
