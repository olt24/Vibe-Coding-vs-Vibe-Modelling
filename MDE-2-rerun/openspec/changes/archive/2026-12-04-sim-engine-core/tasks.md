## 1. Model and randomness

- [x] 1.1 `ftdt.sim.MachineModel` with the states of Table 4.2 and the edges of Table 4.1 (D1)
- [x] 1.2 `ftdt.sim.SharedRandom` with `FTDT_RANDOM_SEED` (D7)

## 2. Engine

- [x] 2.1 `ftdt.sim.Package` and `ftdt.sim.SimulationEngine` with timers, creation, transfers and "when" exits in the order of D3, ending per D2
- [x] 2.2 Energy, processed steps, colour counts and the read-only accessors (D5, D8)

## 3. Tests and verification

- [x] 3.1 Model tests: state tables, initial states, durations, `Idle3` exit order, `SortingLine01` 5.28 s
- [x] 3.2 Engine tests: AC-2, AC-3, blocked creation, end of run, early finish, pacing independence, twin states
- [x] 3.3 Seed tests: same seed gives the same colours; unset and invalid settings
- [x] 3.4 `gradle :backend:test` and `gradle build -x testApp` pass
