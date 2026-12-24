# Proposal

## Why

The two other monitoring views are still title-only. The dashboard gives the operator the line's health, totals and a machine strip at a glance (MON-1, MON-6), and the machine flow shows how workpieces travel through the six machines, coloured by state (MON-4). Live data and the details dialog already exist (step 07), so this is UI work only.

## What Changes

- Dashboard at `/dashboard`: health score as a percentage or N/A with three distinguishable bands, CO2 total in g and energy total in kWh with two decimals, a strip of the six machines in line order marking RUNNING ones as active, and a preview of the first 3 machines in registration order with a link to the monitoring overview.
- Machine flow at `/monitoring/flow`: an inline SVG with six machines and six connections (VacuumGripper #2 drawn once with two inputs and two outputs), each machine coloured by state with seven distinct colours, plus a legend; selecting a machine opens its details.
- Shared helpers for health bands and state colours, with Karma tests.
- No backend change.

## Capabilities

### New Capabilities
- `dashboard`: the dashboard view.
- `machine-flow`: the machine flow view.

### Modified Capabilities

## Impact

- New and replaced UI files under `dashboard`, `monitoring` and `shared`; Karma and Playwright tests; one shell test adapted.
- REST, push, details dialog and overview are unchanged.
- Covers SRS: MON-1, MON-4, MON-6, AC-4.
