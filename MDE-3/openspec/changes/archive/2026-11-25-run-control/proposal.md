# Proposal

## Why

The engine and the results exist (steps 10 to 12) but nothing runs them. Users must be able to start a simulation run with parameters, see it advance at the chosen speed, stop it, and find it stored with its results. The UI of steps 14 to 15 and everything after build on this control layer.

## What Changes

- `models/Ftdt.umlp` gets a `<<singleton>> SimulationService` with synchronised status attributes (run active, active run id, status message, elapsed and total simulated seconds, expected, generated and completed packages, overheating events, packages per colour, average lead time, real throughput, last ended run id) and the methods `startRun(...)` and `stopRun()`, implemented as backend hand-written commands.
- `startRun` validates the parameter ranges of SRS Table 3.2 and rejects invalid input or a second start while a run is active, leaving everything unchanged and writing the reason to the status message.
- A valid start stores the run with its parameters at once, sets the run active and starts a runner that advances the engine at `speedMultiplier` times real time every 50 ms, pushes progress and statistics every 250 ms, and ends when the simulated time reaches T or the run is stopped. At the end the engine is finished, the results are stored, and the run is flagged ended.
- Pacing is separate from the clock so tests drive it with a fake clock.
- Run start, run end and every overheating event are logged.
- A run never touches the live twins.
- At backend start-up a run left active by a crash is reset in the status (the run record stays, never deleted).
- Out of scope: any UI (steps 14, 15), package and simulated-twin objects (steps 17, 18).

## Capabilities

### New Capabilities
- `run-control`: starting, pacing, stopping and ending simulation runs, with validation, status reporting and logging.

### Modified Capabilities

(none)

## Impact

- Model change (singleton), so generated backend and frontend code and the schema change; the 63-byte schema check is re-run; the development database file is recreated.
- Backend: new plain-Java control classes in `ftdt.sim`, two command HWC classes, one Spring ticker in `ftdt.service`, tests.
- Covers SIM-1, SIM-3, SIM-4, SIM-5, SIM-6, SIM-9, MAI-1, ING-9, PER-3, AC-7, AC-8.
