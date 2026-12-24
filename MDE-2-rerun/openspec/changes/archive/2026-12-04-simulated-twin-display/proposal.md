# Proposal

## Why

While a simulation run is active the monitoring page still shows the live line, so a user cannot see the machines of the run work or overheat (MON-5, run part of MON-3).

## What Changes

- Six simulated twins, one per machine, with `state`, state name, heat level, overload and overheating counter, kept up to date by the run.
- Simulated activity samples, recorded each second of a run and kept apart from the live ones.
- While a run is active, cards, charts and schematic show the simulation, and the page says "Simulation — run <ID>" instead of "Live".
- The details of a machine then show its live values and its simulated values, each labelled.

## Capabilities

### New Capabilities
- `simulated-twins`: the twins and activity samples of the active simulation run.

### Modified Capabilities
- `monitoring`: cards, charts, schematic, details and data source label switch to the simulation while a run is active.
- `twin-persistence`: activity samples recorded from the live line are told apart from simulated ones.

## Impact

`models/Ftdt.umlp` (new `SimulatedTwin`, new attribute `ActivitySample.simulated`; the local database has to be set aside), `ftdt.sim` (runner), `FtdtServerApplication`, `LiveTwinSync`, the monitoring page.
