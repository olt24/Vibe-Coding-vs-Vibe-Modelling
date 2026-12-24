# Design

## Context

See proposal.md for motivation. The Decisions of `PLAN.md` apply and are not repeated; this document only covers what they leave open.

Observed in the template:

- Generated names follow the diagram name (`Carrental.umlp` gives package `carrental`, `CarrentalServerApplication`, `CarrentalMockTestSetup`).
- The generated server application initialises the database and manager in `init()`; the template creates its demo objects in an override after `super.init()`.
- The MontiGem plugin supplies a default `app/`, `index.html` and `styles.scss`, and `frontend/config/` holds the project's overrides. The default production `styles.scss` already calls `montigem-theme()`. The template overrides `app.component.*` and `index.html` but not `styles.scss`.
- The default `app.component.ts` is replaced by the project's, which wires the generated client manager, the command websocket and the chart serialisers.
- Only `frontend/build.gradle` calls `useJUnitPlatform()`.
- `.gitlab-ci.yml` names nothing of the template.

## Goals / Non-Goals

**Goals:**

- A building, startable DTPS skeleton that later steps extend without renaming anything.

**Non-Goals:**

- Any machine, MQTT, simulation or scheduling behaviour, including page content beyond headings.
- Docker Compose, broker and replay source (step 02), and their README commands.
- Cleaning up the tutorial packaging and publishing tasks in the root `build.gradle`: they name nothing car-rental and no step asks for it.

## Decisions

**One `.gui` file per page, no hand-written Java.** Pages hold a `NavContainer` with one heading text. There is no logic yet, so no HWC is created (an empty HWC class would add nothing). Alternative: stub HWC for later steps; rejected as dead code.

**Navigation is nested `GemNavList`s.** `NavContainer(content)` keeps the template's two-column layout: a Home entry, then one nested list with a header per area holding its two `GemNavItem`s. Area names appear once as headers, so entry titles stay short. Alternative: a flat list of seven; rejected because GEN-1 describes areas.

**`GlobalStats` is created by an overridable method called from `init()`**, after `super.init()`, through the generated builder. `healthScore` is `int`; both totals are `double`, because later steps add fractional kWh and display two decimals. A plain class, not `<<singleton>>`: in this tool chain that stereotype declares services and generates commands. "Single instance" is guaranteed by creating it only at start.

**The `DtpsMockTestSetup` test exercises the server's own creation code.** `:frontend` tests depend on `project(':backend')` (verified), so the single test, in `frontend/src/test/java/dtps`, calls the server application's creation method in the backend context and then loads the record in a client context. Alternative: build a `GlobalStats` inside the test; rejected because it would not test what the server does.

**The backend JUnit 5 test checks the shipped configuration.** `GlobalStats` creation needs a domain manager, so it is not pure backend logic. The skeleton's only database-free backend facts are in its resources: the websocket service without authentication (SEC-1) and the in-memory H2 URL (CON-4). `backend/src/test/java` tests those.

**Project stylesheet `frontend/config/src/styles.scss`.** It repeats the plugin's production default (theme import from `node_modules` and `montigem-theme()`), so the theme is explicit in the project and later colour properties (step 06) have a home. That it replaces the default is verified in the generated app. Alternative: rely on the plugin default; rejected because the step requires the theme to be applied in the project's global stylesheet.

**No images and no logo.** All files under `frontend/config/src/assets/images` are deleted. The app component drops the logo and keeps the router outlet inside `main`; `index.html` drops the logo favicon and falls back to the plugin's `favicon.ico`.

**Chart serialiser registration stays in `app.component.ts`** for the line chart, as in the template ("Charts" decision of `PLAN.md`). The unused bar chart import in the old server class is dropped.

**The server application keeps the template's Spring annotations**, with the scan package `dtps.service`.

## Risks / Trade-offs

- [A page without parameters or HWC may generate code that fails JSweet or Angular compilation] → The build includes both; fix in the `.gui` model if it occurs.
- [Stale generated `Carrental*` files in `build/` could hide a missing reference] → Run a clean build, and search the sources afterwards.
- [The backend start logs a `NoSuchFieldError` (`JavaVersion NINE`) from Spring Boot DevTools: `backend/build.gradle` pins DevTools 2.7.18, the MontiGem runtime brings Spring Boot 3.5] → Pre-existing: the unchanged template, run from `HEAD` on another port, logs the same trace and also keeps listening. It occurs in DevTools' cache cleanup; the server accepts connections. Not changed here, because the step does not cover dependencies; documented in `README.md`.
- [`gradle build -x testApp` proves compilation, not that the app runs] → Start backend and frontend and check the seven views in a browser.
