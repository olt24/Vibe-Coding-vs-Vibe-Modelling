# Proposal

## Why

A run started on the Simulation page runs for minutes, but nothing shows how far it is, and a user on another page does not know that a run is active at all. SRS SIM-6 and SIM-7 ask for the progress of an active run (elapsed and total simulated time, percentage, expected, generated and completed packages, overheating events) and that every view shows that a run is active. The runner of step 13 already writes all these values to the singleton `SimulationService`; only the display is missing.

## What Changes

- New component `gui.RunBanner`, placed in `NavContainer` so that it appears on every page: while a run is active it says so and shows the progress; after a run ended it says which run ended and offers a button "Open results" to `gui/RunView/<lastEndedRunId>`. The button stays hidden until step 18 builds that page (SIM-10); a helper that returns false switches it off.
- New component `gui.RunProgressBlock` with the progress (a bar, the percentage rounded down, elapsed and total simulated time in minutes and seconds, expected, generated and completed packages, overheating events). The banner uses it in compact size, the Simulation page shows it in full size.
- `NavContainer` and the pages `Monitoring` and `Simulation` pass the singleton down (`Monitoring` gets a `SimulationService` parameter).
- A plain helper class `gui.RunProgressLogic` (percentage, time formatting, texts) with unit tests.
- No model or backend change.

## Capabilities

### New Capabilities
- `run-progress`: the display of the state and the progress of a simulation run on every page and in full size on the Simulation page.

### Modified Capabilities

None.

## Impact

- Frontend: new `RunBanner.gui`, `RunProgressBlock.gui` (+ `.scss`), `RunBanner.java`, `RunProgressBlock.java`, `RunProgressLogic.java`; changed `NavContainer.gui`, `Monitoring.gui/.java`, `Simulation.gui/.java`.
- Tests: unit tests of `RunProgressLogic` and SimulatedGUI tests of the banner on `Monitoring` and `Simulation`.
- Covers SIM-6 and SIM-7.
