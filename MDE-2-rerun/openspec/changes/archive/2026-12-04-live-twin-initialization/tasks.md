# Tasks

## 1. Machine catalog

- [x] 1.1 Add `ftdt/ingest/MachineCatalog.java` with the machine types, process order and signal names of Table 3.1, plus unit tests for order, types, unknown names, per-type signal sets and that every signal in a machine's set occurs for that machine in M-1; verify `gradle :backend:test` passes

## 2. Twin initialisation

- [x] 2.1 Implement the idempotent initialisation in `FtdtServerApplication.initEntities()` through the generated builders; add tests using `FtdtMockTestSetup` for six twins with initial values and one per machine name, second run keeping IDs and values, one missing twin, and duplicate, wrong-type and unknown-name twins; verify they pass
- [x] 2.2 Add `backend/src/test/resources/database.properties` (in-memory H2) and a test of the initialisation against the SQL test setup; verify it passes and leaves `backend/data` untouched
- [x] 2.3 Note the test database in the project context of `AGENTS.md` and `openspec/config.yaml`; verify `openspec context --json` succeeds

## 3. Start page list

- [x] 3.1 Add the five twin lists and the rows to `Start.gui` and the HWC `gui/Start.java` with the ordering and formatting helpers; verify `gradle :frontend:sync_gui2java2ts` succeeds
- [x] 3.2 Extend the GUI test: six rows in process order with state and timestamp text, and a backend state change reaching the client; verify `gradle :frontend:test` passes

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`; verify success
- [x] 4.2 Run the 63-byte schema check on `Ftdt.sql`; verify it prints nothing
- [x] 4.3 Start backend and frontend twice on the same H2 file; verify the start page shows the same six twins both times
- [x] 4.4 Verify the SEC-2 search `grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java` finds nothing

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
