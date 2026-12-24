# Design

## Context

Step 06 provides `MachineEntry` (card button with its own details dialog), `StateBadge`, `MachineFormat` and the colour properties. `GlobalStats` is a single domain object; as a page parameter of that type it would be taken from the route. `PLAN.md` fixes the Decisions Constants, Machine details view, Colours, UI-only computations and Routes.

## Goals / Non-Goals

**Goals:** a dashboard built from the existing views, with its rules testable on the JVM.

**Non-Goals:** charts, setting maintenance dates (step 18), any change to processing.

## Decisions

- **Data.** `gui.dashboard.Dashboard(List<MonitoringMachine> machines, List<GlobalStats> stats)`; the metrics component is repeated over the list of one, so no identifier appears in the route.
- **`StatisticsPanel(stats)`** shows health, CO2 and energy. The health value has one `@guard` branch and instance name per case (unknown, good, fair, poor); each banded case also names its band in words, so the bands do not depend on colour alone.
- **Strip.** `DashboardMachine(machine)` reuses `MachineEntry` as a card and places the active marker beside it. The entry itself is never under a guard on the state: re-creating it would close an open dialog.
- **Preview.** Names with `StateBadge`, and a `GemNavItem` targeting the overview. A `GemButton` with `routerLink` was tried first: `mc_version` 7.9.0 declares the parameter but its template does not bind it, which only a click in the browser revealed.
- **Shared order helper** `gui.logic.MachineOrder`: line order, registration order and the preview; the overview uses it too.
- **Constants.** `gui.logic.UiConstants` holds `PREVIEW_COUNT`.
- **Totals formatting** in `MachineFormat` works in floating point with a 64-bit whole part: the existing two-decimal helper counts hundredths in `int`, which a replayed CO2 total would exceed within two days.
- **Tests** on `DtpsMockTestSetup`: formatting and band rules, the panel's values on a client, preview and strip order, the active mark, the link target.

## Found during apply: two stylesheets of step 06 were missing

`common/StateBadge.scss` and `monitoring/MachineEntry.scss` had vanished from the sources during step 06, between the last build and the start of `runApp` after an edit of both, so state colours and entry styles were missing. `frontend/build/hwc` and `build/app/hwc` are junctions onto `src/main/gui`, which the framework notes as a way for build cleanup to reach the sources; five attempts to reproduce it did not. Both files are restored, and a test now fails the build if a required stylesheet or colour rule is missing.

## Risks / Trade-offs

- [A build step may delete a hand-written source again] → the stylesheet test covers the files that fail silently; committing after each step makes any loss visible and reversible.
- [Health scores other than N/A cannot be produced through the UI before step 18] → band switching is covered by tests, and checked once in a browser with maintenance dates seeded temporarily in the backend.
- [The strip marker uses the `:has` selector for the highlighted border] → the marker text alone already marks the machine in a browser without it.
