# Proposal

## Why

The backend can run, stop and store simulations, but only through the API. A production analyst needs a page to set the parameters, start and stop a run and follow it, and every open browser has to know that a run is active (PLAN.md step 12; SIM-1, SIM-3, SIM-4, SIM-6, SIM-7).

## What Changes

- New view `/simulation`, linked from the navigation: a form for days, hours, minutes, s, g and the six power multipliers in process order, with the defaults of SRS Table 3.2 (2 h 30 min, s 2, g 1.0, all m 1.0) and the limits of PLAN.md I-12. Invalid input is shown at the field and blocks starting.
- The form shows the duration T in minutes and the real duration T ÷ s as h:mm:ss, both following the input. Entered values stay while the user visits other views.
- A start button and a stop button. A refused start or stop shows the backend's message.
- While a run is active the view shows elapsed and total simulated time, percentage done, expected, generated and completed packages and overheating events.
- The app shell shows on every route that a run is active.
- The WebSocket gains two messages: `run` (on connect, every 200 ms while a run is active, and when it ends) and `runEnded` (`{runId}`, after the run is stored). So all open tabs follow starts and stops made anywhere.

Not in this change: showing simulated twins in the monitoring view (step 13), package tracking (14), stored runs and their results (15, 16), and any offer to open the results of an ended run (17).

## Capabilities

### New Capabilities
- `simulation-control`: the simulation view (parameter form, start and stop, progress of the active run) and the run indicator on every route.

### Modified Capabilities
- `live-push`: new `run` and `runEnded` messages, and the data a new connection receives now includes the run.

## Impact

- Backend: the live push learns the state of the run and the end of each run from the run service. No change to the REST API, the database or the simulation.
- Frontend: new view and services, a changed app shell, one more route; the live connection reads two more message types. The app now uses `HttpClient`. No new dependency.
- Tests: backend, Karma and one new Playwright test.
- `README.md`: the view and the new messages.
