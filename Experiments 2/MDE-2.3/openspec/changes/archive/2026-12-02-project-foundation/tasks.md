# Tasks

## 1. Remove the car-rental template

- [x] 1.1 Delete `models/Carrental.umlp`, `backend/src/main/java/carrental`, all car-rental `.gui` files, frontend HWC, the GUI test and `frontend/config/src/assets/images`; run `gradle clean`; verify with `git status` that only tutorial files were removed

## 2. Domain model and backend

- [x] 2.1 Create `models/Dtps.umlp` with `GlobalStats`; verify the build generates `DtpsManager` and `GlobalStats`
- [x] 2.2 Add `dtps.DtpsServerApplication` and `dtps.GlobalStatsInitializer` as designed; verify the backend compiles and `gradle :backend:run` starts
- [x] 2.3 Declare JUnit 5 in `backend/build.gradle` and add the configuration test (no-login mode, in-memory H2); verify `gradle :backend:test` runs and passes it

## 3. UI shell and views

- [x] 3.1 Add `gui.common.NavContainer` with heading, navigation and co-located styling; verify the GUI sync accepts it
- [x] 3.2 Add the seven heading pages and redirect the empty path to the monitoring overview in `AppGemRouting.ts`; set `guiCreateModels = []` and keep the budget patch; verify `gradle :frontend:sync_gui2java2ts` succeeds and generates all seven routes
- [x] 3.3 Replace `app.component.*`, `index.html` and add the global `styles.scss` with the MontiGem theme; verify the Angular app builds

## 4. Tests and documentation

- [x] 4.1 Add the `DtpsMockTestSetup` test for the single synchronised `GlobalStats`; verify `gradle :frontend:test` runs and passes it
- [x] 4.2 Rewrite `README.md` with the DTPS build, test and start commands; verify each documented command runs as written

## 5. Integration checks

- [x] 5.1 Verify `python .agents/skills/quiet-gradle/scripts/quiet-gradle.py build -x testApp` passes
- [x] 5.2 Start backend and frontend; verify in a browser that `http://localhost:4200` shows the monitoring overview without login and that all seven views are reachable from every view
- [x] 5.3 Verify that searching `models`, `backend/src`, `frontend/src` and `frontend/config` for "carrental" (ignoring case) finds nothing

## Workflow follow-up

- Verify the change with `openspec-verify-change`.
- Archive the change with `openspec-archive-change`.
