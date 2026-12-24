# Proposal

## Why

The repository is a Spring Initializr template that does not match the fixed FT-DT stack: it uses Spring Boot 4.1.2 and a Gradle 9.8.2 wrapper, and has no frontend, browser tests or CI. Every later PLAN.md step needs a buildable skeleton on the right stack, so this comes first (step 01, covers CON-1, CON-2, SEC-1).

## What Changes

- **BREAKING** (template only): move to Spring Boot 2.7.18 with `javax.*`, SLF4J Simple 1.7.10 instead of Logback, and remove devtools, the Boot 4 starters, the Gradle wrapper and `HELP.md`. The project name, package, application class, `contextLoads` test and Java 21 toolchain stay.
- Add a hand-written Angular 17.3 single-page app in `frontend/` with Angular Material, Font Awesome 4.7.0, `plotly.js-dist-min` 2.18.1, an app shell with navigation and a placeholder start page at `/`.
- Gradle downloads Node, installs npm packages, builds the UI into the backend's static resources and runs Karma as part of `check`.
- Serve the UI from the backend: non-API, non-file GET paths return the app, so deep links work.
- Add `GET /api/status`. Unknown `/api/**` paths return 404 and never the UI. API errors are JSON `{"message": "..."}`.
- Add the `testApp` source set and Gradle task with a Playwright smoke test, wired into `check`.
- Add `.gitlab-ci.yml` and `README.md`, and extend `.gitignore`.
- No login, Spring Security or user model.

Out of scope: twins, MQTT, database, WebSocket, replay, deployment and any charts (steps 02 and later).

## Capabilities

### New Capabilities

- `platform-foundation`: how FT-DT is built, tested and started: the fixed Java/Spring and Angular stack, the Gradle commands and CI.
- `web-delivery`: how the backend delivers the UI and the API from one origin without login: app shell, deep links, status endpoint and API errors.

### Modified Capabilities

None. There are no specs yet.

## Impact

- Build: `build.gradle` is rewritten; `gradlew`, `gradlew.bat`, `gradle/wrapper/` and `HELP.md` are deleted. A system Gradle 8.x is required. The first build needs network access for Maven artifacts, Node, npm packages and browsers.
- Code: new backend classes under `config/` and `web/`, new `frontend/`, `src/test`, `src/testApp`.
- API: `GET /api/status`.
- Untouched: `telemetry/`, `.claude/`, `.agents/`, `material/`.
