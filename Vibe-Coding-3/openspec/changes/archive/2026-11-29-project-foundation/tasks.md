# Tasks

## 1. Backend alignment

- [x] 1.1 Rewrite `build.gradle` for Spring Boot 2.7.18, dependency management 1.1.7, starters web/websocket/test, SLF4J Simple 1.7.10 with `spring-boot-starter-logging` excluded, Java 21 toolchain; delete `gradlew`, `gradlew.bat`, `gradle/` and `HELP.md`. Verify: `gradle test` passes with `contextLoads` executed, the dependency report shows no Logback and only SLF4J 1.7.10, and no wrapper file remains
- [x] 1.2 Add `GET /api/status` in `web/` with a JUnit test for status and body. Verify: `gradle test` passes
- [x] 1.3 Add the JSON error controller and disable the whitelabel page, with real-port tests for 404 on `/api`, `/api/unknown`, `/api/a/b` (also with `Accept: text/html`) and 405 on `POST /api/status`. Verify: `gradle test` passes
- [x] 1.4 Add the SPA resource resolver in `config/`, with real-port tests (using a test `index.html` and without needing the Angular build) for `/`, a deep link, a missing file, an unknown API path and a POST to a UI path, all without credentials. Verify: `gradle test` passes

## 2. Frontend

- [x] 2.1 Write the Angular workspace by hand (`package.json` with the pinned stack, `angular.json`, tsconfig files) and the Node Gradle plugin setup; create `package-lock.json` with Node 20.18.0. Verify: `gradle npmInstall` succeeds and `npm ls` in the lockfile shows Angular 17.3.x, TypeScript 5.2.2, Plotly 2.18.1 and Font Awesome 4.7.0
- [x] 2.2 Add the application: bootstrap, router, Material toolbar shell with navigation, placeholder start page, theme and Font Awesome styles from npm. Verify: `gradle buildFrontend` succeeds and the output references no external host for scripts, styles or fonts
- [x] 2.3 Add Karma/Jasmine with Puppeteer 22.15.0 and `ChromeHeadlessCI`, specs for the shell and start page, npm script `test:ci` and task `testFrontend` in `check`. Verify: `gradle testFrontend` runs the specs and passes
- [x] 2.4 Copy the production build into `static/` through `processResources`. Verify: the boot jar contains `static/index.html` and the scripts

## 3. Browser tests, CI and documentation

- [x] 3.1 Add source set `testApp`, Playwright 1.44.0 and task `testApp` in `check`, with a smoke test that opens `/` and a deep link without credentials. Verify: `gradle testApp` passes with the test executed
- [x] 3.2 Add `.gitlab-ci.yml` per Decision "CI", extend `.gitignore` and remove its and `.gitattributes`' wrapper/HELP leftovers. Verify: the file parses as YAML and lists the image, Chrome libraries and script
- [x] 3.3 Write `README.md` with prerequisites and the PLAN.md commands that work at this step, naming later ones as not yet available. Verify: the documented commands run as written

## 4. Integration

- [x] 4.1 Run a clean `gradle clean build` and `gradle clean build -x testApp`. Verify: both pass, the reports show executed JUnit, Karma and (first run only) Playwright tests, and the logs show no SLF4J linkage error
- [x] 4.2 Start `gradle bootRun`. Verify: `curl http://localhost:8080/api/status` returns `{"status":"UP"}`, the app shell renders in a browser at `/` and a deep link without login, and `/api/unknown` returns JSON 404

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive it with spec sync.
