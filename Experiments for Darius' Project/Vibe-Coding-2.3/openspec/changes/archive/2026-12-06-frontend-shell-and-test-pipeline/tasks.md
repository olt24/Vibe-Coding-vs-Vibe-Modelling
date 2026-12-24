# Tasks

## 1. Project scaffold

- [x] 1.1 Add `include 'frontend'` to `settings.gradle`, write `frontend/package.json` with the fixed versions, run `npm install` through Gradle's Node, commit `package-lock.json`; verify `gradle :frontend:npmInstall` succeeds
- [x] 1.2 Hand-write `angular.json`, tsconfig files, `index.html`, `main.ts`, `styles.css`, `typings.d.ts` (Plotly declaration); verify `ng build` compiles an empty app

## 2. Application shell

- [x] 2.1 Write `AppComponent`, `NavComponent`, seven view components and `app.routes.ts` with redirects; verify `ng build` passes
- [x] 2.2 Write Karma unit tests (routes table, nav entries, redirects of `''` and unknown paths) and `karma.conf.js` with `ChromeHeadlessCI`; verify `gradle :frontend:testUnit` passes
- [x] 2.3 Add `proxy.conf.json` and `frontend/build.gradle` `serve` task; verify `gradle :frontend:serve` with `gradle bootRun` running returns data at `http://localhost:4200/api/stats`

## 3. Test pipeline

- [x] 3.1 Write `playwright.config.ts` (ports 8090 and 4300, one worker, webServer) and `e2e/navigation.spec.ts` (root lands on `/monitoring`; all seven views reachable from every view); verify `gradle :frontend:testApp` passes
- [x] 3.2 Wire `check` to `testUnit` and `testApp`, with `testApp` depending on `bootJar`; verify `gradle build` passes and `gradle build -x testApp` passes without running Playwright
- [x] 3.3 Write `.gitlab-ci.yml`, update `.gitignore` and `README.md` (commands, prerequisites, ports); verify the YAML parses and the documented commands run as written

## Workflow follow-up

- Verify with `/openspec-verify-change`, then archive with `/openspec-archive-change` (sync specs).
