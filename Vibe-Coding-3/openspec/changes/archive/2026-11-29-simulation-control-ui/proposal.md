# Proposal

## Why

Runs can be started and stopped only with `curl`, and no one sees a run unless they ask for its status. This change gives the user a view to set parameters, start and stop runs and watch their progress, and shows in every view that a run is active (PLAN.md step 12).

## What Changes

- Add the view `/simulation`: a form with the run parameters of Table 3.2, prefilled with its defaults, that shows invalid input, the simulated duration in minutes and the real duration, and keeps what was entered while the user moves between views.
- Let the user start a run with the entered values, see why a start was refused, and stop the active run.
- Show the progress of the active run in that view, and in the application shell of every view that a run is active.
- Push the run's state to every open UI over the WebSocket: the new messages `run` and `runEnded`.

Out of scope: showing the simulated twins in the monitoring view (step 13), package tracking (step 14), opening a run's results when it ends (SIM-10, a later step) and restoring the defaults with one action (SIM-2, step 19).

## Capabilities

### New Capabilities

- `simulation-control`: the simulation view and the display of an active run across the UI.

### Modified Capabilities

- `live-push`: adds the messages about runs; a new client also receives the run status; the end of a run is not replaced by later updates for a slow client.

## Impact

- Code: `frontend/` (new view, connection service, application shell), the backend's `live` package and a listener in `simulation/run`, browser and other tests, `README.md`.
- API: two new WebSocket messages. The HTTP API does not change.
- No new dependencies.
- Covers: SIM-1, SIM-3, SIM-4, SIM-6, SIM-7.
