# Proposal

## Why

While a simulation runs, the monitoring view still shows only the physical line, so the analyst cannot watch what the simulated line does. The view has to switch to the simulated twins, show where each package is and which machines are heating up, and never leave in doubt which of the two it shows (PLAN.md step 13; MON-2, MON-3, MON-5).

## What Changes

- While a run is active, the cards and the schematic of the monitoring view show only the simulated twins, with a clear label saying that live or simulated twins are shown. When the run ends, they show the live twins again, which kept updating meanwhile.
- A card of a simulated twin summarises its state name (SRS Table 4.2) and the package it holds (PLAN.md I-8). Its activity chart shows simulated activity (PLAN.md I-7).
- The schematic draws each package in the line at its machine, in the package's colour, with a legend naming every drawn package and its machine.
- The details of a machine show during a run the simulated state, state name, held package, overload and overheating counter, and below them the live attribute values, marked as live.
- The run status of `GET /api/simulation` and of the `run` message gains the six simulated machines.
- Activity samples say whether they are live or of which run, and the backend sends them again as soon as that changes. A new connection receives the run before the twins and activity, so that it never shows live data during a run.

Not in this change: the tracking view (step 14), stored runs and results (15 to 17).

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `monitoring-view`: shows simulated twins, packages and run details during a run.
- `live-push`: simulated activity samples during a run, and activity that says what it is of.
- `simulation-runs`: the run progress includes the simulated machines.

## Impact

- Backend: the run status gains per-machine values; the live push keeps a second activity history.
- API and WebSocket: `GET /api/simulation` and `run` gain `machines`; each entry of `activity` gains `runId`. Both are additions.
- Frontend: monitoring view, cards, schematic, details dialog and the live connection.
- No change to the database or the simulation model. No new dependency.
- `README.md`.
