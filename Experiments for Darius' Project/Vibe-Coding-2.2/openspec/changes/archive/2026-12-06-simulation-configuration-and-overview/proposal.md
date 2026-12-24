# Proposal

## Why

Runs can only be started with `curl` so far. The simulation overview at `/simulation` lets the user configure and start a run with every parameter of Table 3.3 (SIM-1, SIM-3) and see all runs with their status, filtered and sorted, updating live (SIM-4, GEN-2).

## What Changes

- A new-run form with all Table 3.3 parameters and defaults; client-side refusal of invalid input with a message naming the problem (SIM-1); starting sends `POST /api/simulations` with `machineKeys` in line order (I-10).
- A run list with `simulationId`, status, name, duration, number of machines, total consumption and mode; filter by status; sort by start time, status or name, ascending or descending, default newest first.
- Live updates of the list from the REST snapshot and the `simulation` WebSocket messages (also after a reconnect).
- The live-data service exposes parsed push messages so other services can listen to the same socket.
- Opening a run, stop and restart come in step 13.

## Capabilities

### New Capabilities
- `simulation-run-form`: the new-run form, defaults, validation and request.
- `simulation-run-list`: the live list with filter and sort.

### Modified Capabilities

## Impact

- Frontend only: `core/simulation.models.ts`, `core/simulation-data.service.ts`, `simulation/run-form.ts`, `simulation/run-list.ts`, `SimulationOverviewComponent`, `LiveDataService.push$`, tests (Karma, Playwright).
- Covers SRS: SIM-1, SIM-3, SIM-4, DAT-2, GEN-2.
