# Proposal

## Why

Runs can be started and read, but not stopped or repeated, and nothing records what happened inside a slot. Users need to stop a long run, restart a finished one with the same settings, read a per-slot action log, and see runs and logs change live in the UI without polling.

## What Changes

- Stop a running run from the API; every running slot ends within 1 s at any speed.
- Restart an ended run as a new run with the same name, parameters and seed, keeping the old one.
- Record a timestamped action log per slot with fixed texts, an optional verbose mode and a bounded window of 400 lines; persist it and return it with the run.
- Push `simulation` and `simulationLog` messages over the existing WebSocket so views update live.
- Keep logging cheap enough for the performance requirement.

## Capabilities

### New Capabilities
- `simulation-action-log`: what each slot logs, the line format, verbose logging and the 400-line window.

### Modified Capabilities
- `simulation-runs`: stopping and restarting runs.
- `simulation-api`: stop and restart endpoints, conflict answers, the action log in run details.
- `live-push`: `simulation` and `simulationLog` messages and their timing.

## Impact

- Backend: new `SlotLog` and logging listener, stop and restart in `RunExecution`/`SimulationService`, two endpoints, a `SimulationEvents` hook and a push service; `sim_machine` gets an `action_log` column; small change to the model's `fatalError` message.
- Tests for log content and window, stop timing, restart equality, push timing.
- Covers SIM-6, SIM-7, MOD-7, PER-5, DAT-3, and the run values of AC-6, AC-9 and AC-10.
