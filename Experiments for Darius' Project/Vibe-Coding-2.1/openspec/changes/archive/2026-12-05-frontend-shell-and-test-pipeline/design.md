# Design

## Context

Step 01 delivered the Spring Boot 2.7.18 backend with `GET /api/stats`. There is no frontend. `PLAN.md` fixes versions, layout, ports and the test setup (Decisions). The project path contains spaces and an apostrophe. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A minimal, hand-written Angular shell that later steps fill with views.
- A test pipeline later steps only add test files to.

**Non-Goals:**
- Any view content, REST or WebSocket client code, backend `/ws` endpoint.
- Using Plotly; it is only installed and typed.

## Decisions

**Gradle subproject.** `settings.gradle` includes `frontend`. `frontend/build.gradle` applies `base`, `jvm-toolchains` and `com.github.node-gradle.node` 7.1.0 with `download = true`, Node 20.19.0 and `npmInstallCommand = ci`, so every npm task runs `npm ci` first. Tasks: `buildUi` (part of `assemble`), `serve`, `testUnit` and `testApp` (both part of `check`). `package-lock.json` is written by the downloaded Node's npm and committed.

**Packages.** `package.json` pins the fixed versions (`~17.3.0` for Angular, exact for TypeScript, Plotly, Font Awesome, Playwright, Puppeteer). Beyond the table only what these need is added: `@angular/cdk` and `@angular/animations` (Material), `@angular-devkit/build-angular`, `@angular/platform-browser-dynamic` (required by the Karma builder), the Karma plugins and type packages.

**Application structure.** Standalone components and the Angular Router. `app.routes.ts` lists the seven routes plus the empty-path and wildcard redirects. `core/navigation` holds one list of navigation entries and the toolbar component, shown by the root component above the router outlet. All seven links are always visible; dropdown menus were rejected as an extra click. Each view is its own component in its area folder, so later steps replace content without touching routing. `shared/` gets created when something is shared.

**Styling.** Material's prebuilt `indigo-pink` theme and Font Awesome's stylesheet from `node_modules`; no web fonts or other network resources.

**Plotly types.** `src/types/plotly.d.ts` declares the module `plotly.js-dist-min` with the few functions later steps use. `@types/plotly.js` was rejected because the plan asks for a hand-written declaration.

**Proxy.** `proxy.conf.js` forwards `/api` and `/ws` (`ws: true`) to `DTPS_BACKEND_URL`, default `http://127.0.0.1:8080`. A JavaScript file lets the browser tests redirect to port 8090 without a second file. The IPv4 address avoids Node resolving `localhost` to `::1`.

**Unit tests.** Angular's Karma builder; `karma.conf.js` sets `CHROME_BIN` from Puppeteer and defines `ChromeHeadlessCI` with `--no-sandbox`.

**Browser tests.** Playwright 1.44.0, Chromium, one worker. `testApp` depends on `:bootJar` and installs Chromium. Gradle passes the jar path and the toolchain's `java` in environment variables. Playwright's `webServer` starts the jar from the project root with `--server.port=8090 --dtps.mqtt.enabled=false`, and the Angular CLI with Playwright's own Node binary on 127.0.0.1:4300. Both commands quote their paths. Existing servers are never reused.

**CI.** `.gitlab-ci.yml` uses `gradle:8-jdk21`, installs Chrome's system libraries with `apt-get`, and runs `gradle build -x testApp`.

## Risks / Trade-offs

- [Spaces and apostrophe in the project path break shell commands] -> Quote all paths; run the full build in this directory.
- [OneDrive locks files in `node_modules` during `npm ci`] -> Report if it occurs; the folder is ignored by git.
- [The floating `gradle:8-jdk21` image changes its base distribution and library names] -> Run the CI commands in that image locally with Docker.
- [Angular 17.3 and Node 20.19 are old and npm may report advisories] -> Accepted; versions are fixed by the plan.
