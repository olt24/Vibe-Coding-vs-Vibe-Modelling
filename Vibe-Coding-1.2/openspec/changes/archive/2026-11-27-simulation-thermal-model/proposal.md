# Proposal

## Why

The simulation engine does not yet model heat. In the SRS model a busy machine heats up, overheats and stops for a while (MOD-5, MOD-6). That changes how many packages a run produces and how much energy it uses, so the acceptance criteria AC-4 to AC-6 cannot be met, and later analysis and optimization would work on wrong results.

## What Changes

- Every machine has a heat level that rises with each package it receives by transfer and falls every 180 s of simulated time.
- A machine whose heat level rises above 20 overheats: it counts one event, resets its heat, draws 0 W and then 60 W for the two phases of MOD-6, shows as OVERHEATED, and only then goes on with its work.
- The engine shows each machine's heat level, overload and overheating counter, gives the counters among the run results, and reports every overheating to the caller.
- The acceptance criteria AC-4, AC-5 and AC-6 are tested, and AC-2 and AC-3 now also check that nothing overheats.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-engine`: adds heat levels, overheating and its reports; changes the twin state, energy, the order within an instant, "when" exits, the view of the line and the acceptance runs accordingly.

## Impact

- Only `simulation/engine/` and its tests. FT-DT still does not use the engine.
- The records the engine returns gain fields, which nothing outside the engine's tests reads yet.
- No change to the API, the UI, the database or ingestion; no new libraries.
