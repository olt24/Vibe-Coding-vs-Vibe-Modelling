## 1. Model and storage

- [x] 1.1 Add `energySeriesMinutes` to `models/Ftdt.umlp`, `RunTotals`, `RunStore` and `SimulationRunDbObserver` (D4); extend the store, restart and client sync tests
- [x] 1.2 Backend build and 63-byte schema check

## 2. Results

- [x] 2.1 Energy history in `SimulationEngine` with the hourly and minute series (D3, D5)
- [x] 2.2 `ftdt.sim.RunResults` with every value of Table 4.3 and `totals()` (D1, D2)

## 3. Tests and verification

- [x] 3.1 Series tests: short, long, stopped inside a minute, independent of pacing
- [x] 3.2 Table 4.3 tests for AC-2 to AC-6, stopped run, no completed package; storing the results of a simulated run
- [x] 3.3 `gradle :backend:test` and `gradle build -x testApp` pass
- [x] 3.4 Set the old local database aside and check that the backend starts with the new schema
