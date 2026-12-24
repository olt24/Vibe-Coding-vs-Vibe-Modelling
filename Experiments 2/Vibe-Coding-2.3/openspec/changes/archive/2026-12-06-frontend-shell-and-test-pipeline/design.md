# Design

## Context

Root project is the Spring Boot backend (step 01). PLAN.md Decisions fix the toolchain: node-gradle plugin 7.1.0 with Node 20.19.0 downloaded, Karma 6.4 + jasmine-core ~4.5 + Puppeteer 22.15.0, Playwright 1.44.0, Angular 17.3, no code generators. The machine's Node 24 is not used. See proposal.md.

## Goals / Non-Goals

**Goals:** hand-written Angular shell; reproducible `gradle build`; ports separate for tests.
**Non-Goals:** any real view content, WebSocket client code (only the proxy), state services, charts (Plotly/Font Awesome are installed and typed but unused).

## Decisions

- **Layout**: `frontend/` with `package.json`, `package-lock.json`, `angular.json`, `tsconfig*.json`, `proxy.conf.json` (8080), `proxy.test.conf.json` (8090), `karma.conf.js`, `playwright.config.ts`, `src/{index.html,main.ts,styles.css,typings.d.ts}`, `src/app/{app.component.ts,app.config.ts,app.routes.ts,core/,shared/,dashboard/,monitoring/,simulation/,scheduling/}`, `e2e/navigation.spec.ts`.
- **Angular config by hand**: `@angular-devkit/build-angular:application` builder for build, `dev-server` for serve, `karma` for test. Package versions: Angular 17.3.x (`core`, `common`, `router`, `platform-browser`, `animations`, `cdk`, `material`, `compiler`, `compiler-cli`, `cli`, `build-angular`), typescript 5.2.2, rxjs ~7.8, zone.js ~0.14, `plotly.js-dist-min` 2.18.1, `font-awesome` 4.7.0, karma ~6.4, jasmine-core ~4.5, `karma-jasmine`, `karma-chrome-launcher`, `karma-jasmine-html-reporter`, `karma-coverage`, `@types/jasmine`, puppeteer 22.15.0, `@playwright/test` 1.44.0. `package-lock.json` is produced by `npm install` (the only tool-written file).
- **Routing**: standalone components, `provideRouter` with seven routes plus `''` and `**` redirects to `/monitoring`; a `NavComponent` (Material toolbar with `routerLink` buttons, `data-testid` per entry) rendered in `AppComponent` above `<router-outlet>`; each view is a tiny standalone component with an `<h1>` title. Material theme from a prebuilt theme in `styles`; font-awesome CSS added to `styles`.
- **Plotly typing**: `src/typings.d.ts` with `declare module 'plotly.js-dist-min'` (minimal hand-written declarations).
- **Gradle** (`frontend/build.gradle`): plugin `com.github.node-gradle.node` 7.1.0; `node { download = true; version = '20.19.0' }`; tasks: `npmInstall` (built in; inputs package.json/lock), `serve` (`NpxTask`/`NpmTask` running `ng serve --port 4200` with `proxy.conf.json`), `build` of the app (`ng build` used in check to prove compilation), `testUnit` (runs `ng test --watch=false --browsers=ChromeHeadlessCI`; `CHROME_BIN` set from `puppeteer.executablePath()` through `karma.conf.js`), `testApp` (installs Chromium with `playwright install chromium`, depends on `:bootJar`, runs `playwright test`). `check` depends on `testUnit` and `testApp`; `build` also on `ng build`. Root `settings.gradle` has `include 'frontend'`.
- **Playwright config**: one worker, Chromium only; `webServer` array: backend `java -jar build/libs/*.jar --server.port=8090 --dtps.mqtt.enabled=false` from the project root (the property is accepted and unused until step 05), and `ng serve --port 4300 --proxy-config proxy.test.conf.json`; base URL `http://localhost:4300`.
- **CI**: `.gitlab-ci.yml` with image `gradle:8-jdk21`, `before_script` apt-get of Chrome libraries, script `gradle build -x testApp`.
- **Gitignore**: `node_modules`, `.angular`, `frontend/build`, `test-results`, `playwright-report`, `.gradle`.

## Risks / Trade-offs

- Downloads (Node, npm, Chromium) need network on first build → documented in README.
- Windows path with spaces/apostrophe in the repo directory may break npm scripts → use Gradle `workingDir` and avoid shell string paths; verify on this machine.
- Playwright starting a jar needs it built first → `testApp` depends on `bootJar`.
- Port 8090/4300 busy → tests fail loudly; `reuseExistingServer` is off.
