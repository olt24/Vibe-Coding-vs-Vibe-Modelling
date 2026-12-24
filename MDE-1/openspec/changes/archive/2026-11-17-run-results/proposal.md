# Proposal

## Why

When a run ends or is stopped, the application must report its results as defined in SRS Table 4.3: expected and generated packages, throughput, time per package, packages per hour, energy and its series, overheating events and processed steps. The run control, the live statistics and the stored results of later steps all need one place that computes these values from the engine, and the acceptance runs AC-2 to AC-6 give the reference values.

## What Changes

- New `RunResults` in `ftdt.sim` (pure Java): computes every Table 4.3 value from a finished or stopped engine, the configured duration T and the interval g. T is always the configured duration, also for a run stopped early.
- `RunResults.toOutcome()` builds the `RunOutcome` that `RunStore.finishRun` stores, so exactly the values of Table 5.1 are stored; completed packages, packages per colour, average lead time and energy per package stay available from `RunResults` for live statistics but are not stored (interpretation 17).
- The engine records its cumulative total energy at every simulated minute, so that an energy series can be built (per minute for runs up to 300 minutes, per hour for longer runs). Results of the engine do not change.
- An interpretation, recorded in the design and the spec: the plan's single energy series (per minute up to 300 minutes, per hour beyond) is used, although a literal reading of Table 4.3 suggests an hourly series for the whole run and a per-minute series for the latest 300 minutes.
- No model, UI or build change.

## Capabilities

### New Capabilities
- `run-results`: the computation of the run results of SRS Table 4.3 from the engine, their conversion to the stored outcome, and the energy series.

### Modified Capabilities
- `simulation-engine`: adds a requirement that the engine keeps the cumulative total energy at every simulated minute.

## Impact

- Backend only: new `RunResults` in `ftdt.sim`; a small addition to `SimulationEngine`; new tests under `backend/src/test/java/ftdt/sim`.
- No frontend, model or build file change.
- Covers AC-2, AC-3, AC-4, AC-5, AC-6 (and the engine-level part of AC-7).
