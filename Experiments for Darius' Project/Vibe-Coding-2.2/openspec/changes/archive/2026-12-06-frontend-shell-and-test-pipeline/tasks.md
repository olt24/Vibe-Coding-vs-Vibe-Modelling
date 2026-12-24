## 1. Gradle and project setup

- [x] 1.1 Add `frontend` to `settings.gradle` and write `frontend/build.gradle` (node plugin 7.1.0, Node 20.19.0, npmInstall, serve, build, testUnit, testApp, check wiring)
- [x] 1.2 Write `package.json`, `angular.json`, `tsconfig*.json`, proxy configs; generate and commit `package-lock.json` via npm

## 2. Application shell

- [x] 2.1 Write `index.html`, `main.ts`, `styles.css`, app config and the Plotly type declaration
- [x] 2.2 Write `AppComponent` with the navigation bar and `app.routes.ts` with seven routes and redirects
- [x] 2.3 Write the seven title-only view components in their area folders

## 3. Tests

- [x] 3.1 Configure Karma (`karma.conf.js`, `ChromeHeadlessCI`) and write unit tests for routing and navigation
- [x] 3.2 Write `playwright.config.ts` (ports 8090/4300, one worker) and the navigation e2e test

## 4. CI, docs and verification

- [x] 4.1 Write `.gitlab-ci.yml`; update `.gitignore` (node_modules, dist, playwright output) and `README.md`
- [x] 4.2 Run `gradle build`, `gradle build -x testApp`, and check `gradle :frontend:serve` with the backend (proxy returns `/api/stats`)
