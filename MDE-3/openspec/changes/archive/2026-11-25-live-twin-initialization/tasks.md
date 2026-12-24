# Tasks

## 1. Machine catalog

- [x] 1.1 Implement `ftdt.ingest.MachineCatalog` (`MachineType`, process-order machine list, `typeOf`, `signalsOf` per Table 3.1) with unit tests for order, types, signals and unknown machine; verify `gradle :backend:test` passes
- [x] 1.2 Add a test that reads `material/simple_process.csv` and asserts every catalog signal of a type occurs in M-1 for at least one machine of that type; verify the test passes

## 2. Twin initialisation

- [x] 2.1 Implement `ftdt.ingest.LiveTwinInitializer.ensureTwins()` (create missing, keep existing, delete duplicates and unknown names, log counts) and call it from `FtdtServerApplication.initEntities()`; verify the backend compiles
- [x] 2.2 Add tests with `FtdtMockTestSetup`: six twins with Table 3.1 initial values and correct types, idempotent second call, duplicate and unknown-name cleanup; verify `gradle :backend:test` passes
- [x] 2.3 Start the backend twice on the same H2 file and verify the log reports creation the first time and nothing created the second time

## 3. Start page

- [x] 3.1 Add the read-only twin list (machine name, state, timestamp, process order) to `Start.gui` with a JSweet-safe `Start` HWC helper; verify `gradle :frontend:sync_gui2java2ts` and `gradle build -x testApp` pass
- [x] 3.2 Add a SimulatedGUI test (`page.init()` called) asserting six rows in process order; verify `gradle :frontend:test` passes
- [x] 3.3 Verify in the browser that the Start page lists the six machines after two consecutive backend starts, and re-run the standing schema check (prints nothing)

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`, then `/openspec-verify-change` and `/openspec-archive-change`.
