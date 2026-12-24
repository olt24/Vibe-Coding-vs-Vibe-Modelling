# Proposal

## Why

The user cannot put two runs next to each other to judge which configuration did better: `/simulation/comparison` shows only a title. SIM-10 asks for a side-by-side comparison with aggregated values and per-machine results.

## What Changes

- The comparison view lets the user choose two runs and shows them side by side: status, mode, duration, total and average consumption, average throughput, total downtime, processed workpieces, errors and number of machines.
- Each side can be expanded to the results of every machine (Table 4.3).
- Values of running runs update live.
- No backend change.

## Capabilities

### New Capabilities
- `simulation-comparison`: choosing two runs and showing their aggregated and per-machine results side by side.

### Modified Capabilities
<!-- none -->

## Impact

- Frontend only: `simulation/simulation-comparison.component.ts`, new `simulation/comparison.ts`, the result type in `core/models.ts`, Karma and Playwright tests, README.
