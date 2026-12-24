# Proposal

## Why

The repository holds an unmodified Spring Initializr template that does not match the fixed stack of PLAN.md (Spring Boot 4.1.2, a Gradle 9 wrapper, no frontend, no CI). Every later step of the FT-DT build needs a skeleton that builds, tests and runs on the fixed stack (PLAN.md step 01; SRS CON-1, CON-2, SEC-1).

## What Changes

- **BREAKING**: align the backend with the fixed stack: Spring Boot 2.7.18 (`javax.*`), starters `web`, `websocket` and `test`, SLF4J Simple 1.7.10 in place of the default logging. Remove devtools and the Boot 4 starters.
- **BREAKING**: remove the Gradle wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) and `HELP.md`. The build runs with an installed Gradle 8.
- Keep the project name, package, application class, `contextLoads` test and Java 21 toolchain.
- Add a hand-written Angular 17.3 single-page app in `frontend/` with an app shell, navigation, a placeholder start page at `/` and a "not found" page for unknown UI routes.
- Gradle downloads Node, installs npm packages, builds the UI into the backend's static resources and runs Karma as part of `check`.
- The backend serves the UI from its own origin; deep links load the app.
- Add `GET /api/status`. Unknown `/api/**` paths return 404 with a JSON error and never return the UI.
- Add source set and task `testApp` with a Playwright smoke test, wired into `check`.
- Add `.gitlab-ci.yml` and `README.md`; extend `.gitignore`.
- No login, no Spring Security, no user model.

## Capabilities

### New Capabilities

- `project-build`: how FT-DT is built, tested and run: fixed stack, Gradle commands, test suites and CI.
- `web-application`: how the backend serves the Angular single-page app: shell, UI routes, the split between UI and API paths, API error format, and access without login.
- `system-status`: the status endpoint that reports whether the backend is up.

### Modified Capabilities

None. The project has no specs yet.

## Impact

- Files: `build.gradle`, `.gitignore`, `.gitattributes`, `src/main`, `src/test`, new `src/testApp`, new `frontend/`, new `.gitlab-ci.yml` and `README.md`. `settings.gradle` keeps its content.
- Removed: Gradle wrapper files and `HELP.md`.
- API: new `GET /api/status`.
- Dependencies: the stack of PLAN.md plus its listed additions that this step needs (node-gradle plugin, Node 20.18.0, Puppeteer 22.15.0, Playwright for Java 1.44.0).
- The first build needs network access to download Node, npm packages and browsers.
- Not changed: `telemetry/`, `.claude/`, `.agents/`, `material/`.
