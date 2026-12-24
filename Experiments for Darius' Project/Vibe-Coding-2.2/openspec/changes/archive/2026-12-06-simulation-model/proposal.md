# Proposal

## Why

The simulation (SIM-*, MOD-*) must produce results that are exact, reproducible and testable. Before the run service, REST API and UI are built on it (steps 10 to 13), the model itself is built as a small, self-contained library with a single-threaded reference runner, so every later layer has a verified oracle (AC-5 to AC-8, SIM-11).

## What Changes

- New package `com.SE.Vibe.Coding_Base.simulation`: run parameters, the batch (MOD-1), the six slot processes of Table 4.1 with their internal-attribute effects, extra times (tool swap, colour surcharges), error handling (MOD-4, MOD-5, MOD-6) and the slot results of Table 4.3 except real durations.
- A `Pacer` interface through which all waiting goes (an instant pacer for tests; the real one comes in step 10) and an `ActionLog` interface for log lines (timestamps and windowing come in step 11).
- A single-threaded `ModelRunner` for full and partial runs, giving run-level results (totals, averages, failure reason).
- All randomness derives from the seed.
- No threads, database, REST or UI.

## Capabilities

### New Capabilities
- `simulation-model`: the workpiece batch, slot processes, error model, results and reference runner of the simulation.

### Modified Capabilities

## Impact

- New package and tests only; the application does not use it yet. `gradle bootRun` is unchanged.
- The cycle durations are modelling choices (AS-2), documented in the code.
- Covers SRS: SIM-11, MOD-1, MOD-4, MOD-5, MOD-6, AS-2, AC-7, AC-8 (and the model side of AC-5 and AC-6).
