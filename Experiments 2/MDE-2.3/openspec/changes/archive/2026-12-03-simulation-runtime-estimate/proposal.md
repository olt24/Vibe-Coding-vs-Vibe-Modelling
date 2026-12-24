# Proposal

## Why

Before starting a run the user cannot tell whether it will take seconds or hours (SIM-2, MOD-9, AC-11 of the SRS).

## What Changes

- The new-run form shows the estimated plant time and real time of the configuration and updates them while the user edits.
- A real-time estimate above 10 minutes is flagged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-overview`: adds the runtime estimate of the new-run form.

## Impact

New plain Java helper in `gui.logic`, constants in `DtpsUiConstants`, and the new-run form. No model, command or backend change.
