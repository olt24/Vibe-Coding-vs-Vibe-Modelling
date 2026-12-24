# Proposal

## Why

While a run is active, the monitoring page still shows the live twins, although the run produces its own simulated state. SRS MON-5 asks that the cards and the schematic show the simulated twins while a run is active and that the interface states which of the two it shows; MON-3 asks that the details also show the machine's overload and its overheating counter during a run. The engine already knows state, heat level and overheating count of every machine; nothing publishes them to the interface yet.

## What Changes

- Model: new persistent classes `SimulatedTwin` (`machineName`, `state`, `stateName`, `heatLevel`, `overloadPercent`, `overheatingCounter`) and `SimulatedActivitySample` (`machineName`, `timestamp`, `running`, written like `ActivitySample`).
- Backend: six `SimulatedTwin` objects in process order, created at start-up (if missing) and reset at each run start; the run controller updates them with every progress push (about 250 ms) from the engine: `state` per MOD-9, `stateName` of Table 4.2, the heat level, the overload (heat level ÷ `HEAT_THRESHOLD` × 100, rounded) and the overheating counter. About once a second a `SimulatedActivitySample` per machine is written (at most 60 per machine). The plain class `TwinSnapshot` describes a simulated twin.
- Frontend (`Monitoring`): while a run is active the cards and the schematic show the simulated state, the chart shows the simulated samples, and the label says "Simulation — run <ID>"; otherwise live twins and "Live". The details dialog during a run shows the live Table 3.1 attributes labelled "live" and the simulated `state`, `stateName`, overload in % of `HEAT_THRESHOLD` and overheating counter labelled "simulation". Live twins keep updating underneath.

## Capabilities

### New Capabilities
- `simulated-twins`: the simulated twins and their samples, updated by the run controller.

### Modified Capabilities
- `monitoring-cards`: the data source label, the source of the cards, the chart and the details during a run.
- `line-schematic`: the schematic shows the simulated states while a run is active.

## Impact

- `models/Ftdt.umlp` (two classes; schema check; the development database must be deleted).
- Backend: `TwinSnapshot`, `RunSession`, `RunStatusSink`, `SingletonRunStatusSink`, `RunController`, `FtdtServerApplication`.
- Frontend: `Monitoring` (`.gui`, `.java`) and a plain helper class for the display logic; existing tests keep their old helper calls.
- Covers MON-5, MON-3, MON-1 and MON-2 during a run.
