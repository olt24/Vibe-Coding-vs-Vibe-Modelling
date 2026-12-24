# Proposal

## Why

To judge a configuration the user must compare runs: how much energy they used, how fast they were, how many errors they had (SIM-10). The comparison view at `/simulation/comparison` is still an empty page.

## What Changes

- The user chooses two runs; each is shown in its own panel, side by side, with status, mode, duration, total and average consumption, average throughput, total downtime, processed workpieces, errors and the number of simulated machines.
- Each panel expands to the results of every started machine (Table 4.3).
- Running runs update live; the data comes from the existing details endpoint and push messages.
- No backend change.

## Capabilities

### New Capabilities
- `simulation-comparison`: the comparison view and its aggregations.

### Modified Capabilities

## Impact

- Frontend only: `simulation/run-compare.ts` (pure aggregation and formatting), `SimulationComparisonComponent`, tests (Karma, Playwright), README.
- Covers SRS: SIM-10, AC-5.
