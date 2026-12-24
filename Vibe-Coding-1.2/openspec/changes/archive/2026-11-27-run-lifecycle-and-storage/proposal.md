# Proposal

## Why

The simulation engine exists but nothing uses it: nobody can start a run, and no run is kept. Running simulations in real time and storing them (SIM-3 to SIM-6, SIM-9) is what the simulation view, package tracking, analysis and optimization build on.

## What Changes

- `POST /api/simulation/start` starts a run from parameters within SRS Table 3.2, `POST /api/simulation/stop` stops it, and `GET /api/simulation` shows its progress. At most one run is active.
- A run's simulated time advances at s times real time until it reaches T or is stopped.
- A run is stored with its parameters when it starts, and with its results, per-machine results and packages when it ends. Runs are never deleted.
- Runs leave the live twins and ingestion alone.
- An orderly shutdown ends and stores an active run, and the deployment gives the backend time to do so.
- The backend refuses requests that change something when a page of another site sends them, as these are the first such requests and FT-DT has no login.

## Capabilities

### New Capabilities

- `simulation-runs`: starting, pacing, watching and ending a run of the simulation.
- `run-storage`: what is stored about a run, when, and what is never removed.

### Modified Capabilities

- `backend-api`: adds that requests from pages of other sites that would change something are refused.
- `deployment`: adds that stopping the system leaves the backend time to store an active run.

## Impact

- New package `simulation/run/`, a controller and a request filter in `web/`, four new database tables, one `Random` bean.
- The engine gains a cheap way to read its progress.
- `compose.yaml`: a longer stop grace period for the backend.
- No change to the UI, to `/ws` or to ingestion. No new libraries.
- Not part of this change: a UI for runs, reading stored runs back through the API, and fixing the random seed.
