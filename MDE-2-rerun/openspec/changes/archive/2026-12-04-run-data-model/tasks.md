## 1. Model

- [x] 1.1 Add `SimulationRun`, `SimulationParameters`, `MachineResult` and the two compositions to `models/Ftdt.umlp` (D1, D2)
- [x] 1.2 `gradle :backend:build -x test`; run the 63-byte schema check; inspect how the schema keeps the list attributes

## 2. Store

- [x] 2.1 Add the records `RunParameters`, `RunTotals`, `MachineTotals` and `ftdt.sim.RunStore.createRun` (D3–D6)
- [x] 2.2 Add `RunStore.finishRun` with its checks, writing each list once (D9)

## 3. Tests and verification

- [x] 3.1 Tests on the real database: new run, vector, multipliers, rejected input, finishing, two increasing IDs
- [x] 3.2 Restart test on one H2 file with a finished run and an 8760-entry series; move the shared backend start into a test helper (D8)
- [x] 3.3 A client that already read a running run sees its results after `finishRun` (D9)
- [x] 3.4 `gradle :backend:test` and `gradle build -x testApp` pass; the schema check prints nothing; no `deleteSimulationRun`, `deleteSimulationParameters` or `deleteMachineResult` call and no hand-written SQL in `backend/src` or `frontend/src` (D7)
- [x] 3.5 Set the old local database in `backend/data/` aside and check that the backend starts and creates the new schema
