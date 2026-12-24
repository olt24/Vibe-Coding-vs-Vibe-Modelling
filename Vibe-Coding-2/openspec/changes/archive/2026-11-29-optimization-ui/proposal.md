## Why

The backend can suggest parameters for a stored run, but only to someone who calls its API. The analyst needs to ask for suggestions from the run's view, compare them with the run's values and carry one into the next run (OPT-1, OPT-2, OPT-4, OPT-5).

## What Changes

- The view of a stored run gets a "Parameter suggestions" panel: the user ticks which of g and the six m to keep (none at first) and requests suggestions. The panel shows that a request is under way and why one failed.
- The user selects one of three goals. For it, the panel lists the run's and the suggested value of every parameter that was not kept, with the suggestion's three predictions. Switching goals sends no request.
- "Use these parameters" copies the whole suggestion into the form on `/simulation` and goes there. It starts nothing.
- A browser test follows AC-9 from the run's view to a started run.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `optimization`: gains requirements for the panel in the run view: requesting, the goals and values shown, and using a suggestion. The requirements of the API do not change.

## Impact

- Frontend only: a new component in the run view, one method each in the service that reads stored runs and in the service that holds the simulation form.
- No change to the backend, its API, the database or the dependencies.
- `src/testApp` gains a browser test; `README.md` describes the panel.
