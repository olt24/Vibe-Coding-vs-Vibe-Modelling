# Proposal

## Why

Run control exists (step 13) but can only be driven by commands in code. Users need a page to enter the run parameters of SRS Table 3.2, see what they imply, and start or stop a run (SIM-1 to SIM-4). A reusable form also lets later pages (step 22) prefill the same inputs.

## What Changes

- New page `Simulation` with navigation entry "Simulation" and the reusable component `SimulationParameterForm`.
- The form has inputs for days, hours, minutes, speed multiplier, package generation interval and the six machine multipliers (labelled with the machine names in process order), starts with the defaults (0 days, 2 h, 30 min, s = 2, g = 1.0, all m = 1.0) and checks the ranges of Table 3.2, including the one-decimal rule.
- The form shows the simulated duration T in minutes and the resulting real duration T × 60 ÷ s in seconds, updated on every input, and a "Restore defaults" button that resets all eleven values in one action.
- The page has "Start run" and "Stop run" buttons that call the `startRun` and `stopRun` commands, shows the status message of the run control (the rejection text of SIM-3), and disables Start while a run is active or the input is invalid.
- The form takes its initial values from its parameters so another page can prefill it.
- Form state is page-local and is never stored.
- Out of scope: progress display and run banner (step 15), result pages (steps 18 and later).

## Capabilities

### New Capabilities
- `simulation-parameter-ui`: the page and form to enter run parameters and start or stop a run.

### Modified Capabilities

(none)

## Impact

- Frontend only: new `.gui` page and component with `.scss`, HWC Java classes, a small JSweet-safe rules class, `NavContainer` gets a navigation entry; frontend tests added. No model, schema or backend change.
- Covers SIM-1, SIM-2, SIM-3, SIM-4.
