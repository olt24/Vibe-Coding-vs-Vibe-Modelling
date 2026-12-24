# Proposal

## Why

Schedules can be marked "apply to monitoring", but nothing happens: the machines keep "Never" and "Unknown", and the health score stays N/A. SCH-8 asks DTPS to transfer maintenance dates to monitoring.

## What Changes

- After every save of an edited schedule, and every 30 minutes, the maintenance dates of each machine with an applied schedule are set from its occurrences.
- The health score is then recomputed and changed machines and statistics are pushed, so dashboard and machine details update without reload.
- No UI change.

## Capabilities

### New Capabilities
- `maintenance-transfer`: when maintenance dates are transferred to monitoring and how they are derived from schedules.

### Modified Capabilities
<!-- none: the health score already recomputes when maintenance dates are applied -->

## Impact

- Backend: `scheduling` (transfer, previous occurrence), `monitoring` (apply method reports changes; serialized machine writes).
- Tests, one Playwright test and README.
- Also fixes a defect from an earlier step: a database setting that let a finished simulation run keep reading as RUNNING (see design.md).
