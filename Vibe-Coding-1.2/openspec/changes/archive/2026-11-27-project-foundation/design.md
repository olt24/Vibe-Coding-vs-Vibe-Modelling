# Design

## Context

See proposal.md. The code is the unchanged template: `VibeCodingBaseApplication`, one `contextLoads` test and a one-line `application.properties`. The development host is Windows with JDK 21 and Gradle 8.14.4; CI is Linux and runs as root. The PLAN.md Decisions "Template alignment", "Logging", "Unused stack items", "Frontend build", "Frontend style", "Frontend tests", "Browser tests", "CI" and "UI hosting" are binding and are not repeated or reopened here. This design records only how they are carried out.

## Goals / Non-Goals

**Goals:**
- A build wiring that later steps can extend without restructuring.
- Same commands on Windows and Linux.

**Non-Goals:**
- No `ftdt.*` configuration keys, database access, WebSocket endpoint or MQTT (steps 03, 05, 06).
- No Jib or Compose (step 04), although both are in the tech stack.
- Plotly is only installed; the chart component and its type declaration come with the first chart (step 06).
- No general API error handling beyond the unknown-path 404; endpoints with inputs add theirs later.

## Decisions

**Versions.** The Spring Boot BOM manages library versions. `h2.version` is pinned to 2.1.214 and `slf4j.version` to 1.7.10 through `ext[...]`. H2 is `runtimeOnly`; without spring-jdbc, Boot creates no data source from it. `spring-boot-starter-logging` is excluded on all configurations, so test classpaths behave like production. Boot then logs through `java.util.logging` for its own logging system, while SLF4J and commons-logging calls go to SLF4J Simple.

**UI hosting: resource resolver.** A `WebMvcConfigurer` in package `web` registers `/**` on `classpath:/static/` with a `PathResourceResolver`. When no file matches, it returns `index.html`, unless the path is `api` or starts with `api/`, or its last segment contains a dot. Resource handlers answer only GET and HEAD, which is exactly the required scope. Alternative: a controller with `forward:/index.html` and regex path patterns; rejected, because multi-segment patterns that also exclude `/api` are fragile. `index.html` has `<base href="/">` so assets resolve on nested deep links.

**Error path.** `server.error.path` is `/internal.error`. Boot's default `/error` is a mapped route that would answer a direct GET with 500 instead of the application. A dotted path can never collide with a UI view.

**API 404: catch-all controller.** A `@RequestMapping` for `/api` and `/api/**` returns 404 `{"message":"Not found"}`. It lists its methods, because Spring answers an unlisted OPTIONS itself with 200. TRACE stays refused by Tomcat with 405; enabling it would weaken the server for no benefit. Real mappings are more specific and win. Without it, Boot would answer with its own error body, and a `POST` to an unknown path would get 405 from the resource handler. Trade-off: a wrong method on a known API path also gets 404 instead of 405. No requirement needs 405.

**Gradle wiring.** The node plugin's `npmInstall` runs `npm ci`, so builds use exactly the committed lock file. `buildFrontend` (`npm run build`) declares the UI sources as inputs and `frontend/dist/ft-dt` as output. `processResources` copies `dist/ft-dt/browser` into `static/`, so `bootRun`, `bootJar` and the tests all contain the UI and nothing generated lands under `src/`. `karmaTest` (`npm run test:ci`) is part of `check`. It declares no outputs and therefore always runs.

**Karma.** `karma.conf.js` sets `CHROME_BIN` from `puppeteer.executablePath()` before Karma reads it and defines `ChromeHeadlessCI`. The Angular `karma` builder uses this file.

**Playwright.** Source set `testApp` extends the test classpath (JUnit 5, Spring Boot Test). Task `installPlaywrightBrowsers` runs the Playwright CLI with `install chromium`; `testApp` depends on it and sets `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`. Alternative: let Playwright download on first use; rejected, because it fetches all browsers. Because only `testApp` depends on the install task, `-x testApp` skips the download. The test uses `@SpringBootTest(webEnvironment = RANDOM_PORT)` with `ftdt.mqtt.enabled=false` and an in-memory `ftdt.db.url`; both keys take effect in later steps.

**Navigation placeholders.** The shell links all list views of the PLAN.md Decision "UI routes" now. One placeholder component takes its heading from route data, and a wildcard route shows "Page not found". `/runs/:id` is not registered yet, since it has no navigation entry and step 15 creates it. Alternative: only `/`; rejected, because navigation and the deep-link smoke test need a second view.

**Look.** Angular Material's prebuilt `indigo-pink` theme and the Font Awesome 4.7.0 stylesheet are bundled by the Angular build. No web fonts or CDN assets, so the UI works on an isolated network.

**CI libraries.** `before_script` installs with `apt-get` the shared libraries Puppeteer's Chrome needs on Ubuntu jammy. The job can be rehearsed locally by running the same commands in the `gradle:8-jdk21-jammy` image on a copy of the repository.

## Risks / Trade-offs

- [The project lies in a OneDrive folder; sync can lock files in `node_modules` or `build`] → re-run after a lock error; the directories are ignored by Git and can be excluded from sync.
- [The first build downloads Node, npm packages and two browser builds] → documented in `README.md`; later builds use caches.
- [Spring Boot 2.7, Angular 17 and Puppeteer 22 are past upstream support] → fixed by the stack and accepted for a trusted local network (AS-3).
- [`npm ci` needs a lock file that matches `package.json`] → the lock file is created once with the pinned Node and committed.
