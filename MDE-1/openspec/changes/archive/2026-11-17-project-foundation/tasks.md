# Tasks

## 1. Domain model

- [x] 1.1 Create `models/Ftdt.umlp` (enums, `MachineData`, five abstract type classes, ten `...Twin`/`...Snapshot` classes, `ActivitySample`) and delete `models/Carrental.umlp`; verify with `gradle :backend:build -x test` that the generator produces `FtdtManager`, the ten twin/snapshot classes and `ActivitySample` under `backend/build/umlp2java`
- [x] 1.2 Run the 63-byte schema check of the `umlp-database-schema` skill on `backend/build/umlp2java/resources/Ftdt.sql` and verify it prints nothing

## 2. Backend skeleton and configuration

- [x] 2.1 Replace `backend/src/main/java/carrental` by `ftdt.FtdtServerApplication` (`scanBasePackages = "ftdt.service"`) and verify `gradle :backend:build -x test` compiles with no `carrental` package left
- [x] 2.2 Add `ftdt.sim.SimConstants` with the Table 1.3 constants (checked against `material/SRS — Fischertechnik Production Line Digital Twin.pdf`) and a plain JUnit test asserting every name and value
- [x] 2.3 Rewrite `backend/src/main/resources/database.properties` to read `jdbc_driver`, `database_url`, `user`, `password` from the environment with the H2 file default, add `data/` to `.gitignore`, and verify `gradle :backend:bootRun` starts on a clean `data/` and the log shows schema creation
- [x] 2.4 Add the `slow` tag handling (`-PincludeSlow=true`) to the Gradle test configuration and verify with a tagged dummy test that it is skipped by default and runs with the flag, then remove the dummy test

## 3. Frontend skeleton

- [x] 3.1 Remove `Car*`, `Customer*` and `SimpleCarList` GUI models, their frontend Java, `CustomerOverviewGUITest`, all `SOL start/end` comments and the redirect to `gui/SimpleCarList` in `AppGemRouting.ts`; set `guiCreateModels = []` in `frontend/build.gradle`
- [x] 3.2 Reduce `Start` to the text "FT-DT" inside `NavContainer`; verify `gradle :frontend:sync_gui2java2ts` succeeds and `gradle :frontend:runApp` shows the page

## 4. Project rules

- [x] 4.1 Write the standing rules, Table 1.2 (machine table in process order) and Table 1.3 constants into `openspec/config.yaml` `context:` and the "Project Context" section of `AGENTS.md`; verify `openspec context --json` still resolves and the YAML parses
- [x] 4.2 Final checks: `gradle build -x testApp` passes, `grep -ri carrental backend/src frontend/src models` finds nothing, `grep -rniE "jdbc|prepareStatement|createStatement" backend/src/main/java` finds nothing

## Workflow follow-up

- Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code, then verify and archive the change (PLAN.md workflow).
