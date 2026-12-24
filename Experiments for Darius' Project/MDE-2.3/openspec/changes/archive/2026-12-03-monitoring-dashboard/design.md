# Design

## Context

Step 06 provides `gui.common.StateBadge`, `gui.common.MachineDetails`, `gui.logic.MachineFormat` and the pattern of a page that loads `List<MonitoringMachine>` and opens details in a `GemDialog`. `GlobalStats` has one instance. The decisions "UI-only computations", "Constants", "Machine details view" and "Colours" of `PLAN.md` apply. Hand-written GUI files were once deleted through the frontend build junctions (step 06). See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**

- Band, text and ordering rules testable on the JVM.
- One copy of the logic shared with the monitoring overview.

**Non-Goals:**

- No charts, no maintenance transfer (step 18), no change of the metrics themselves.

## Decisions

### Page and metrics component
`gui.dashboard.Dashboard(List<MonitoringMachine> machines, List<GlobalStats> metrics, ...)` with the dialog state as on the overview. The metrics are rendered by `gui.dashboard.MetricsPanel(GlobalStats stats)` inside an iteration over the one-element list, so that every value is bound to the object itself and follows its changes.

### Helpers
`gui.logic.DashboardFormat` (JSweet-safe): health text and band, totals with unit (reusing `MachineFormat.twoDecimals`) and the preview, the first `PREVIEW_COUNT` machines by `registrationIndex`. `PREVIEW_COUNT` = 3 lives in `gui.logic.DtpsUiConstants`. Finding the selected machine moves from the overview page into `MachineFormat`, so both pages use it.

### Visible distinctions
Bands and active entries are selected with `@guard` branches that use distinct instance names. Band colours are `--dtps-health-*` variables in the global stylesheet. An active strip entry carries the word "active" and a highlighted border, so that it does not depend on colour alone.

### Link
The preview's link is a `GemNavItem` with a target, which changes the view inside the single-page application. A plain URL link would reload the page. `GemButton` was tried first: it declares `routerLink`, but its template never uses it, so nothing happened.

### Protecting the sources
The sources are copied aside before the implementation and compared after every frontend Gradle run; backend and frontend are started one after the other.

### Cause of the deleted sources and fix
`setupFrontend` declares `frontend/build/app` as its output, which contains the junction `app/hwc` to `src/main/gui`. When Gradle has to rerun this incremental task from scratch, for example after a file it produced changed, it first removes its previous outputs and follows the junction. Reproduced in a copy of the project. A task before `setupFrontend` removes the link only, and `createSymlink` restores it afterwards. Turning off state tracking for the plugin's task was not chosen, because it changes how Gradle cleans the whole output.

### Tests
`DtpsMockTestSetup` tests instantiate the page and the panel: N/A and the four band limits, two-decimal totals, preview order, strip order with active marking, selection. Live checks use headless Chrome with a fresh backend and one replay pass.

## Risks / Trade-offs

- [A list parameter for the single metrics object] -> it holds exactly one element; the live pass shows whether changes of that element reach the view.
