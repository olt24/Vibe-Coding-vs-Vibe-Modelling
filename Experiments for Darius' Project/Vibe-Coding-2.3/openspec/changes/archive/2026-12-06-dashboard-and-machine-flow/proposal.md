# Proposal

## Why

The home dashboard and the machine flow are still empty pages. Operators need one glance at the line's health, CO2 and energy figures and machine states, and a picture of how workpieces flow through the six machines with each machine coloured by its state.

## What Changes

- Build the dashboard at `/dashboard`: health score with visible bands, CO2 and energy totals, a strip of the six machines marking running ones, and a preview of the first three machines in registration order with a link to the monitoring overview.
- Build the machine flow at `/monitoring/flow`: a hand-written SVG with six machine nodes and six edges (gripper #2 drawn once with two inputs and two outputs), each node coloured by state with one colour per state, plus a legend.
- Both views are live and open the existing machine details dialog.
- Add shared pure helpers (health bands and formatting, preview selection, state colours). UI only; no backend change.

## Capabilities

### New Capabilities
- `dashboard`: the home dashboard's figures, machine strip and preview.
- `machine-flow`: the machine flow diagram and its state colours.

### Modified Capabilities

## Impact

- Frontend: `dashboard/` and `monitoring/machine-flow` components, `shared/state-colors.ts`, `dashboard/dashboard-format.ts`.
- Tests: Karma (helpers, both components) and Playwright.
- Covers MON-1, MON-4, MON-6, AC-4.
