# Proposal

## Why

FT-DT can suggest parameters from the stored runs, but only through its API. An analyst needs to ask for suggestions where they look at a run, compare them with that run, and try one out (SRS OPT-1, OPT-2, OPT-4, OPT-5).

## What Changes

- The view `/runs/:id` gets a panel for parameter suggestions: tick g and any m to keep, and request.
- The user selects one of the three goals and sees, for every parameter that was not kept, the run's value and the suggested one, with the goal's predictions. Switching goals sends no request.
- An action copies a suggestion's parameters into the form at `/simulation` and goes there. It starts nothing.

## Capabilities

### New Capabilities
- `optimization-view`: requesting, comparing and using parameter suggestions in the browser.

### Modified Capabilities

## Impact

- Frontend only: a new component in `runs/` with its API call, and one function that fills the run form. Angular Material's checkbox and radio button are added to the bundle.
- A new browser test. No change to the backend or its API.
