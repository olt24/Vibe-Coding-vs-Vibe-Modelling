# Proposal

## Why

Simulation runs, their analysis and the suggestions all rest on one model of the line (SRS chapter 4). This change builds that model as an engine that can be tested on its own against the expected values of SRS chapter 7, before anything runs it, stores it or shows it (PLAN.md step 09).

## What Changes

- Add a simulation engine to the backend: the six state machines of Table 4.2, the transfer edges of Table 4.1, package creation and completion, and each machine's power and energy. It takes the simulated duration T, the package interval g, a power multiplier per machine and a random generator, and is advanced to any simulated time or ended early.
- Provide the run results of Table 4.3 from it.
- Expose what later views need: each machine's state, its Table 4.2 state name, the package it holds, and each package's place on the path.

Out of scope: heat and overheating (step 10), so the overheating counts are 0 for now; real-time pacing and the speed multiplier s, storage, the API and checking parameter ranges (step 11); any user interface. Nothing a user can see changes.

## Capabilities

### New Capabilities

- `simulation-model`: how the simulated line behaves over simulated time.
- `run-results`: the results of a run and how each is computed.

### Modified Capabilities

None.

## Impact

- Code: a new package `simulation/engine` in the backend, in plain Java, and its tests. No existing behaviour, API, dependency or table changes.
- Covers: MOD-1, MOD-2, MOD-3, MOD-4, MOD-7, MOD-8, MOD-9, MOD-10, AS-2, AC-2, AC-3.
