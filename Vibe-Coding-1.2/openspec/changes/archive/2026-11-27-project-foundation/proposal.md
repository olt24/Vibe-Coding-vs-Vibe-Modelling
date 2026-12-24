# Proposal

## Why

The repository is still a bare Spring Initializr template that does not match the fixed FT-DT stack: it has Spring Boot 4.1.2, a Gradle 9.8.2 wrapper, no H2, no frontend and no CI. PLAN.md step 01 (`project-foundation`) turns it into the buildable skeleton that all later steps build on.

Covers: CON-1, CON-2, SEC-1. Depends on: none.

## What Changes

- **BREAKING** (build): align the backend to Spring Boot 2.7.18 (`javax.*`), add the WebSocket starter and H2 2.1.214, replace Spring Boot's default logging with SLF4J Simple 1.7.10, and remove devtools, the Boot 4 starters, the Gradle wrapper and `HELP.md`. The build is run with an installed `gradle` 8.x. Package, application class, project name, Java 21 toolchain and the `contextLoads` test stay.
- Add a hand-written Angular 17.3 single-page application in `frontend/`: app shell with navigation, placeholder start page at `/`, placeholder pages for the other planned views.
- Gradle downloads Node, installs npm packages, builds the UI into the backend's static resources and runs the Karma tests in `check`.
- The backend serves the UI on the same origin; UI deep links work on direct load and reload.
- Add `GET /api/status` returning `{"status":"UP"}`; unknown `/api/**` paths return 404 and never the UI.
- Add source set `testApp` with a Playwright smoke test (start page and a deep link), run by Gradle task `testApp` in `check`.
- Add `.gitlab-ci.yml`, extend `.gitignore` and write `README.md`.
- No login, no Spring Security, no user model.

Out of scope: MQTT, twins, database access, WebSocket endpoint, container images and Compose (PLAN.md steps 02 and later). Webflux, Spring Shell, the PostgreSQL driver and java-jwt are never added (PLAN.md Decision "Unused stack items").

## Capabilities

### New Capabilities

- `web-ui-shell`: the browser application served by the backend: reachable without login, shared navigation, addressable views and deep links.
- `backend-api`: the HTTP API under `/api`: system status, handling of unknown API paths, anonymous access.
- `build-pipeline`: how the whole system is built, tested, started and checked in CI with the fixed stack.

### Modified Capabilities

None. `openspec/specs/` is empty.

## Impact

- Build files: `build.gradle`, `.gitignore`, `.gitattributes`, new `.gitlab-ci.yml`, `README.md`.
- Removed: `gradlew`, `gradlew.bat`, `gradle/wrapper/`, `HELP.md`.
- New code: `frontend/`, `src/main/java/com/SE/Vibe/Coding_Base/web/`, `src/test/`, `src/testApp/java/`.
- New dependencies: those of the PLAN.md tech stack needed now, plus the additions `com.github.node-gradle.node` 7.0.2, Node 20.18.0, `puppeteer` 22.15.0 and Playwright for Java 1.44.0.
- The first build needs network access to download Node, npm packages and browsers.
- `telemetry/`, `.claude/`, `.agents/` and `material/` are not changed.
