# Proposal

## Why

The model of step 10 ignores that machines get hot. SRS MOD-5 and MOD-6 add a heat level per machine, cooling over time, and overheating with a frozen, low-power phase and a restart. Without them the longer acceptance runs AC-4 to AC-6 (60 to 1440 simulated minutes) cannot be reproduced, and the energy and throughput results of long runs would be wrong.

## What Changes

- Heat in the engine: a heat level per machine; a package received by transfer adds 1; every 180 simulated seconds every level drops by 1 (not below 0).
- Overheating: when a transfer raises a level above `HEAT_THRESHOLD`, the machine counts one overheating event, resets its heat, and freezes in two phases: overheated (0 W) for `OVERHEAT_TIMEOUT ÷ m`, then restart (`RESTART_ENERGY_USAGE`) for `RESTART_TIME ÷ m`. The shown state is OVERHEATED in both phases. The machine is already in the state it entered; its timer or conditions start only afterwards.
- New read-only accessors for the heat level, the overheating count per machine, and the list of overheating events (machine, simulated time) for the logging of later steps.
- Interpretations recorded in the design: where cooling sits within one instant, and that the transfer that overheats a machine is counted as received.
- The note that a run is only valid while no machine receives more than 20 packages is removed.
- No model, UI, frontend or build change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `simulation-engine`: adds heat, cooling and overheating requirements, and changes two existing requirements: a machine's power during overheating (energy) and the shown state OVERHEATED (twin state).

## Impact

- Backend only: `SimulationEngine` extended and a new value class `OverheatingEvent` in `ftdt.sim` (`@jsweet.lang.Erased`), new tests under `backend/src/test/java/ftdt/sim`.
- No frontend, model or build file change.
- Covers MOD-5, MOD-6, MOD-9, AC-4, AC-5, AC-6.
