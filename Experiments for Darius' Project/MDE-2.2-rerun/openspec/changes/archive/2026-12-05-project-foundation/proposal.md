# Proposal

## Why

The repository still holds the MontiGem car-rental tutorial. DTPS (`material/SRS — Digital Twin of a Production Site.pdf`) needs an application skeleton in its place before any functional step of `PLAN.md` can start.

## What Changes

- **BREAKING**: remove every car-rental model, GUI file, hand-written class, test, route and image; the tutorial README and its architecture picture go with them.
- New domain model `models/Dtps.umlp` with the single-instance class `GlobalStats`, created at backend start with health score −1 and both totals 0.
- Shared navigation and seven empty pages with headings: home dashboard, Monitoring (overview, machine flow), Simulation (overview, comparison), Scheduling (overview, time planning). The empty URL opens the monitoring overview.
- DTPS application frame (title, header, MontiGem theme in the global stylesheet), no login.
- `guiCreateModels = []`; the Angular budget patch stays.
- JUnit 5 for backend and frontend tests, including one test on `DtpsMockTestSetup`.
- `README.md` documents how to build, test and start DTPS.

## Capabilities

### New Capabilities
- `application-shell`: how the DTPS UI is entered and navigated: areas and views, start view, access without login, theming.
- `global-statistics`: the single instance of the global metrics, its initial values, identity and in-memory lifetime.

### Modified Capabilities

None; the project has no specs yet.

## Impact

- `models/`, `backend/src`, `backend/build.gradle`, `frontend/src`, `frontend/config`, `frontend/build.gradle`, `README.md`, `arch.png`.
- No new third-party dependency beyond the JUnit platform already used by the frontend.
- `.gitlab-ci.yml` names nothing that is removed and stays unchanged.
- Covers CON-1, CON-2, CON-4, CON-5, AS-3, GEN-1, SEC-1, DAT-1, DAT-2 (the parts that apply to the skeleton).
