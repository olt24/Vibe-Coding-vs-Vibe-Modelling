# Design

## Context

Step 07 delivered `LiveDataService` (`machines$`, `stats$`), `openMachineDetails`, `stateLabel` and the overview. The dashboard and flow components are title-only stubs. PLAN.md Decisions: hand-written inline SVG for the flow; Angular standalone components. No backend change is needed: stats and machines are already served and pushed.

## Goals / Non-Goals

**Goals:** exact MON-1 and MON-4 behaviour, reusable pure helpers, fully tested.
**Non-Goals:** schedules in the dashboard (later steps), simulation figures, changes to the dialog.

## Decisions

- **`dashboard/dashboard-format.ts`** (pure): `healthBand(score): 'good' | 'fair' | 'poor' | 'unknown'` (< 0 unknown, ≥ 80 good, ≥ 50 fair, else poor), `formatHealth(score)` (`"N/A"` or `"<n> %"`), `formatTotal(value, unit)` (`value.toFixed(2) + ' ' + unit`), `PREVIEW_COUNT = 3`, `previewMachines(machines)` (sorted by `registrationIndex`, first 3).
- **`shared/state-colors.ts`**: `STATE_COLORS: Record<string, {fill, text}>` for the seven states (STOPPED grey `#9e9e9e`, RUNNING green `#2e7d32`, UNINITIALIZED_IDLE amber `#fbc02d`, INITIALIZED_IDLE blue `#1976d2`, UNINITIALIZED_ACTIVE orange `#ef6c00`, INITIALIZED_ACTIVE teal `#00897b`, ERROR red `#c62828`), `stateColor(state)` with a neutral fallback, `ALL_STATES` list in SRS order for the legend. A Karma test checks that the seven fills are pairwise different.
- **`DashboardComponent`**: `stats$ | async` for the health card (`data-testid="health-score"`, `data-band` attribute, band text label "Good", "Fair", "Poor" or "Unknown", CSS colour by band), totals (`co2-total`, `energy-total`), strip (`strip-entry`, class `active` and `data-active="true|false"` for RUNNING plus a "●" indicator), preview (`preview-entry` in registration order) and a `routerLink="/monitoring"` anchor (`preview-link`). Entries are buttons that call `openMachineDetails`. Before stats arrive the components show `N/A` and `0.00`.
- **`MachineFlowComponent`**: one `<svg viewBox>` with a `<defs><marker>` arrowhead; static node layout table (machine ID, x, y): row y=40 for SortingLine01 (x=10), VacuumGripper01 (x=280), ConveyorBelt01 (x=550), VacuumGripper02 (x=820), MultiProcessing01 (x=1090); HighBay01 below VacuumGripper02 (x=820, y=220); node size 210×70 and viewBox 1320×330 (widened after a look at the rendered diagram: the longest name, MultiProcessingwithOven #1, must fit and the arrows between the nodes must stay visible). Edge table of six `{from, to}` pairs drawn as `<line>` or short `<path>` with `marker-end`; the two lines between VacuumGripper02 and MultiProcessing01 are offset vertically so both arrows are visible; VacuumGripper02 to HighBay01 is vertical. Nodes are `<g class="node" data-testid="flow-node" [attr.data-state]>` with a `<rect [attr.fill]>` and `<text>` (display name and state label); `(click)` and Enter open the details dialog. Machines are matched to layout positions by `machineId`, so the diagram follows the live machine objects. A legend below lists all seven states with colour swatches.
- **Overview reuse**: the overview's state label is not changed.
- **Tests**: Karma for helper functions and both components with a fake `LiveDataService` (as in step 07); Playwright for the two views (backend without MQTT: health N/A, totals 0.00).

## Risks / Trade-offs

- A machine ID outside the six has no layout position and is not drawn in the flow (the SRS flow is fixed to the six); the strip and preview still list all machines.
- Colour alone must not be the only cue: nodes also print the state text.
