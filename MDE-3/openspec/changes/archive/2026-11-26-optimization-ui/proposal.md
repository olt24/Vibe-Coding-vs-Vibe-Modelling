# Proposal

## Why

The suggestion engine (step 21) has no screen. A user looking at the results of a run should be able to ask for better parameters, see them next to the current ones for each goal, and start a new run with them in one more click (SRS OPT-1, OPT-2, OPT-4, OPT-5, AC-9).

## What Changes

- `RunView` gets a section "Suggest parameters": a checkbox "keep g fixed", one checkbox "keep m of <machine> fixed" per machine (all unchecked), and a button that calls `OptimizationService.requestSuggestions` for the run.
- When the suggestions are there, a goal selector (three buttons: most packages per hour, least energy per hour, least energy per package) shows for the selected goal a table of every parameter that is not fixed with the current value (the run's) and the suggested value. Switching the goal only switches the shown `Suggestion`; nothing is computed or created.
- A button "Use these values" opens the new page `gui.SimulationFromSuggestion`, the Simulation page with the parameter form prefilled from the suggestion (T as days/hours/minutes, s, g, six m); Start works as usual.
- `RunView` deletes its request through `discardRequest` when it is left (`destroy()`). On the hand-over the new page deletes the request after it has read the values, because the suggestion is deleted with its request.
- A second request on the same page replaces the first one (the old request is discarded first).
- Model addition found necessary while building: `OptimizationService.lastRequestId` (set by the command, synchronised to the clients) and `Suggestion.requestId`. A client does not see requests created after it loaded its request list, and a suggestion has no navigation back to its request, so the page could neither find its new request nor the hand-over page its owner.
- Out of scope: any change to the optimizer.

## Capabilities

### New Capabilities
- `optimization-ui`: the suggestion section of the run view and the Simulation page prefilled from a suggestion.

### Modified Capabilities
- `optimization-engine`: the model gets `lastRequestId` and `Suggestion.requestId`, set by `requestSuggestions`.

## Impact

- Frontend: `RunView.java/.gui/.scss`, new `SimulationFromSuggestion.java/.gui/.scss`, a plain helper `SuggestionRules`, tests. Backend: two model attributes and the lines in `OptimizationStore.request` that set them; the schema check still prints nothing.
- Covers OPT-1, OPT-2, OPT-4, OPT-5, AC-9.
