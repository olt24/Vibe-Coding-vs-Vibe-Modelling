# Proposal

## Why

The backend base exists but there is no UI, and no automated pipeline that tests it. Every later UI step needs an Angular app with routing and navigation, a one-command dev server that talks to the backend, and a test pipeline (unit, browser, CI) wired into `gradle build`.

## What Changes

- Add Gradle subproject `frontend/` (included from `settings.gradle`) with a hand-written Angular 17.3 standalone-component SPA in TypeScript 5.2.2, using Angular Material, RxJS, Zone.js, Plotly (`plotly.js-dist-min` 2.18.1 with a hand-written type declaration) and Font Awesome 4.7.0 at the fixed versions.
- Add routes `/dashboard`, `/monitoring`, `/monitoring/flow`, `/simulation`, `/simulation/comparison`, `/scheduling`, `/scheduling/time-planning`, a navigation bar on every view, and redirects of the empty and unknown paths to `/monitoring`. Unbuilt views show only their title. No login screen.
- `gradle :frontend:serve` starts the UI on port 4200 with a proxy of `/api` and `/ws` (WebSocket) to port 8080. Node 20.19.0 is downloaded by Gradle (node-gradle plugin 7.1.0).
- Add `:frontend:testUnit` (Karma/Jasmine, headless Chrome through Puppeteer) and `:frontend:testApp` (Playwright, Chromium, ports 8090 and 4300, backend started with MQTT disabled); both run under `check`.
- Add `.gitlab-ci.yml` running `gradle build -x testApp`.
- Update `README.md`.

## Capabilities

### New Capabilities
- `ui-navigation`: the application's routes, the navigation bar reaching all views, default redirects and the proxying of API and WebSocket requests during development.
- `build-and-test-pipeline`: the builds and automated tests of backend and UI under one `gradle build`, the CI build, and the exclusion of browser tests from it.

### Modified Capabilities

## Impact

- New `frontend/` project (Angular sources, `package.json`, `package-lock.json`, `build.gradle`, Karma and Playwright config, tests).
- `settings.gradle`, `.gitignore`, `README.md`, new `.gitlab-ci.yml`.
- Backend code is unchanged; the root build is untouched except that `check` now includes the frontend project.
- Covers CON-2, GEN-1, DEP-1.
