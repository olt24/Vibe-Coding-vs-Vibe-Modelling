# Proposal

## Why

The home dashboard shows only its heading. The user needs the state of the whole line at a glance: health, environmental totals and the machines (MON-1).

## What Changes

- Health score as a percentage or N/A, with the three bands told apart.
- CO2 total in g and energy total in kWh with two decimals.
- A strip of the six machines in line order that marks running ones and opens their details.
- A preview of the first three machines in registration order with a link to the monitoring overview.
- All of it updates by itself.

## Capabilities

### New Capabilities
- `monitoring-dashboard`: what the home dashboard shows of the line and its metrics.

### Modified Capabilities

None.

## Impact

- GUI models, styles and frontend logic under `frontend/src/main`, global stylesheet, GUI tests, `README.md`.
- The line-order sorting of the monitoring overview moves into a shared helper without changing behaviour.
- No backend, model or dependency change.
- Covers MON-1, AC-2, AC-4, GEN-2.
