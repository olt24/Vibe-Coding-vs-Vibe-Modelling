# Tasks

## 1. Domain model and backend

- [x] 1.1 Replace `models/Carrental.umlp` by `models/Ftdt.umlp` with the enums, `MachineData` hierarchy (five type classes, five twins, five snapshots) and `ActivitySample`; verify `gradle :backend:build -x test` passes after 1.2
- [x] 1.2 Delete `backend/src/main/java/carrental` and add `ftdt/FtdtServerApplication.java` (`scanBasePackages` with `ftdt.service`, inherited from the TOP class); verify the backend compiles
- [x] 1.3 Add `ftdt/sim/SimConstants.java` with the Table 1.3 constants and a unit test asserting every value; verify the test passes
- [x] 1.4 Add a test using `FtdtMockTestSetup` asserting the initial values of all five twin types, one snapshot and an activity sample; verify it passes
- [x] 1.5 Run the 63-byte schema check on `backend/build/umlp2java/resources/Ftdt.sql`; verify it prints nothing

## 2. Frontend

- [x] 2.1 Remove the car and customer pages, `SimpleCarList.gui`, their HWC, `CustomerOverviewGUITest`, and set `guiCreateModels` to `[]`; verify no file of the tutorial remains under `frontend/src`
- [x] 2.2 Reduce `Start.gui` to "FT-DT" inside `NavContainer`, reduce `NavContainer` to the start entry, remove the second redirect in `AppGemRouting.ts` and all `SOL` comments; verify a search for `SOL start|SOL end` in `frontend/src` finds nothing
- [x] 2.3 Repoint `frontend/config/src/app/app.component.ts` to the `Ftdt` classes and set the title in `index.html` to "FT-DT"; add a SimulatedGUI test that the start page shows "FT-DT"; verify `gradle :frontend:test` passes

## 3. Configuration and test infrastructure

- [x] 3.1 Rewrite `database.properties` with the local H2 file defaults without credentials and add `data/` to `.gitignore`; verify `git check-ignore backend/data/ftdt.mv.db` matches
- [x] 3.2 Exclude the JUnit tag `slow` unless `-PincludeSlow=true` in both modules; verify with a temporary tagged test that it is skipped by default and runs with the property, then remove it

## 4. Project rules

- [x] 4.1 Write the standing rules, machine table, constants and the `db_user` note into `openspec/config.yaml` `context:` and the "Project Context" section of `AGENTS.md`; verify `openspec context --json` succeeds and the six machine names and ten constant names appear in both files

## 5. Integration checks

- [x] 5.1 Run `gradle clean` and `gradle build -x testApp`; verify success
- [x] 5.2 Start `gradle :backend:bootRun` without an existing database; verify the log shows schema creation, `backend/data/ftdt.mv.db` exists, a restart skips schema creation, and a `database_url` override is honoured
- [x] 5.3 Start `gradle :frontend:runApp` against the running backend; verify the start page shows "FT-DT" without login
- [x] 5.4 Verify `grep -ri carrental backend/src frontend/src models` and `grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java` find nothing

## Workflow follow-up

- Run the MontiGem reviewers (`backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer`) after apply.
- Run `/openspec-verify-change`, then `/openspec-archive-change`.
