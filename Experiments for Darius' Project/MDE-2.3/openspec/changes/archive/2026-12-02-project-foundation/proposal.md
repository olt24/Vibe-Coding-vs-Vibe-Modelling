# Proposal

## Why

The project is still the MontiGem car-rental tutorial template, so none of the DTPS requirements of `material/SRS — Digital Twin of a Production Site.pdf` can be built on it. Build step 01 of `PLAN.md` turns it into the DTPS application skeleton in place, so that every later step adds to a clean, buildable DTPS project.

## What Changes

- **BREAKING**: Remove every car-rental model, GUI file, hand-written class, test, route and image, including the tutorial pictures. The car-rental application no longer exists afterwards.
- Add `models/Dtps.umlp` with the single-instance class `GlobalStats` (`healthScore`, `totalCo2Emissions`, `totalEnergyConsumption`), created by `DtpsServerApplication` at backend start with −1, 0 and 0.
- Add the shared `gui.common.NavContainer` and the seven pages of the "Routes" decision, each showing its heading: home dashboard, monitoring overview, machine flow, simulation overview, simulation comparison, scheduling overview, time planning.
- Open the application on the monitoring overview when the URL is empty, without any login.
- Apply the MontiGem theme in the global stylesheet and rename the application shell (`app.component.*`, `index.html` title) to DTPS.
- Set `guiCreateModels = []` and keep the Angular budget patch.
- Set up JUnit 5 for backend and frontend tests, with one test on the generated `DtpsMockTestSetup`.
- Replace the tutorial `README.md` with the DTPS build, test and start commands.
- Update `.gitlab-ci.yml` only if it names removed things.

## Capabilities

### New Capabilities

- `application-shell`: the DTPS UI as a whole: which views exist, how they are reached, which view opens first, access without login, look through the MontiGem theme.
- `domain-data`: how DTPS holds its domain data: in an embedded in-memory database, with system-generated identifiers, without personal data, including the single-instance global metrics.

### Modified Capabilities

None. The project has no specs yet.

## Impact

- Covers SRS requirements CON-1, CON-2, CON-4, CON-5, AS-3, GEN-1, SEC-1, DAT-1 and DAT-2, the last two only for the entities that exist after this step.
- Affected code: `models/`, `backend/src/`, `frontend/src/`, `frontend/config/`, `frontend/build.gradle`, `backend/build.gradle`, `README.md`.
- All generated artifacts change their names from `Carrental*` to `Dtps*`; stale `build/` directories must be cleaned.
- No new third-party dependencies. `gradle.properties` and its `mc_version` stay unchanged.
