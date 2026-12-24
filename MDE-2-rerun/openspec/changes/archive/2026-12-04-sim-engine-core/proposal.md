## Why

Simulation is the second half of the product: runs, results and optimization all rest on an engine that executes the model of SRS Chapter 4. Runs can be stored already, but nothing produces them.

## What Changes

- A simulation engine in `ftdt.sim` (plain Java) with the six state machines of Table 4.2, the transfer edges of Table 4.1 and the rules MOD-1 to MOD-4 and MOD-7 to MOD-10.
- Packages with ID, colour, creation and completion time; per machine energy and processed packages.
- Simulated time is advanced by the caller, so results do not depend on real-time pacing.
- One random generator whose seed can be fixed with `FTDT_RANDOM_SEED` (SIM-11).
- Out of scope: heat and overheating (step 11), run results of Table 4.3 (step 12), starting runs and any UI (step 13 onwards). Until step 11 the engine is only valid while no machine receives more than 20 packages.

## Capabilities

### New Capabilities

- `line-simulation`: how the simulated line behaves over simulated time.

### Modified Capabilities

None.

## Impact

- Backend only: new classes in `ftdt.sim` and their tests. No model, schema, dependency or UI change.
