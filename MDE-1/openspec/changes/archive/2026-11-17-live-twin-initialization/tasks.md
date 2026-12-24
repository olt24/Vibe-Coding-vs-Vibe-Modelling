# Tasks

## 1. Machine catalog

- [x] 1.1 Add `ftdt.ingest.MachineCatalog` (+ `MachineType`) with names in process order, type lookup, `isKnownMachine` and the Table 3.1 signal names per type, and `MachineCatalogTest` (process order, every type mapping, unknown machine, `isExecuting` for all types, `command` only for SortingLine); verify `gradle :backend:test` passes

## 2. Twin initialisation

- [x] 2.1 Add `ftdt.service.LiveTwinInitializer.initialize()` using the generated builders/manager and call it from `FtdtServerApplication.initEntities()`; verify `gradle :backend:build -x test` compiles
- [x] 2.2 Add `LiveTwinInitializerTest` on `FtdtMockTestSetup`: six twins in the backend context, one per machine name, correct type per machine, Table 3.1 initial values, running `initialize()` twice keeps six, an injected duplicate `HighBay01` twin is removed; verify `gradle :backend:test` passes
- [x] 2.3 Run the 63-byte schema check on `Ftdt.sql` (model is unchanged) and verify it prints nothing

## 3. Start page

- [x] 3.1 Show the six twins read-only on `Start` (page parameters, HWC `Start.getTwinRows()`, iterate in its own column), run `gradle :frontend:sync_gui2java2ts`, and verify with a SimulatedGUI test (`page.init()` called) that six rows appear in process order
- [x] 3.2 Verify with `gradle build -x testApp`, and by starting the backend twice on the same H2 file, that the log/data show six twins both times; document the result in the task notes

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer`, verify, and archive the change.
