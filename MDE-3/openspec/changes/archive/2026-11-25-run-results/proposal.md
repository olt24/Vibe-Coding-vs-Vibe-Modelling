# Proposal

## Why

A finished or stopped run must be summarised with the values of SRS Table 4.3 (expected, generated and completed packages, throughputs, time per package, packages per hour, energy, energy series, overheating and processed steps). The run control of step 13 stores them, the live statistics show some of them, and AC-2 to AC-6 are checked against them.

## What Changes

- New plain-Java `ftdt.sim.RunResults` computes every Table 4.3 value from a simulation engine, with the configured duration T (also for a run stopped early) and the creation interval g.
- `SimulationEngine` additionally records the energy at the boundaries of the energy-series interval (per simulated minute if T ≤ 300 min, otherwise per hour), so a series can be built without re-simulating.
- `RunResults` can produce the `RunResultValues` that `RunStore.finishRun` stores; values Table 5.1 does not store (completed packages, packages per colour, average lead time, energy per package) are available from `RunResults` for live statistics and tests (interpretation 17).
- No model, schema or UI change.

## Capabilities

### New Capabilities
- `run-results`: the result values of a simulation run as defined in SRS Table 4.3.

### Modified Capabilities

(none)

## Impact

- Backend only: new `RunResults`, a small energy-series recorder in `SimulationEngine`, tests. Covers AC-2 to AC-6 at result level.
