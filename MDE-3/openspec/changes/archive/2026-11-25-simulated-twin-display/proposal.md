# Proposal

## Why

While a run is active the Monitoring page must show the simulated line instead of the live one, and say which of the two it shows (SRS MON-5); the machine details must also show the simulated overload and overheating counter (MON-3). The live twins keep updating underneath, so the simulated data needs its own objects.

## What Changes

- `models/Ftdt.umlp` gets `class SimulatedTwin {String machineName; MachineState state = MachineState.IDLE; String stateName; int heatLevel; int overloadPercent; int overheatingCounter;}` and `class SimulatedSample {String machineName; LocalDateTime timestamp; boolean running;}` (the simulated counterpart of the live activity sample).
- A new plain-Java mirror, driven by run control every 250 ms, keeps six `SimulatedTwin` objects (process order, created at backend start-up, reset at each run start) in line with the engine: `state` per MOD-9, `stateName` the Table 4.2 state, the heat level, `overloadPercent` = heat level ÷ `HEAT_THRESHOLD` × 100 rounded, and the overheating counter. It also writes one `SimulatedSample` per machine per second of real time and keeps the newest 60 per machine, like the live samples; all samples are cleared at run start.
- `Monitoring`: while a run is active the cards and the schematic show the simulated state, the cards show the machine name, the state, the Table 4.2 state name and the activity chart from the simulated samples, and the source label reads "Simulation — run N" instead of "Live"; without an active run everything shows the live twins as before.
- The details dialog during a run lists the live Table 3.1 attributes labelled "live" plus state, state name, overload in percent of the threshold and the overheating counter labelled "simulation".
- Out of scope: result pages (step 18 and later).

## Capabilities

### New Capabilities
- `simulated-twin-display`: the simulated twins, their activity samples and the switch of the Monitoring page between live and simulated data.

### Modified Capabilities

(none)

## Impact

- Model change (two new classes): generated code and schema change; the 63-byte schema check is re-run; the development database is recreated.
- Backend: a small source interface on the engine, the twin mirror and its use in run control; tests.
- Frontend: `Monitoring` (state, text, chart, details, label), a neutral chart sample class, new list parameters; tests.
- Covers MON-5, MON-3, MON-1, MON-2.
