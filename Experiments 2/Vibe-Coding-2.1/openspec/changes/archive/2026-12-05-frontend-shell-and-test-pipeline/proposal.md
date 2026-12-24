# Proposal

## Why

DTPS has a backend base but no user interface and no way to test one. All later monitoring, simulation and scheduling views need an Angular application with its navigation, and a build that runs frontend and browser tests.

## What Changes

- New Gradle subproject `frontend/`: a hand-written Angular 17.3 single-page application in TypeScript 5.2.2 with Angular Material, RxJS, Zone.js, Plotly and Font Awesome in the fixed versions; Node is downloaded by Gradle.
- Seven views with a navigation bar on each: home dashboard, and two views each for Monitoring, Simulation and Scheduling. The application opens on the monitoring overview. Views show only their title for now. No login screen.
- `gradle :frontend:serve` starts the UI on port 4200 and forwards `/api` and `/ws` to the backend on port 8080.
- `gradle build` also builds the UI and runs Karma/Jasmine unit tests (`:frontend:testUnit`) and Playwright browser tests (`:frontend:testApp`).
- `.gitlab-ci.yml` runs `gradle build -x testApp` on a Gradle 8 / JDK 21 image.
- `README.md` and `.gitignore` are updated.

## Capabilities

### New Capabilities
- `web-ui-shell`: the single-page application's views, navigation, entry point, open access and connection to the backend.
- `test-pipeline`: how UI and backend are built, started and tested with Gradle and in CI.

### Modified Capabilities

None. The requirements of `backend-platform` and `global-stats` are unchanged.

## Impact

- Build: `settings.gradle` includes `frontend`; new `frontend/build.gradle`; new `.gitlab-ci.yml`.
- `gradle build` now needs network access for Node, npm packages and test browsers on first use, and takes longer.
- No backend code changes; no API changes.
- Covers SRS CON-2, GEN-1 and DEP-1 (UI part).
