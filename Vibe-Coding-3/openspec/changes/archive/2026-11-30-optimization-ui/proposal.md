# Proposal

## Why

The backend suggests parameters for a run, but only through the API. A production analyst needs to ask for suggestions from a run's view, see what would change, and try a suggestion in a new run (SRS OPT-1, OPT-2, OPT-4, OPT-5).

## What Changes

- The view of a stored run gets an optimization panel: tick g and any of the six machine multipliers to keep them at the run's values, and request suggestions.
- The panel shows the progress of a request and why one failed.
- The user picks one of the three goals and sees, for every parameter that was not fixed, the run's value and the suggested one, with the three predictions of that suggestion. Switching goals sends no request.
- A warning says when a suggestion is predicted to make no packages, as its predictions then tell little.
- **Use these parameters** copies the suggestion's full parameter set into the simulation form and opens it. It starts nothing.
- This completes the requirements of importance Must.

No change to the backend, its API or the database.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `run-optimization`: adds what the user can do with suggestions in the UI.

## Impact

- Frontend: a new component in `runs/`, shown by the run view; one new request in the runs API service; the simulation form service gets a way to take over a parameter set.
- Browser tests: one for AC-9 from the run view to a started run.
- README: describes the panel.
- No new dependencies; the Angular Material checkbox and radio button are first used here.
