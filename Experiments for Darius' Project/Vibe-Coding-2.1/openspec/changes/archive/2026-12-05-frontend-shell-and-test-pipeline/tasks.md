# Tasks

## 1. Frontend subproject

- [x] 1.1 Add `frontend/` with `build.gradle` (node plugin, `buildUi`, `serve`) and include it in `settings.gradle`; add `package.json` with the fixed versions, generate `package-lock.json` with the downloaded npm and ignore generated folders in `.gitignore`; verify `gradle :frontend:npmInstall` succeeds and `npm ls` shows the fixed versions
- [x] 1.2 Add `angular.json`, TypeScript configs, `index.html`, `main.ts`, styles, the Plotly declaration and a minimal root component; verify `gradle :frontend:buildUi` succeeds

## 2. Views and navigation

- [x] 2.1 Add the seven title-only view components, the routes with both redirects and the navigation toolbar; verify `gradle :frontend:buildUi` succeeds
- [x] 2.2 Add `proxy.conf.js`; verify that with `gradle bootRun` and `gradle :frontend:serve` running, `http://localhost:4200` serves the app and `http://localhost:4200/api/stats` returns the statistics

## 3. Tests

- [x] 3.1 Add Karma configuration, the `testUnit` task and Jasmine tests for routes, redirects and navigation links; verify `gradle :frontend:testUnit` passes
- [x] 3.2 Add Playwright configuration, the `testApp` task and browser tests (`/` lands on `/monitoring`, all seven views reachable from every view, unknown path, direct address, no reload, `/api/stats` through the proxy); verify `gradle testApp` passes, also while ports 8080 and 4200 are in use

## 4. CI and documentation

- [x] 4.1 Add `.gitlab-ci.yml`; verify its `before_script` and script succeed in a `gradle:8-jdk21` container on a clean copy of the sources
- [x] 4.2 Update `README.md` with the UI, test and CI commands; verify each documented command runs as written

## 5. Integration check

- [x] 5.1 Verify `gradle build` passes running JUnit, Karma and Playwright, and `gradle build -x testApp` passes without running Playwright
