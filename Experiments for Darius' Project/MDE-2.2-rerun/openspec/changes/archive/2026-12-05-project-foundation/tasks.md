# Tasks

## 1. Remove the car-rental template

- [x] 1.1 Delete the car-rental model, backend HWC, GUI files, frontend HWC, GUI test, all images under `frontend/config/src/assets/images` and `arch.png`; verify `git status` shows them deleted

## 2. Domain model and backend

- [x] 2.1 Create `models/Dtps.umlp` with class `GlobalStats` (`healthScore`, `totalCo2Emissions`, `totalEnergyConsumption`); verify the backend generates and compiles
- [x] 2.2 Create `backend/src/main/java/dtps/DtpsServerApplication.java` with the idempotent `GlobalStats` initialiser (−1, 0, 0); verify by the tests of 2.3 and 4.3
- [x] 2.3 Enable JUnit 5 in `backend/build.gradle` and add a configuration test for no-login and in-memory H2; verify the test appears as passed in the backend test report

## 3. User interface

- [x] 3.1 Create `gui.common.NavContainer` with links to all seven views; verify GUI sync succeeds
- [x] 3.2 Create the seven pages with headings, each wrapped in `NavContainer`; verify GUI sync succeeds
- [x] 3.3 Point the empty path to the monitoring overview in `AppGemRouting.ts`; verify the root URL opens it in the running UI
- [x] 3.4 Replace `app.component.*` and `index.html` with the DTPS frame and add the themed `frontend/config/src/styles.scss`; verify the Angular build succeeds within the budgets

## 4. Frontend build and tests

- [x] 4.1 Set `guiCreateModels = []` in `frontend/build.gradle`, keeping the Angular budget patch; verify the build succeeds
- [x] 4.2 Keep JUnit 5 configured for frontend tests; verify the frontend test task runs the new test
- [x] 4.3 Add one `DtpsMockTestSetup` test (single instance with initial values, identifier and values on a client, start page initialises); verify it passes

## 5. Documentation and integration

- [x] 5.1 Rewrite `README.md` with the DTPS build, test and start commands; verify the commands run as written
- [x] 5.2 Verify `gradle build -x testApp` passes after `gradle clean`
- [x] 5.3 Verify `gradle :backend:run` and `gradle :frontend:runApp` start, `http://localhost:4200` shows the monitoring overview without login, and all seven views are reachable from every view
- [x] 5.4 Verify a case-insensitive search for "carrental" in `models`, `backend/src`, `frontend/src` and `frontend/config` finds nothing

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
