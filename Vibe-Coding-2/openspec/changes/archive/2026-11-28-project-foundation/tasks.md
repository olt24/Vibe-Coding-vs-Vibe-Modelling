# Tasks

## 1. Backend alignment

- [x] 1.1 Align `build.gradle` with the fixed stack (Boot 2.7.18, web, websocket and test starters, Java 21, SLF4J Simple 1.7.10 without the logging starter, no devtools) and remove `gradlew`, `gradlew.bat`, `gradle/wrapper/` and `HELP.md` (also their stale ignore and attribute lines); verify `gradle test` passes with `contextLoads` and `gradle dependencies --configuration runtimeClasspath` shows only the expected SLF4J binding and no unused stack item
- [x] 1.2 Add `GET /api/status` and the JSON error controller; verify JUnit tests on a real server cover the status body, 404 for `/api` and unknown API paths with GET (also `Accept: text/html`) and POST, 405 with only a `message`, and anonymous access

## 2. Angular application

- [x] 2.1 Create the hand-written workspace in `frontend/` (`package.json` with the stack versions, `package-lock.json`, `angular.json`, TypeScript configs, `index.html`, styles, `main.ts`); verify `npm ls` shows the fixed versions and the production build succeeds
- [x] 2.2 Add the app shell with navigation, the routes, the start page and the not-found page; verify the production build and that no style or font is loaded from another origin
- [x] 2.3 Add Karma with Jasmine, Puppeteer 22.15.0, the `ChromeHeadlessCI` launcher and script `test:ci`, with tests for the shell navigation, start page and not-found route; verify `npm run test:ci` executes them and passes

## 3. Gradle integration and UI hosting

- [x] 3.1 Wire node-gradle (Node 20.18.0, `npm ci`), the UI build into `static/` and Karma into `check`; verify the built jar contains `static/index.html` and `gradle check` runs the Karma tests
- [x] 3.2 Serve the UI with the deep-link fallback; verify JUnit tests show `/` and `/runs/42` return the app HTML with 200, `/missing.js` returns 404, and API paths never return HTML

## 4. Browser tests, CI and documentation

- [x] 4.1 Add source set and task `testApp` with the Playwright smoke test for `/` and a deep link, wired into `check`; verify `gradle testApp` passes with one executed test
- [x] 4.2 Add `.gitlab-ci.yml`, extend `.gitignore` and write `README.md`; verify the ignore entries are present, the CI script is `gradle build -x testApp` and every README command works as written

## 5. Integration checks

- [x] 5.1 From a clean state run `gradle clean build` and `gradle clean build -x testApp`; verify both pass, the reports show executed JUnit and Karma tests (and a browser test in the first only), and no `gradlew` file remains
- [x] 5.2 Run `gradle bootRun`; verify `curl http://localhost:8080/api/status` returns `{"status":"UP"}` and the app shell renders in a browser at `/` and a deep link without login, then stop the application

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
