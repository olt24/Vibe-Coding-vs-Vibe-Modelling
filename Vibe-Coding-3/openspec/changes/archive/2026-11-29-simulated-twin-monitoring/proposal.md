# Proposal

## Why

A run can now be started and followed, but the monitoring view goes on showing the real line, so nobody can see what the simulated line is doing. While a run is active, the view should show the simulated twins and the packages moving through them, and return to the live twins afterwards (PLAN.md step 13).

## What Changes

- While a run is active, the cards and the schematic show only the simulated twins, and the view says whether it shows live or simulated twins.
- Each card of a simulated twin shows its state, its state name in SRS Table 4.2, the package it holds and its simulated activity.
- During a run the schematic draws each package at the machine holding it, in the package's colour, with a legend naming each drawn package and its machine.
- During a run the details of a machine show its simulated state, state name, held package, overload and overheating counter, and the live attribute values under a heading that says they are live.
- When the run ends, everything returns to the live twins, which kept updating during the run.
- The status of a run, in the `run` message and `GET /api/simulation`, additionally tells each simulated machine's values; during a run the `activity` message carries simulated samples.

Out of scope: package tracking with progress and statistics (step 14).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `live-monitoring`: shows simulated twins, packages and simulated details during a run, and says which twins it shows.
- `live-push`: the activity message carries the samples of the simulated twins during a run.
- `run-lifecycle`: the run status tells of each simulated machine.

## Impact

- Code: `frontend/` (monitoring view, cards, schematic, details, connection service), the backend's `live` package and the run status in `simulation/run`, tests, `README.md`.
- API: `GET /api/simulation` and the `run` message gain a field `machines`; `activity` entries of simulated twins gain `runId`. Live entries do not change.
- No new dependencies. The engine already provides every value.
- Covers: MON-2, MON-3, MON-5.
