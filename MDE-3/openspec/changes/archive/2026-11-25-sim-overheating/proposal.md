# Proposal

## Why

Without heat the engine of step 10 is only valid for short runs. Overheating (MOD-5, MOD-6) is what makes long runs, fast machines and the optimization interesting: it freezes machines, lowers throughput and changes energy. AC-4 to AC-6 can only be met with it.

## What Changes

- Every machine gets a heat level. Each package received by transfer adds 1 (a freshly created package in `SortingLine01` adds none); at every multiple of 180,000 simulated ms every heat level drops by 1, not below 0.
- When a transfer raises a heat level above `HEAT_THRESHOLD` the machine overheats: one event is counted, heat resets to 0, the machine is frozen at 0 W for `OVERHEAT_TIMEOUT ÷ m` and then draws `RESTART_ENERGY_USAGE` for `RESTART_TIME ÷ m`; its twin state is OVERHEATED during both phases. The state machine is already in the entered state during the freeze; its timer or "when" evaluation starts afterwards.
- New read-only accessors: heat level, overheating counter and the list of overheating events (machine, simulated time) for logging.
- Out of scope: results computation (step 12), pacing, persistence and logging (step 13).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities
- `sim-engine`: adds heat, cooling and overheating; the twin state gains OVERHEATED and the energy rule gains the restart power.

## Impact

- Backend only: `SimulationEngine` changes, new `OverheatingEvent`, new tests. No model, schema or frontend change.
- Covers MOD-5, MOD-6, MOD-9 (OVERHEATED), AC-4, AC-5, AC-6.
