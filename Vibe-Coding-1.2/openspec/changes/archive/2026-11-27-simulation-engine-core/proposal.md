# Proposal

## Why

FT-DT has to simulate the production line (SRS chapter 4) so that runs can be watched, analysed and optimized. Nothing simulates yet. The model is the base of every later run feature, so it is built and proven on its own first.

## What Changes

- A simulation engine in plain Java: the six state machines of SRS Table 4.2, the transfer edges E1 to E6, package creation and completion, and the simulated twin states (MOD-1 to MOD-4 and MOD-7 to MOD-10).
- It computes all run results of SRS Table 4.3 that do not depend on overheating, including exact energy and the energy per hour and per minute.
- The caller advances simulated time as it likes; the results do not depend on how.
- It shows each machine's current state and held package, and how far each package has come.
- Heat and overheating (MOD-5, MOD-6), and with them the overheating counter, are not part of this change. Running the engine in real time, storing runs and any API or UI are not either.

## Capabilities

### New Capabilities

- `simulation-engine`: the model of the production line over simulated time and the results of a run.

### Modified Capabilities

None.

## Impact

- New package `simulation/engine/` in the backend, used by nothing yet. It reuses the machine, twin state and package colour types of `twin/`.
- New tests, among them the acceptance criteria AC-2 and AC-3.
- No new libraries, no change to the API, the UI, the database or ingestion.
