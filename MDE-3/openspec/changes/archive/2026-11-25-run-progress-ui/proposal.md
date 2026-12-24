# Proposal

## Why

While a run is active every user must be able to see that it is active and how far it is, on every page (SRS SIM-6, SIM-7), and when it has ended the UI should offer its results (SIM-10). Run control (step 13) already writes the status into the `SimulationService` singleton; this step only shows it.

## What Changes

- New component `RunProgress` shows the progress block: elapsed and total simulated time in minutes and seconds, percentage done (rounded down), expected, generated and completed packages, overheating events, and a progress bar that grows with the percentage.
- New component `RunBanner` is added to `NavContainer`, so it appears on every page. While a run is active it says so and shows the compact progress block; when no run is active but a run has ended it shows "Run N has ended" with a "Dismiss" button and an "Open results" button that links to `gui/RunView/<lastEndedRunId>`. The results page does not exist before step 18, so the button is hidden by a guard on a helper that returns false; step 18 switches it on.
- The Simulation page shows the same progress block in full size.
- Everything reads the synchronised singleton, so it updates without reloading.
- Out of scope: the results page and the "run ended" dialog (step 18), package tracking (step 16).

## Capabilities

### New Capabilities
- `run-progress-ui`: the run banner and progress block that show an active run on every page.

### Modified Capabilities

(none)

## Impact

- Frontend only: new `.gui`, `.scss` and HWC classes for the two components, `NavContainer` and the Simulation page get the new components, a small JSweet-safe helper class, frontend tests. No model, schema or backend change.
- Covers SIM-6, SIM-7 (and prepares SIM-10).
