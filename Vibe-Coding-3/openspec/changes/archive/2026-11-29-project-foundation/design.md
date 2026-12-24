# Design

## Context

The template has one application class, one `contextLoads` test, Spring Boot 4.1.2 and a Gradle 9.8.2 wrapper. The host has JDK 21, Gradle 8.14.4 and a Node version that Angular 17 does not support. The stack and the PLAN.md Decisions "Template alignment", "Logging", "Unused stack items", "Frontend build", "Frontend style", "Frontend tests", "Browser tests", "CI", "UI hosting" and "Request API" are binding; this document only fills in what they leave open. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:** a skeleton that later steps extend without restructuring.

**Non-Goals:** database, MQTT, WebSocket, `replay` subproject, Compose, configuration keys under `ftdt.*`, charts, and empty packages for later steps. Routes for later views are added by the steps that build the views.

## Decisions

### Gradle layout
One root `build.gradle`. `node { download = true; version = '20.18.0'; nodeProjectDir = frontend/ }`. Tasks: `npmInstall` (runs `npm ci`, so the lockfile is authoritative) → `buildFrontend` (`npm run build`) and `testFrontend` (`npm run test:ci`). Both declare inputs and outputs so unchanged builds skip them. `processResources` copies `frontend/dist/ft-dt/browser` into `static/`, so `bootRun`, `bootJar` and later Jib all contain the UI. `testFrontend` is a dependency of `check`.
Alternative: copy the UI into `src/main/resources/static` — rejected, it puts build output in the sources.

`package-lock.json` is created once with the downloaded Node (`npm install`), so that it matches the npm version the build uses.

### Browser tests
Source set `testApp` takes the main output and the test dependencies, plus Playwright 1.44.0. Task `testApp` (JUnit platform) is a dependency of `check`, runs after `test` and is never up to date. Tests use `@SpringBootTest(webEnvironment = RANDOM_PORT)`. Playwright downloads its browser on first use. The "in-memory database and MQTT disabled" settings arrive with the steps that introduce them.

### Logging
Exclude `spring-boot-starter-logging` from all configurations, add `slf4j-simple`, set `ext['slf4j.version'] = '1.7.10'`. The version property keeps every SLF4J artifact on one version.

### SPA forwarding: resource resolver
A `WebMvcConfigurer` in `config/` registers a `/**` resource handler on `classpath:/static/` with a `PathResourceResolver` subclass. It returns the file if it exists; otherwise `index.html` when the path is not `api` or under `api/` and its last segment has no dot; otherwise nothing (404). Controllers are matched first, and resource handlers only serve GET and HEAD.
Alternative: a controller with forwarding path patterns — rejected, patterns cannot cleanly express "any depth, no dot, not api" and would need upkeep per route.

### API errors: one error controller
An `ErrorController` in `web/` replaces Spring Boot's and returns `{"message": <reason phrase of the status>}` for every error and every `Accept` header; the whitelabel page is disabled. Exception text is never copied into the response. Later steps that need specific messages (validation) return their own `{"message"}` bodies from their controllers or an exception handler.
Two cases bypass or distort that controller, so `config/` covers them too: requests Tomcat rejects itself (such as an encoded slash) are rendered by a replacement Tomcat error report valve with the same body, and a filter on the error dispatch treats a failed `TRACE` as a `GET`, so that the servlet does not append an echo of the request. (`spring.mvc.dispatch-trace-request` was tried first; Spring still appends the echo.)
Alternative: a catch-all `/api/**` controller — rejected, it would turn later 405 responses into 404.

### Frontend skeleton
Standalone components, `bootstrapApplication`, the router with a lazy-free route table: `''` → start page, `**` → start page (the address is kept; later steps add real routes). The shell is an Angular Material toolbar with navigation links; only existing views are linked. The Angular `application` builder is used; theme and Font Awesome CSS come from npm packages, so nothing loads from external hosts. `plotly.js-dist-min` is installed but not imported until a view needs it. CLI analytics is off.

## Risks / Trade-offs

- [SLF4J 1.7.10 is older than what Boot 2.7 was built with] → check startup and test logs for linkage errors.
- [Request errors are only rendered through the container's error dispatch, which MockMvc skips] → test errors against a real server port.
- [The first build downloads much and needs network] → documented in README.
- [Project lies in a OneDrive folder; syncing `node_modules` may lock files] → documented; no build change.
- [The CI file cannot be run here] → its content is reviewed against the Decision "CI"; it is not claimed as executed.
