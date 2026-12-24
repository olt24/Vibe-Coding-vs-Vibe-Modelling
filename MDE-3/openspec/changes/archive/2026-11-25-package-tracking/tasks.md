# Tasks

## 1. Model

- [x] 1.1 Add `SimPackage` to `models/Ftdt.umlp`, run `gradle :backend:build -x test` and the 63-byte schema check; read the generated builder and manager API and record it in `design.md`; verify the build passes, the check prints nothing and the API is recorded

## 2. Backend mirror

- [x] 2.1 Add `SimulationEngine.holderOf` and the `PackageMirror` interface with the production `SimPackageMirror` (window of the newest 100, create, change-only update, delete older, clear); verify mock tests: 150 packages give exactly 100 objects with the highest IDs, progress 0/17/33/50/67/83 for packages in the line, completed shows 100 and HighBay01, unchanged packages cause no writes, clear removes all
- [x] 2.2 Let `RunController` drive the mirror (clear and sync at start, sync with the 250 ms status step, final sync at the end, clear at reset, failures logged and ignored); verify tests with the fake clock: objects exist after a start, follow the run, an earlier run's objects are gone after a new start, a failing mirror does not stop the run, a run at speed 500 over many packages stays fast

## 3. Helper and page

- [x] 3.1 Implement `PackageRules` (colour text, progress text, newest-first rows, machine lookup, legend lines) with JVM tests; verify the tests cover ordering, texts and the lookup without a package
- [x] 3.2 Create the `PackageTracking` page (`.gui`, `.scss`, HWC) and its navigation entry; sync the GUI; add page tests (row after a package appears, hint without a run, statistics, singleton passed to `NavContainer`); verify the sync succeeds and the tests pass

## 4. Schematic

- [x] 4.1 Extend `MachineBox` and `LineSchematic` with markers and the legend and let `Monitoring` load and pass `List<SimPackage>` while a run is active; sync the GUI; add tests (marker and legend entry for a held package, none without a run, completed packages not shown, existing `Monitoring` and `MachineBox` tests still pass); verify the sync succeeds and the tests pass

## 5. Browser check

- [x] 5.1 Start backend and frontend (junction guard first), start a run from the Simulation page and look at the Package tracking page and the Monitoring schematic while it runs; verify the table rows, the legend and the markers follow the packages, the hint shows without a run, and the database has no more than 100 package objects

## 6. Integration checks

- [x] 6.1 Run `gradle build -x testApp`, check `frontend/src` is intact, the schema check and the standing greps; verify the build passes and the greps are clean

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
