# Proposal

## Why

The simulation backend can start, stop and restart runs (steps 10 and 11), but the user has no way to use it from the UI: `/simulation` shows only a title. SIM-1 to SIM-4 ask for a configuration form with checks and a list of all runs.

## What Changes

- The `/simulation` view gets a new-run form with every parameter of Table 3.3 and its default, including the number-of-runs-based default name (I-11), speed chosen only from the presets, full or partial mode with one checkbox per machine.
- The form refuses a blank name, no workpiece, an error chance above 100 %, a partial run without machines and other values outside Table 3.3, shows a message naming the problem and starts nothing (SIM-1).
- Starting posts the Table 3.3 names, `machineKeys` in line order for a partial run and an empty string for a full run (I-10).
- The view lists every run (id, status, name, duration, machines, consumption, mode), filters by status and sorts by start time, status or name, ascending or descending, newest first by default.
- The live data service loads `GET /api/simulations`, applies pushed `simulation` messages and reloads after a reconnect, so the list updates without reload (GEN-2).
- No backend change.

## Capabilities

### New Capabilities
- `simulation-configuration`: the new-run form, its defaults, its checks and the request it sends.
- `simulation-overview`: the live list of runs with filtering and sorting.

### Modified Capabilities
<!-- none -->

## Impact

- Frontend only: `core/live-data.service.ts`, `core/models.ts`, new `simulation/simulation-config.ts`, `simulation/simulation-list.ts`, `simulation/simulation-overview.component.ts`, Karma tests and one Playwright test file.
- Opening a run's details, stop and restart buttons come in step 13; import in step 14; the time estimate in the form in a later desirable step.
