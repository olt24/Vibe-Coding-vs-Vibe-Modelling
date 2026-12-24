# Proposal

## Why

Runs can only be started, watched and stopped through the API. Users need a screen for it, and every open page needs to show that a run is active (SRS SIM-1, SIM-3, SIM-4, SIM-6, SIM-7). This is step 12 of PLAN.md.

## What Changes

- The `/simulation` view replaces its placeholder:
  - a form for the parameters of SRS Table 3.2, prefilled with its defaults, with the limits of PLAN.md I-12; invalid input is shown and blocks starting
  - T in minutes and the real duration T ÷ s, updating with the input
  - the entered values stay while the user moves between views
  - a start and a stop button; a refused request shows the backend's message
  - the progress of the active run
- The WebSocket sends two new messages: `run` (on connect, every 200 ms while a run is active, and once when it ends) and `runEnded` (once the run's results are stored).
- The application shell shows on every view that a run is active. All open tabs follow starts and stops made anywhere.

Not in this step: showing simulated twins in the monitoring view (step 13), package tracking (step 14), restoring the defaults and offering to open an ended run (step 19).

## Capabilities

### New Capabilities

- `simulation-view`: the screen on which a user sets the parameters of a run, starts and stops it and follows its progress.

### Modified Capabilities

- `live-push`: adds the `run` and `runEnded` messages.
- `web-ui-shell`: adds the indicator of an active run; the placeholder example moves to a view that is still a placeholder.

## Impact

- Backend: the live push reads the run status; the run service tells listeners when a run is over. The HTTP API does not change.
- Frontend: a new view with its form and request services; the live connection delivers the run status; the shell gains the indicator. First use of Angular's HTTP client and of reactive forms; no new packages.
- Tests: backend push tests, Karma specs and a new browser test.
- README: how to use the screen, and the two new messages.
