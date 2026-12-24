# Tasks

## 1. Model and backend

- [x] 1.1 Add `SimPackage` to `models/Ftdt.umlp`; run `gradle :backend:build -x test` and the 63-byte schema check on `Ftdt.sql`. Verify: the build passes and the check prints nothing.
- [x] 1.2 Create `PackageSnapshot`, `RunSession.packageSnapshots()`, the sink methods and mirror in `SingletonRunStatusSink`, the controller calls and the start-up clean-up. Verify: `gradle :backend:compileJava` passes.
- [x] 1.3 Write `PackageSnapshotTest` and `PackageMirrorTest` (D7). Verify: they pass, including exactly 100 `SimPackage` objects with the highest ids after more than 150 packages.

## 2. Frontend

- [x] 2.1 Create `PackageTracking.gui/.java/.scss` and use it on `Simulation` (new `simPackages` page parameter); sync. Verify: the sync passes.
- [x] 2.2 Extend `LineSchematic` (markers per colour, legend beside it, new parameters) and `Monitoring` (parameters `simPackages`, run state); `.scss` colours; sync. Verify: `gradle build -x testApp` passes without transpiler errors (back up the `.gui` files outside the tree first).
- [x] 2.3 Write the frontend tests (D7): helpers and SimulatedGUI (row and legend entry after a package appears, no markers or rows without a run); adapt the existing tests to the new parameters. Verify: `gradle :frontend:test` passes and a deliberately broken helper makes a test fail.

## 3. Browser check

- [x] 3.1 Delete the development database, start the backend, then the frontend alone, and with puppeteer run several simulated hours at a high speed multiplier: the table, the legend and the markers follow the packages on Simulation and Monitoring; the backend log has no errors and the load is acceptable. Verify: script output and screenshots; defects fixed and tests extended.
- [x] 3.2 Stop only the processes started for the check. Verify: ports 4200 and 8081 free and all `.gui` files present.

## 4. Wrap-up

- [x] 4.1 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code and fix findings. Verify: no open findings, or open ones recorded with reason.
- [x] 4.2 Run `gradle build -x testApp` and the schema check again. Verify: the build passes and the check prints nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
