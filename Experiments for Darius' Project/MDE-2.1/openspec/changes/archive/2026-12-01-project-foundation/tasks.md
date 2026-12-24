# Tasks

## 1. Replace the template with the DTPS model and backend

- [x] 1.1 Delete the car-rental model, backend sources, `.gui` files, frontend HWC, tests, tutorial images under `frontend/config/src/assets/images` and `arch.png`; verify with `git status` that only template files are removed
- [x] 1.2 Create `models/Dtps.umlp` with `GlobalStats` (`int healthScore`, `double totalCo2Emissions`, `double totalEnergyConsumption`, units as comments); verify the build generates the `Dtps*` classes
- [x] 1.3 Create `backend/src/main/java/dtps/DtpsServerApplication.java` that creates one `GlobalStats` with −1, 0, 0 after `super.init()`; verify it compiles and the started backend logs no error from DTPS code (the DevTools trace the unchanged template also logs is the one exception, see design.md Risks)
- [x] 1.4 Enable the JUnit 5 platform in `backend/build.gradle` and add a backend test for the no-login and in-memory H2 configuration (initial values are covered by 2.4); verify the backend test report lists it as passed

## 2. Frontend shell

- [x] 2.1 Add `gui.common.NavContainer` with Home and the three areas, and the seven pages of the "Routes" decision, each with its heading; verify `gradle :frontend:sync_gui2java2ts` succeeds
- [x] 2.2 Redirect the empty path to `gui/monitoring/MonitoringOverview` in `AppGemRouting.ts` and set `guiCreateModels = []`, keeping the budget patch; verify the generated routes contain all seven pages
- [x] 2.3 Update `frontend/config`: DTPS client manager and observer in `app.component.ts`, no logo in `app.component.html`, title "DTPS" and no logo favicon in `index.html`, new `src/styles.scss` with the MontiGem theme; verify the files under `frontend/build/app/src` are the project's versions
- [x] 2.4 Add one `DtpsMockTestSetup` test in `frontend/src/test/java` with one client that creates `GlobalStats` through the server application, loads it, and asserts a single instance, its identifier and values; verify the frontend test report lists it as passed

## 3. Documentation

- [x] 3.1 Rewrite `README.md` with prerequisites, build and test command, and backend and frontend start commands; verify each documented command runs as written
- [x] 3.2 Fill the editable "Project Context" section of `AGENTS.md` with the DTPS source of truth, layout and commands; verify the managed toolbox section is unchanged
- [x] 3.3 Check `.gitlab-ci.yml` for removed names and update it only if it has any; verify by search

## 4. Integration checks

- [x] 4.1 Verify a clean `gradle build -x testApp` passes (through quiet-gradle)
- [x] 4.2 Verify `gradle :backend:run` and `gradle :frontend:runApp` start, `http://localhost:4200` shows the monitoring overview without login, and all seven views are reachable from every view
- [x] 4.3 Verify a case-insensitive search for "carrental" in `models`, `backend/src`, `frontend/src` and `frontend/config` finds nothing

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
