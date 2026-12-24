# Tasks

## 1. Model tables

- [x] 1.1 Implement `PackageColour`, `TwinState`, `Package`, `SharedRandom` and `MachineModel` (the six state machines of Table 4.2 and edges E1–E6 of Table 4.1); verify unit tests: state counts per machine (5, 8, 4, 15, 4, 4), initial states, durations, exits and the six edges against the SRS

## 2. Engine

- [x] 2.1 Implement `SimulationEngine` (creation, timers, transfers, "when" exits, ordering, energy, completion, `finish()`, accessors); verify tests: AS-2 (Running 5.28 s, m = 2.0 halves it), transfer happens in the same instant, first matching exit wins, held packages, same-instant order
- [x] 2.2 Add the acceptance tests AC-2 (T = 5, g = 5) and AC-3 (T = 10, g = 3) without pacing; verify generated, completed, lead time 173.28 s, per-machine and total energy within 5 %, processed steps 1, 1, 1, 2, 1, 1
- [x] 2.3 Add tests for the seed (two runs, identical colours; different seeds differ), `finish()` (nothing changes afterwards), blocked creation and a 24 h run (fast, deterministic); verify they pass

## 3. Integration checks

- [x] 3.1 Run `gradle build -x testApp` and the standing greps (no carrental, no jdbc under `ftdt/sim`, `@Erased` on every new class, no streams/`List.of`); verify build passes and greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
