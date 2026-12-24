# Proposal

## Why

While a run is active, the monitoring view still shows only the live line, so a user cannot see what the simulation does. SRS MON-5 asks for the simulated twins in its place, and MON-2 and MON-3 add packages, overload and overheating counters during a run. This is step 13 of PLAN.md.

## What Changes

- While a run is active, the cards and the schematic of the monitoring view show the simulated twins only, and a label says whether live or simulated twins are shown. When the run ends, they show the live twins again, which went on updating.
- During a run a card summarises the Table 4.2 state name and the held package, and charts the simulated activity (PLAN.md I-7, I-8).
- The schematic draws each package in the line at its machine in the package's colour, with a legend beside it naming each one and its machine.
- The machine details show, during a run, the simulated state, state name, held package, overload and overheating counter, and all Table 3.1 attributes marked as live values.
- The `run` message gains the six simulated machines. The `activity` message gains the simulated samples of the active run. `GET /api/simulation` does not change.

Not in this step: the package tracking view (step 14).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `live-push`: the `run` and `activity` messages carry the simulated twins and their activity.
- `monitoring-view`: shows simulated twins, packages and run details during a run.

## Impact

- Backend: the run service publishes the simulated machines with its status; the live push sends them and records their activity. The engine and the HTTP API do not change, and a run still never touches a live twin.
- Frontend: the run model and live connection take the new data; the monitoring view, its cards, schematic and details dialog can show either kind of twin.
- The two messages grow: a `run` message by about 1 kB while a run is active.
- Tests and README.
