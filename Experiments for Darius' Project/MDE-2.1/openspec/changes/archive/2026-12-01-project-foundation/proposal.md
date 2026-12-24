# Proposal

## Why

The repository is still the MontiGem car-rental tutorial. Every later step of `PLAN.md` (step 02 onwards) needs a DTPS skeleton with its own domain model, navigation and test setup, and no tutorial content or demo data.

## What Changes

- **BREAKING**: Remove every car-rental model, GUI file, hand-written class, test, route and image. The project is changed in place and keeps its Gradle layout, MontiGem plugins, `application.properties` structure and Angular budget patch.
- Add the domain model `models/Dtps.umlp` with the single-instance class `GlobalStats`, created at backend start with health score −1, CO2 total 0 and energy total 0.
- Add a shared navigation container and seven pages, each showing its heading and reachable from every view: home dashboard; Monitoring overview and machine flow; Simulation overview and comparison; Scheduling overview and time planning.
- Open the application on the monitoring overview, without login.
- Apply the MontiGem theme in the project's global stylesheet.
- Update `frontend/config` (app shell and page title) where it names or shows removed things; update `.gitlab-ci.yml` only if it names removed things.
- Register no create pages (`guiCreateModels = []`).
- Set up JUnit 5 for backend and frontend tests, including one test on the generated `DtpsMockTestSetup`.
- Replace the tutorial text in `README.md` with the DTPS build and start commands.

## Capabilities

### New Capabilities

- `app-shell`: How the web application is entered and navigated: start view, the seven views, navigation between them, access without login, and theming.
- `domain-data`: How DTPS holds its domain data: in memory for the lifetime of the backend, with system-generated identifiers, without personal data, starting with the global statistics.

### Modified Capabilities

None. There are no existing specs.

## Impact

- `models/`: `Carrental.umlp` replaced by `Dtps.umlp`; all generated names change from `Carrental*` to `Dtps*`.
- `backend/`: package `carrental` replaced by `dtps`; JUnit 5 platform enabled in `backend/build.gradle`.
- `frontend/`: all `.gui` files, Java hand-written code and tests replaced; `AppGemRouting.ts`, `frontend/config` and `frontend/build.gradle` updated.
- `README.md` rewritten; tutorial image `arch.png`, which only the README uses, removed.
- No new third-party dependencies. No change to `mc_version`.
- Requirements covered: CON-1, CON-2, CON-4, CON-5, AS-3, GEN-1, SEC-1, DAT-1, DAT-2 (the last two only as far as `GlobalStats`; later steps add the remaining entities).
