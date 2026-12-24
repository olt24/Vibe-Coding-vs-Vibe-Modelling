# Proposal

## Why

The dashboard and the machine flow still show only their titles. The line's health, totals and machines need an entry view, and the way a workpiece passes through the line needs to be visible.

## What Changes

- Dashboard at `/dashboard`: health score with its band or N/A, CO2 and energy totals, a strip of the six machines and a preview of the first three registered ones with a link to the monitoring overview.
- Machine flow at `/monitoring/flow`: the six machines as a connected SVG drawing, coloured by state, with a legend.
- Both update live and open the existing machine details.
- `README.md` describes both views.

## Capabilities

### New Capabilities
- `dashboard`: the entry view with the global metrics and a summary of the machines.
- `machine-flow`: the drawing of the line's material flow with the state of each machine.

### Modified Capabilities

None. The requirements of the existing capabilities are unchanged.

## Impact

- Frontend only: two view components and their pure helpers; tests.
- No backend or API changes.
- Covers SRS MON-1, MON-4, MON-6 (presentation) and AC-4.
