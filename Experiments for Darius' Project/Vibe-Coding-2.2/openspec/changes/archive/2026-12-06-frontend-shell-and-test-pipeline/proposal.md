# Proposal

## Why

The DTPS needs an Angular single-page application (CON-2) with a fixed set of views (GEN-1), plus a build that runs unit and browser tests from one `gradle build`. Every later UI step builds on this shell and pipeline.

## What Changes

- Add Gradle subproject `frontend/` (included in `settings.gradle`) with a hand-written Angular 17.3 standalone-component app (TypeScript 5.2.2, Material 17.3, RxJS 7.8, Zone.js 0.14, plotly.js-dist-min 2.18.1 with a hand-written type declaration, Font Awesome 4.7.0).
- Routes `/dashboard`, `/monitoring`, `/monitoring/flow`, `/simulation`, `/simulation/comparison`, `/scheduling`, `/scheduling/time-planning`; navigation bar on every view; empty and unknown paths redirect to `/monitoring`; unbuilt views show only their title; no login.
- node-gradle plugin 7.1.0 with downloaded Node 20.19.0; `package-lock.json` committed; `gradle :frontend:serve` on port 4200 proxying `/api` and `/ws` (WebSocket) to 8080.
- Karma/Jasmine unit tests (`:frontend:testUnit`) and Playwright browser tests (`:frontend:testApp`, backend jar on 8090 with `--dtps.mqtt.enabled=false`, `ng serve` on 4300), both part of `check`.
- `.gitlab-ci.yml` running `gradle build -x testApp`; `README.md` and `.gitignore` updated.

## Capabilities

### New Capabilities
- `frontend-shell`: the single-page application, its seven routes, navigation and redirects.
- `build-and-test-pipeline`: Gradle integration of the UI (serve, unit tests, browser tests) and the CI build.

### Modified Capabilities

## Impact

- New `frontend/` tree, `.gitlab-ci.yml`; changed `settings.gradle`, `README.md`, `.gitignore`.
- Backend code is unchanged. The unknown argument `--dtps.mqtt.enabled=false` is harmless to Spring Boot.
- Covers SRS: CON-2, GEN-1, DEP-1.
