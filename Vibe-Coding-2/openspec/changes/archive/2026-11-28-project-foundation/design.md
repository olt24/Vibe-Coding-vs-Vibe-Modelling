# Design

## Context

The repository is a Spring Initializr template: Boot 4.1.2 with devtools, a Gradle 9.8.2 wrapper, one application class, one `contextLoads` test, no frontend and no CI. It is not a git repository. The development machine has JDK 21 and Gradle 8.14.4. See proposal.md for motivation.

The PLAN.md Decisions "Template alignment", "Logging", "Unused stack items", "Frontend build", "Frontend style", "Frontend tests", "Browser tests", "CI", "UI hosting" and "Request API" (error format) are binding and are not repeated here. This document only covers choices they leave open.

## Goals / Non-Goals

**Goals:**
- One Gradle command builds and tests both halves.
- Seams that later steps extend without rework: UI routes, `/api` controllers, the status body and the `testApp` base setup.

**Non-Goals:**
- Anything of steps 02 and later: twins, MQTT, database, WebSocket endpoints, charts, Compose and Jib. The `websocket` starter and Plotly package are only declared.
- Navigation entries or placeholder pages for views that do not exist yet.

## Decisions

### Gradle wiring of the UI
`node-gradle` runs `npm ci` (so the lock file is never rewritten by a build). `NpmTask`s `frontendBuild` (`npm run build`) and `frontendTest` (`npm run test:ci`) declare inputs and outputs, so unchanged UI code is not rebuilt or retested. `processResources` copies `frontend/dist/ftdt/browser` into `static/`; so `bootRun`, `bootJar`, `test` and `testApp` all see the current UI. `check` depends on `frontendTest` and `testApp`.
*Alternative:* copy into `src/main/resources/static`. Rejected: it writes build output into sources.

### Deep links through a resource resolver
A `WebMvcConfigurer` registers the `/**` resource handler on `classpath:/static/` with a `PathResourceResolver` that falls back to `index.html` when the file does not exist, the path is not `api` or under `api/` (tested after resolving `.` and `..` segments, which the handler passes on unresolved), and the last segment has no dot. Controllers and later the `/ws` handler take precedence over resource handlers, and resource handlers only serve GET and HEAD.
The response is the content of `index.html` at the requested URL (an internal forward in effect, no redirect). `index.html` uses `<base href="/">`.
*Alternative:* a controller with path regexes. Rejected: it must enumerate or pattern-match routes and easily captures API or asset paths. *Alternative:* turn every 404 into `index.html`. Rejected: it hides missing files and API errors.

### One JSON error controller
A class implementing Spring Boot's `ErrorController` at `/error` replaces the default one and always returns `{"message": <HTTP reason phrase>}` as JSON, independent of `Accept`. This covers unknown `/api` paths (the resolver returns nothing, giving 404), 405 and uncaught exceptions, without leaking internals. Controllers that need a specific message in later steps return their own body.
*Alternative:* a catch-all `/api/**` mapping. Rejected: it turns 405 on known paths into 404 and still leaves other errors in Spring's format.

### UI structure
Standalone components with `provideRouter`: `AppComponent` (Material toolbar with navigation), `HomeComponent` at `/`, `NotFoundComponent` on `**`. Navigation has only the `Monitoring` link to `/`. The build uses the `application` builder, tests use the `karma` builder. Font inlining is off in the production build. Styles are a prebuilt Material theme, Font Awesome CSS and a small global stylesheet with a system font stack: nothing is loaded from the internet at run time, as the trusted network (AS-3) may have no internet access.

### Browser tests
`testApp` extends the test dependencies and adds Playwright. The smoke test is a `@SpringBootTest` on a random port. It sets `ftdt.mqtt.enabled=false` and `ftdt.db.url=jdbc:h2:mem:...` now, although nothing reads them yet, so that the Decision "Browser tests" holds when steps 03 and 05 add them. Playwright downloads its own browsers on first use.

### Tests of HTTP behaviour use a real server
Error pages are dispatched by the servlet container, which MockMvc does not do. HTTP behaviour is therefore tested with `@SpringBootTest(webEnvironment = RANDOM_PORT)` and `TestRestTemplate`.

## Risks / Trade-offs

- [Old stack on new tools: Boot 2.7.18 on Java 21 and Gradle 8.14] → Boot 2.7.18 ships Spring 5.3.31, which supports Java 21; the build and `bootRun` verify it.
- [Excluding default logging could leave no or two SLF4J bindings] → exclude the starter in all configurations and check the resolved runtime classpath.
- [The project is in a OneDrive folder; syncing may lock files in `node_modules`] → re-run on a lock error; no build change.
- [First build downloads Node, npm packages, two headless Chrome builds] → expected by PLAN.md; later builds use caches.
- [The CI image lacks Chrome libraries] → `before_script` installs them. CI cannot be run from this machine, as there is no GitLab remote; only its command is verified locally.
