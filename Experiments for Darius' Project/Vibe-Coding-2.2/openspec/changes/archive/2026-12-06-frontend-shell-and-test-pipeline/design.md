# Design

## Context

The root project is the backend (see archived `backend-foundation`). System Node is v24 and must not be relied on; PLAN.md fixes Node 20.19.0 downloaded by node-gradle. No code generators may be used, so every file of `frontend/` is written by hand. See proposal.md for scope.

## Goals / Non-Goals

**Goals:** a compiling, tested shell with the seven routes and one reproducible Gradle pipeline.

**Non-Goals:** any real view content, WebSocket client code, Plotly usage beyond the type declaration, Docker.

## Decisions

- **Layout**: `frontend/{package.json, angular.json, tsconfig*.json, karma.conf.js, playwright.config.ts, proxy.conf.json, proxy.test.conf.json, build.gradle, src/, e2e/}`; `src/app/{core,shared,dashboard,monitoring,simulation,scheduling}`. A single hand-written `app.routes.ts` and `AppComponent` with a `mat-toolbar` navigation (`routerLink` per view). Alternative: lazy-loaded routes - unnecessary for title-only views.
- **Redirects**: `{path:'', pathMatch:'full', redirectTo:'monitoring'}` and `{path:'**', redirectTo:'monitoring'}` placed last.
- **Gradle**: plugin `com.github.node-gradle.node` 7.1.0, `node { download = true; version = '20.19.0' }`; `npmInstall` runs `npm ci` (task type `NpmTask`, args `ci`) with inputs `package.json`/`package-lock.json`; `serve` runs `npm run start`; `testUnit` runs `npm run test:unit`; `testApp` runs `npm run test:e2e` after `playwright install chromium`, `dependsOn ':bootJar'`; `check` depends on both; `build` assembles the app with `ng build`. `package-lock.json` is first produced by npm (run through the Gradle-provided Node 20) and committed.
- **Karma**: `puppeteer` 22.15.0 provides Chrome (`CHROME_BIN = require('puppeteer').executablePath()`), custom launcher `ChromeHeadlessCI` with `--no-sandbox`; tests run single-run.
- **Playwright**: `playwright.config.ts` with `workers: 1`, Chromium project, `webServer` array: backend `java -jar build/libs/*.jar --server.port=8090 --dtps.mqtt.enabled=false` run from the project root, and `ng serve --port 4300 --configuration test` with a proxy to 8090. The jar path is passed by Gradle through an environment variable because `bootJar` has a versioned name. Test: open `/`, expect URL `/monitoring`, then from each of the seven views click every nav link and verify the URL and title.
- **Dev proxy**: `proxy.conf.json` maps `/api` and `/ws` (`ws: true`) to 8080.
- **CI**: `.gitlab-ci.yml` with image `gradle:8-jdk21`, `before_script` installing Chrome's shared libraries via `apt-get`, script `gradle build -x testApp`.
- **Typing**: `src/typings/plotly.d.ts` declares module `plotly.js-dist-min` (hand-written).

## Risks / Trade-offs

- [Chrome download and Playwright browser install need network] -> documented in README; CI uses `-x testApp`, Karma still needs puppeteer's Chrome.
- [Angular 17.3 with Node 20.19 compatibility] -> supported combination.
- [Jar path with version] -> pass via environment variable from Gradle.
- [`npm ci` on every build is slow] -> task inputs/outputs let Gradle skip it when unchanged.
