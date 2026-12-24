## Why

Runs can be started and stopped by the backend, but a user has no way to do it. SRS SIM-1 to SIM-4 ask for setting the run parameters, seeing the resulting duration, restoring the defaults, and starting and stopping a run.

## What Changes

- A new page "Simulation", reachable from the navigation.
- A reusable form `gui.SimulationParameterForm` for the eleven parameters of SRS Table 3.2, with the defaults, a check of every range, T in minutes, the resulting real duration and "Restore defaults".
- "Start run" and "Stop run" on the page, with the message of a rejected request; starting is disabled while a run is active or a value is out of range.
- Out of scope: showing the progress of a run (step 15), filling the form from a suggestion (step 22, which the form's design allows for).

## Capabilities

### New Capabilities

- `simulation-setup`: how a user sets run parameters and starts and stops runs in the UI.

### Modified Capabilities

None.

## Impact

- Frontend only: new page and component with styles and Java classes, a navigation entry, GUI tests. No model, backend, schema or dependency change.
