# Proposal

## Why

DTPS has to predict how a batch of workpieces passes through the line. Before runs can be started, stored or watched, the model of SRS Chapter 4 itself must exist and give exactly the expected figures.

## What Changes

- New package `simulation`: run parameters, the workpiece batch, the six slot processes of Table 4.1 with their internal attributes and extra times, the error model and a slot processor that works through a batch.
- Waiting goes through a `Pacer` interface, so the model runs instantly in tests.
- Per-slot results of Table 4.3 except real durations.
- No threads, database, REST or UI; these follow in later changes.

## Capabilities

### New Capabilities
- `simulation-model`: how a simulated slot processes workpieces, fails, recovers and what results it produces.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Backend: new, unused-so-far classes in `simulation/` and their JUnit tests.
- No change of runtime behaviour or API.
- Covers SRS SIM-11, MOD-1, MOD-4, MOD-5, MOD-6, AS-2, AC-7 and AC-8 (slot level).
