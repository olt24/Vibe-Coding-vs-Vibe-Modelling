# Proposal

## Why

Runs can be started and read (step 10) but not controlled or followed. The user must be able to stop a run that takes too long (SIM-6), repeat a finished run exactly (SIM-7, AC-9), read what each machine did (MOD-7, AC-6, AC-10) and see runs progress live (PER-5). This step adds that to the backend; the UI follows in steps 12 and 13.

## What Changes

- `POST /api/simulations/{id}/stop` for RUNNING runs: every running slot ends within 1 s real at any speed, enters ERROR with `duration` 0, the run becomes FAILED "Stopped by user", the stop is logged once (I-13); in a full run later slots never start.
- `POST /api/simulations/{id}/restart` for ended runs: a new run with the same name, parameters and actual seed; the old run is kept.
- Per-slot action logs with the exact texts of PLAN.md: a window of at most 400 lines with one "N lines skipped" line, persisted and returned in `GET /api/simulations/{id}`.
- WebSocket messages `simulation` (run progress, from the 250 ms tick and at run start and end) and `simulationLog` (a slot's whole window, every 1 s when changed and at slot end).
- Logging stays cheap enough for PER-4 with verbose output.

## Capabilities

### New Capabilities
- `simulation-control`: stopping and restarting runs.
- `simulation-action-log`: line format, window, persistence and REST exposure of slot logs.
- `simulation-push`: the `simulation` and `simulationLog` messages.

### Modified Capabilities

## Impact

- `simulation` package: `LogBuffer`, `SimulationListener`, changes to `ActiveRun`, `SimulationService`, `SimulationRepository`, `SimulationViews`, `SimulationController`; `PushService` implements the listener; `schema.sql` gets one column.
- No UI yet. Monitoring, ingestion and the model's texts are unchanged.
- Covers SRS: SIM-6, SIM-7, MOD-7, PER-5, DAT-3, AC-6, AC-9, AC-10.
