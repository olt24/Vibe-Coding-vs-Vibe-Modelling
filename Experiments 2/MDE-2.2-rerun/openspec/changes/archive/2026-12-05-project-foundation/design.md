# Design

## Context

The project is the MontiGem car-rental template: `models/Carrental.umlp`, packages `carrental` and `gui`, tutorial pages, one GUI test and template branding under `frontend/config`. `PLAN.md` fixes the target names and layout in its Decisions (Project naming, Existing template, Database, Authentication, Domain model, Create pages, Routes, Angular tests). See `proposal.md` for the motivation.

## Goals / Non-Goals

**Goals:**
- A DTPS skeleton that builds, starts and tests, with the names later steps rely on.

**Non-Goals:**
- Any monitoring, simulation or scheduling function, page content beyond headings, broker or replay source.
- Chart serialiser registration (added with the first chart).
- The tutorial packaging tasks in the root `build.gradle` and the CI file, which name nothing that is removed.

## Decisions

- **Rename by replacement.** New diagram `models/Dtps.umlp` (generates package `dtps`, `DtpsManager`, `DtpsServerApplicationTOP`, `DtpsMockTestSetup`); backend HWC in `backend/src/main/java/dtps`. GUI models live in `frontend/src/main/gui/gui/{dashboard,monitoring,simulation,scheduling,common}`, giving routes `gui/<package>/<Page>`.
- **`GlobalStats` is a plain class, not a `<<singleton>>`.** The `<<singleton>>` stereotype is reserved for the UI action services (Decision "UI actions"). Single instance is guaranteed by an idempotent static initialiser in `DtpsServerApplication`, called after `super.init()`; tests call the same method, so the tested values are the production ones.
- **Pages without domain parameters and without HWC.** Headings are literals in the `.gui` models, so no Java HWC is needed yet. `NavContainer(content)` renders a `GemNavList` with seven `GemNavItem`s beside the page content; each page wraps its content in it.
- **Routing** by overriding `AppGemRouting.ts`: redirect the empty path to `gui/monitoring/MonitoringOverview`, then the generated routes. The template's second redirect is removed.
- **Global stylesheet** as project file `frontend/config/src/styles.scss`, replacing the generated default, so the theme import (`montigem-theme()`) is owned by the project and later steps can add colour variables there. Alternative: rely on the generated default; rejected because it cannot be extended.
- **Branding.** All files under `frontend/config/src/assets/images` and `arch.png` are deleted; `app.component.*` shows a plain DTPS header, and `index.html` drops the image favicon.
- **Tests.** Frontend: a `DtpsMockTestSetup` test with one client that initialises `GlobalStats`, reads it on the client and initialises the start page. Backend: `useJUnitPlatform()` in `backend/build.gradle` and a configuration test for no-login and in-memory H2.

## Risks / Trade-offs

- [The generator may not emit server application or client infrastructure for a diagram without services] → verify on the first build; the build and start tasks fail visibly if so.
- [Stale car-rental output in `build/` directories can mask missing sources] → run `gradle clean` before the verifying build.
- [The theme shipped with `mc_version` 7.9.0 provides only the `montigem-theme()` Sass mixin: no CSS custom properties and no dark mode, unlike the newer theme the styling skill describes] → application colours are custom properties defined in the project `styles.scss`; later steps (Decision "Colours") must define their own, including `color-scheme` for `light-dark()`.
- [Overriding `styles.scss` detaches the project from future template changes of that file] → the file stays minimal.
