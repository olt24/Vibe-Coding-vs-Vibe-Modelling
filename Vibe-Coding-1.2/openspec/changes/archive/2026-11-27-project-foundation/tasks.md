# Tasks

## 1. Backend alignment

- [x] 1.1 Align `build.gradle` to PLAN.md "Template alignment", "Logging" and "Unused stack items" (Boot 2.7.18, web, websocket and test starters, H2 2.1.214, slf4j-simple 1.7.10, no starter-logging or devtools); delete `gradlew`, `gradlew.bat`, `gradle/wrapper/`, `HELP.md` and the wrapper lines in `.gitignore` and `.gitattributes`. Verify: `gradle test` passes `contextLoads`, and `gradle dependencies --configuration testRuntimeClasspath` shows slf4j-api and slf4j-simple 1.7.10 and no logback
- [x] 1.2 Add `GET /api/status` and the `/api` catch-all 404 in package `web`, with JUnit HTTP tests for the status body, `/api`, unknown GET and POST paths and the absence of an authentication challenge. Verify: `gradle test` passes
- [x] 1.3 Add UI hosting with the index fallback resolver, with JUnit tests using a test-only static page for deep links, missing files and no fallback under `/api`. Verify: `gradle test` passes

## 2. Angular workspace

- [x] 2.1 Hand-write `frontend/` (`package.json` with the stack versions and `puppeteer` 22.15.0, `angular.json`, tsconfig files, `index.html` with `<base href="/">`, `main.ts`, global styles with Material theme and Font Awesome) and create `package-lock.json`. Verify: the Angular production build succeeds and writes `dist/ft-dt/browser/index.html`
- [x] 2.2 Implement the app shell with navigation, the placeholder view, the "Page not found" view and the routes. Verify: the production build succeeds
- [x] 2.3 Add `karma.conf.js` with `ChromeHeadlessCI`, npm script `test:ci` and specs for the navigation entries, the placeholder headings and the unknown route. Verify: `test:ci` runs the specs in headless Chrome and they pass

## 3. Gradle integration and browser test

- [x] 3.1 Add the node plugin (Node 20.18.0, `npm ci`), tasks `buildFrontend` and `karmaTest`, the copy into `static/` and the `check` wiring. Verify: `gradle build -x testApp` passes with JUnit and Karma executed, and the boot jar contains `static/index.html`
- [x] 3.2 Add source set `testApp`, tasks `installPlaywrightBrowsers` and `testApp` (in `check`), and a Playwright smoke test for `/`, navigation and a directly loaded deep link. Verify: `gradle testApp` passes with the test executed

## 4. CI and documentation

- [x] 4.1 Add `.gitlab-ci.yml` and rehearse its commands in the `gradle:8-jdk21-jammy` image on a copy of the repository. Verify: `gradle build -x testApp` passes in the container
- [x] 4.2 Extend `.gitignore` and write `README.md` with requirements and the PLAN.md commands, marking `composeUp` and `docker compose down` as available from step 04. Verify: the ignore entries are present and each command available now runs as written

## 5. Integration check

- [x] 5.1 Check the step's Done when: `gradle build` and `gradle build -x testApp` pass with the test counts shown in the reports; `gradle bootRun` serves the shell at `http://localhost:8080` and `/simulation` without login; `curl http://localhost:8080/api/status` returns `{"status":"UP"}`; no `gradlew` file remains
