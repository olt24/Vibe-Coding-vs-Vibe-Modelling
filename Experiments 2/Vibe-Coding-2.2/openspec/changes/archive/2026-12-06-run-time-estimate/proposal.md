# Proposal

## Why

A run can take minutes or hours of real time, and the user only finds out after starting it. The new-run form should estimate the plant time and the real time while the user edits, and flag a run that would take longer than 10 minutes (SIM-2, MOD-9, AC-11).

## What Changes

- A pure TypeScript estimate from the form's values: plant time = workpieces x cycle, plus tool swaps if the sorting line takes part, plus the expected error recovery time; real time = plant time divided by the speed.
- The new-run form shows both estimates and updates them as the user edits; an estimated real time above 10 minutes is flagged.
- No estimate is shown without a workpiece, without a selected machine in a partial run, or with an invalid number.
- Frontend only; the estimate is advisory and does not change how runs are validated or run.

## Capabilities

### New Capabilities
- `run-time-estimate`: the estimate rules and their display in the form.

### Modified Capabilities

## Impact

- New `simulation/run-estimate.ts` and spec; the new-run form of `SimulationOverviewComponent`; Karma and Playwright tests; README.
- Covers SRS: SIM-2, MOD-9, AC-11.
