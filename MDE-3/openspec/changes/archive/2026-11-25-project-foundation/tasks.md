# Tasks

## 1. Domain model

- [x] 1.1 Create `models/Ftdt.umlp` per the spec (enums, `MachineData`, five abstract data classes, ten concrete twin/snapshot classes, `ActivitySample`) and delete `models/Carrental.umlp`; verify `gradle :backend:build -x test` generates `FtdtManager` and `FtdtServerApplicationTOP`
- [x] 1.2 Run the 63-byte schema check of the `umlp-database-schema` skill on `backend/build/umlp2java/resources/Ftdt.sql`; verify it prints nothing

## 2. Backend

- [x] 2.1 Create `ftdt.FtdtServerApplication` (`scanBasePackages` → `ftdt.service`, empty `initEntities()`), delete `backend/src/main/java/carrental`; verify the backend compiles
- [x] 2.2 Configure `database.properties` for environment variables with H2 file default and add `data/` to `.gitignore`; verify `gradle :backend:bootRun` creates `data/ftdt` and logs schema creation
- [x] 2.3 Add the `slow` tag exclusion unless `-PincludeSlow=true` to backend and frontend `test` blocks; verify with a throwaway tagged test (removed afterwards) that it runs only with the property
- [x] 2.4 Create `ftdt.sim.SimConstants` (Table 1.3 constants, `MACHINES` in process order) with a unit test asserting every value and the order; verify `gradle :backend:test` passes

## 3. Frontend

- [x] 3.1 Delete `Car*.gui`, `Customer*.gui`, `SimpleCarList.gui`, their Java HWC and `CustomerOverviewGUITest`; set `guiCreateModels = []`; remove `SOL` comments and the `SimpleCarList` redirect in `AppGemRouting.ts`
- [x] 3.2 Reduce `NavContainer` to a "Home" entry and `Start` to "FT-DT" inside `NavContainer`; update `frontend/config/src/app/app.component.ts` and `index.html` to the Ftdt names and title; verify `gradle :frontend:sync_gui2java2ts` succeeds
- [x] 3.3 Verify `gradle build -x testApp` passes and `gradle :frontend:runApp` shows the FT-DT start page

## 4. Project rules and final checks

- [x] 4.1 Write the standing rules, Table 1.2 and Table 1.3 into `openspec/config.yaml` `context:` and the "Project Context" section of `AGENTS.md`; verify `openspec context --json` still works and both files contain the rules
- [x] 4.2 Run the Done-when greps: `grep -ri carrental backend/src frontend/src frontend/config/src models` and `grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java` print nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer`, `implementation-reviewer` over the changed code, then `/openspec-verify-change` and `/openspec-archive-change`.
