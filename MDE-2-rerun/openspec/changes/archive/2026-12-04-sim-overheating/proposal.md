## Why

The simulated machines never overheat, so every run with more than a few packages per machine produces wrong times, energies and package counts. SRS MOD-5 and MOD-6 define heat and overheating.

## What Changes

- Each simulated machine has a heat level: +1 per package received by transfer, −1 at every multiple of `COOLING_INTERVAL_MS`.
- A machine whose heat level exceeds `HEAT_THRESHOLD` stays `OVERHEATED` for `OVERHEAT_TIMEOUT` at 0 W and `RESTART_TIME` at `RESTART_ENERGY_USAGE`, both divided by its multiplier, before it continues.
- The engine reports heat levels, overheating counters and a list of overheating events.
- Out of scope: run results of Table 4.3 (step 12), logging of events and any UI (step 13 onwards).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `line-simulation`: adds heat, cooling and overheating, and changes what machine energy and the simulated twin state are while a machine is overheated.

## Impact

- Backend only: `ftdt.sim.SimulationEngine`, one small value type, tests. No model, schema, dependency or UI change.
