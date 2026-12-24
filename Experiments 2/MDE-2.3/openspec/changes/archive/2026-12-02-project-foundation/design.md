# Design

## Context

The repository holds the MontiGem 3 car-rental tutorial: diagram `models/Carrental.umlp`, backend sources in `backend/src/main/java/carrental`, GUI models in `frontend/src/main/gui/gui`, hand-written frontend Java and one GUI test. MontiGem derives every generated name from the diagram name. The decisions table of `PLAN.md` fixes naming, database, authentication, routes and create pages; this document does not repeat them. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- A DTPS project with no remains of the tutorial application that builds, tests and starts.
- A structure that later steps extend without moving files.

**Non-Goals:**

- No view content beyond heading and navigation.
- No MQTT, services, simulation or scheduling classes.
- No change to `mc_version`, to the MontiGem plugins or to the tutorial packaging tasks of the root `build.gradle`; `.gitlab-ci.yml` names nothing that is removed and stays as it is.
- `material/`, `mg-plugins/`, `telemetry/`, `arch.png` (a generic architecture picture) and the `killfe` scripts are not car-rental content and stay.

## Decisions

### GlobalStats is an ordinary domain class
Modelled as a plain `class GlobalStats`, so it is persisted, observable and synchronised like any entity. The `<<singleton>>` stereotype is used in MontiGem for services whose methods become commands, so it is not used here. "Single instance" is guaranteed by one hand-written backend class, `dtps.GlobalStatsInitializer`, that creates the instance only if none exists and defines the "unknown" health value (-1). `DtpsServerApplication.init()` calls it after `super.init()`. Keeping it outside the application class lets a mock-setup test run the same code without starting Spring. Alternative: build the instance inline in the application class; rejected because it could not be tested.

CO2 and energy totals are `double`, since later steps add fractional factors; the health score is an `int`.

### Navigation component carries the heading
`gui.common.NavContainer(String heading, List<GUIViewElement> content)` lays out a navigation list on the left and, on the right, the heading above the page content. Every page is just a `NavContainer` call, so heading style and navigation exist once. The navigation has a Home entry and one titled section per area with two entries each. Alternative: each page writes its own heading; rejected as seven copies of the same styling.

### One GUI package per area
Pages live under `frontend/src/main/gui/gui/{dashboard,monitoring,simulation,scheduling,common}`, which yields the route names of the "Routes" decision. `AppGemRouting.ts` only prepends the redirect of the empty path to the generated routes.

### Application shell
`frontend/config` overrides `app.component.*` (DTPS title bar, router outlet, no logo or tutorial footer), `index.html` (title "DTPS", default favicon) and `styles.scss` (explicit `montigem-theme()` include, so the global stylesheet is project-owned and later steps can add colour variables). The tutorial's chart serialiser registration is dropped; the step that first uses a chart adds it again.

### Tests
- `backend/src/test/java`: a plain JUnit 5 test that reads `application.properties` and `database.properties` and pins no-login mode and the in-memory database.
- `frontend/src/test/java`: one `DtpsMockTestSetup` test with one client that runs the initializer on the backend twice and checks that the client sees exactly one `GlobalStats` with -1, 0, 0 and the backend's identifier.

Both modules declare `useJUnitPlatform()`.

## Risks / Trade-offs

- [The installed theme (`@umlp/theme` 7.9.0) declares no CSS custom properties and no dark mode, unlike the theme described in the styling skill] -> DTPS declares its own `--dtps-*` colours with `light-dark()` in `styles.scss`; they resolve to the light value because the app sets no `color-scheme`. The step that needs distinct dark-mode colours (machine flow) has to set it.
- [Stale generated code in `build/` still contains car-rental classes] -> run `gradle clean` before the first build.
- [`gradle clean` removes the installed frontend packages and the SNAPSHOT tooling may have moved] -> the next build reinstalls them; a failure there is an environment problem and is reported, not worked around by changing `mc_version`.
- [The heading-only pages give little to test] -> view reachability is checked by running the application and opening all seven routes.
