# Proposal

## Why

The simulation feature needs a model of how workpieces move through the six machines of the line: which transitions each machine runs, how long they take, how errors and retries behave, and what results come out. The model must be exact (the SRS gives expected values) and deterministic for equal seeds. Building it first as a plain, thoroughly tested Java library keeps the later run service, REST API and UI small and lets them rely on proven results.

## What Changes

- Add a self-contained Java library in package `simulation` with no threads, database or REST:
  run parameters; the workpiece batch (red then blue, optionally shuffled by the seed); the six slot processes with every transition, duration, internal-attribute effect and extra time of SRS Table 4.1; error and retry rules; the slot results of Table 4.3 except real durations.
- All waiting goes through a `Pacer` interface and all events through a `SlotListener`, so a later change can pace real time, stop runs and write action logs without touching the model.
- Deterministic randomness derived from the seed.

## Capabilities

### New Capabilities
- `simulation-model`: the behaviour and results of simulated slots processing a batch of workpieces.

### Modified Capabilities

## Impact

- New package `com.SE.Vibe.Coding_Base.simulation` and its JUnit tests.
- No change to existing behaviour, endpoints or the database; no new dependency.
- Covers SIM-11, MOD-1, MOD-4, MOD-5, MOD-6, AS-2, AC-7, AC-8 (and supplies the values for AC-5 and AC-6 used by later changes).
