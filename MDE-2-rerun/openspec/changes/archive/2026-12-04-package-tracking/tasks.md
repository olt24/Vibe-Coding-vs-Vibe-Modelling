## 1. Model and backend

- [x] 1.1 Add `SimPackage` to `models/Ftdt.umlp`; backend build and 63-byte schema check
- [x] 1.2 `ftdt.sim.PackageMirror`, driven by `RunController`; clean-up at start of a run and of the backend (D1, D2)

## 2. UI

- [x] 2.1 Page `PackageTracking` with navigation entry (D3, D6)
- [x] 2.2 Markers in `LineMachineBox`, legend in `LineSchematic`, packages handed in by `Monitoring` (D4, D5); `gui2java2ts` sync

## 3. Tests and verification

- [x] 3.1 Backend tests with the fake clock: 100 of 150 with the highest IDs, values and progress, completed packages, clean-up at the next run and at start-up
- [x] 3.2 SimulatedGUI tests: a package row and a legend entry appear with a package, markers, statistics, no run
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 Set the old local database aside; in a real browser watch table, legend and markers follow a run, also at high speed
