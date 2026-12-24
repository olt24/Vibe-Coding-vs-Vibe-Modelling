# Proposal

## Why

The backend computes parameter suggestions (step 21), but a user cannot ask for them. SRS OPT-1 and OPT-2 ask that from the view of a run the user can request suggestions for three goals, keeping g and any of the six m fixed; OPT-4 that the user sees the current and the suggested value of every parameter that is not fixed for a selected goal, without a new computation when the goal is switched; OPT-5 that a suggestion can be copied into the run parameters to start a run from there.

## What Changes

- `RunView` gets a section "Suggest parameters": a checkbox "keep g fixed" and one "keep m of <machine> fixed" per machine (all unchecked), a button that requests the suggestions, a selector with the three goals and, for the selected goal, a table of every parameter that is not fixed with the run's current value and the suggested value. Switching the goal only changes which of the three stored suggestions is shown. A new request discards the previous one, and leaving the page discards its request.
- A button "Use these values" opens the new page `gui.SimulationFromSuggestion` (`/gui/SimulationFromSuggestion/<suggestionId>`), the Simulation page with the parameter form prefilled from the suggestion (T as days, hours and minutes, s, g and the six m); Start works as on the Simulation page.
- No model or backend change.

## Capabilities

### New Capabilities
- `optimization-ui`: requesting, showing and using parameter suggestions.

### Modified Capabilities

None.

## Impact

- Frontend: `RunView` (`.gui`, `.java`, `.scss`), new page `SimulationFromSuggestion` (`.gui`, `.java`, `.scss`), a plain helper class `SuggestionLogic`, tests.
- Covers OPT-1, OPT-2, OPT-4, OPT-5 and AC-9.
