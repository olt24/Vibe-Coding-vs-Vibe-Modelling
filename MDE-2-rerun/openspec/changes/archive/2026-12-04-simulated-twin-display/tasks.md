# Tasks

## 1. Model and backend

- [x] 1.1 Add `SimulatedTwin` and `ActivitySample.simulated` to `models/Ftdt.umlp`; backend build and 63-byte schema check
- [x] 1.2 `ftdt.sim.TwinMirror`, driven by `RunController`; start-up initialisation in `FtdtServerApplication` (D1, D2, D6)
- [x] 1.3 `LiveTwinSync` leaves simulated samples alone

## 2. UI

- [x] 2.1 Monitoring page: source label, cards, charts and schematic follow the simulation during a run (D4); `gui2java2ts` sync
- [x] 2.2 Details in "live" and "simulation" blocks (D5)

## 3. Tests and verification

- [x] 3.1 Backend tests with the fake clock: six twins at start-up, following the run, overheating, overload of heat level 21, reset at the next run, simulated samples (60, apart from live ones)
- [x] 3.2 SimulatedGUI tests: label toggles with `runActive`, cards, schematic, chart and details follow the simulated twins and return to the live ones
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 Set the old local database aside; in a real browser compare label, cards and schematic colours during and after a run while the replay feeds the live twins
- [x] 3.5 Record in PLAN.md how overload behaves with MOD-6 (D3)
