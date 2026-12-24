# Proposal

## Why

A run's configuration should be reusable: the user can save it as a file from the run details and start a run from such a file later or on another machine (SIM-8, SIM-9, AC-12).

## What Changes

- Export: a button in the run details downloads `<run name>.json` with exactly the 13 configuration keys (chances as integer percentages, recovery in seconds, the run's actual seed).
- Import: a file picker in the simulation overview; a valid file starts a new run at once, an invalid one starts nothing and shows the reason.
- SIM-9 defaults for missing keys and the I-9 rejections are applied in a pure parser; any speed of 1 or more is accepted, unknown keys are ignored.

## Capabilities

### New Capabilities
- `run-configuration-file`: the export format and the import rules.

### Modified Capabilities

## Impact

- Frontend only: `simulation/run-config.ts` (export, filename, import parser), buttons in `RunDetailsDialogComponent` and `SimulationOverviewComponent`, tests (Karma, Playwright). The backend already validates the same request.
- Covers SRS: SIM-8, SIM-9, AC-12.
