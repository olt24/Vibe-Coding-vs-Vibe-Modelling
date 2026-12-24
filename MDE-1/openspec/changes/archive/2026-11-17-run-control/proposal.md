# Proposal

## Why

The engine, the results and the run store exist, but nothing starts a run. Users must be able to start a simulation run with parameters, see it advance at the chosen speed, stop it, and find its results stored afterwards (SRS SIM-1, SIM-3 to SIM-6, SIM-9). The run must be paced against real time without making its results depend on the pacing (PER-3), must never disturb the live twins (ING-9), and must leave a log (MAI-1).

## What Changes

- Model: a singleton `SimulationService` with the run state, progress and live statistics as synchronised attributes, and the methods `startRun(...)` and `stopRun()` (implemented as backend commands).
- Validation of the run parameters against SRS Table 3.2; an invalid start, or a second start while a run is active, is rejected with a message and changes nothing.
- A started run is stored at once with its parameters, advances at s times real time on a runner thread, pushes progress and live statistics every 250 ms, and ends when the simulated time reaches T or when it is stopped; its results are then stored and the service is reset.
- Pacing is separate from the clock, so tests drive the whole run with a fake clock without threads or sleeping.
- Logging of every run start, run end and overheating event.
- A run left running by a crash is not handled here (open point from step 09; the plan has no requirement for it).
- **BREAKING (local data):** the model changes, so the development database `backend/data/` must be deleted before the next start (no schema migration).
- No frontend change; the Simulation page is step 14.

## Capabilities

### New Capabilities
- `run-control`: starting, pacing, stopping and storing simulation runs, parameter validation and rejection, progress and live statistics, logging, and independence from the live twins.

### Modified Capabilities

None.

## Impact

- Model: `models/Ftdt.umlp` (singleton `SimulationService`); backend rebuild, 63-byte schema check and a database reset.
- Backend: new plain classes in `ftdt.sim` (`RunLimits`, `RunClock`, `RunSession`, `RunProgress`), a Spring bean `ftdt.service.RunController`, two HWC commands, and tests.
- No frontend or build file change.
- Covers SIM-1 (validation), SIM-3, SIM-4, SIM-5, SIM-6, SIM-9, MAI-1, ING-9, PER-3, AC-7, AC-8.
