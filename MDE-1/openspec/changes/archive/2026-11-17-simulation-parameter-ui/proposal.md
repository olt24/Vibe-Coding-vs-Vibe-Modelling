# Proposal

## Why

The run control of step 13 can start and stop runs, but only through commands: no user can enter parameters, see whether they are valid, or press a button. SRS SIM-1 to SIM-4 ask for a form with the run parameters, their ranges, a live display of the simulated and real duration, defaults that can be restored with one action, and Start and Stop buttons that show why a start was rejected. The form must also be reusable, because a later page prefills it from a stored run (step 22).

## What Changes

- New page `gui.Simulation` (navigation entry "Simulation") with the reusable component `gui.SimulationParameterForm` for the parameters of SRS Table 3.2: days, hours, minutes, speed multiplier, package generation interval and the six machine multipliers (labelled with the machine names, in process order).
- Defaults (days 0, hours 2, minutes 30, s = 2, g = 1.0, all m = 1.0); the allowed ranges are checked in the form (one decimal for g and each m), with a message per invalid field.
- The form shows the simulated duration T in minutes and the resulting real duration T × 60 ÷ s seconds, updated on every input, and a "Restore defaults" button that resets all values at once.
- "Start run" calls `startRun` and "Stop run" calls `stopRun` of the service; the page shows the status message (the reason of a rejected start), disables Start while a run is active or the form is invalid, and shows whether a run is active.
- The form takes its values as parameters, so another page can prefill it. The form state is kept in the page and is not stored.
- No model or backend change.

## Capabilities

### New Capabilities
- `simulation-page`: the page and form for entering run parameters, with ranges, live durations, defaults, start and stop, and the display of the run state and rejection messages.

### Modified Capabilities

None.

## Impact

- Frontend: new `Simulation.gui`, `SimulationParameterForm.gui`, their `.scss` files, `Simulation.java`, `SimulationParameterForm.java` and a plain helper class `SimulationFormLogic.java`; one new entry in `NavContainer.gui`.
- Tests: a plain unit test of the helper class and SimulatedGUI tests of the page and form.
- This is also the first real run of the runner thread of step 13 on the real database, checked in a browser.
- Covers SIM-1, SIM-2, SIM-3 (user-interface part), SIM-4.
