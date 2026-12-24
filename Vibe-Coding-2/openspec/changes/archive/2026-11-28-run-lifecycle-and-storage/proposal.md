# Proposal

## Why

The simulation model exists but nothing runs it. An analyst needs to start a run with chosen parameters, watch it pass at s times real time, stop it, and find it again later with its results. PLAN.md step 11 adds this to the backend; the views follow in later steps.

## What Changes

- New endpoints: `POST /api/simulation/start` with the run parameters, `POST /api/simulation/stop` and `GET /api/simulation`. Values outside SRS Table 3.2 are refused with a message, and only one run is active at a time.
- A run's simulated time starts at 0 and passes at s times real time; it ends at its duration or when stopped.
- Runs are stored in the database: name, start time, parameters and parameter vector when they start; end time, real duration, the results of SRS Table 5.1, six machine results and every package when they end, all at once. Runs are never deleted.
- Stopping the application ends the active run and stores it; after a crash the run stays without results.
- Runs never touch the live twins, and ingestion goes on during them.

Not included: the simulation view and WebSocket run messages (step 12), simulated twins in the monitoring view (step 13), package tracking (step 14), lists and result views of stored runs (steps 15 and 16), and the random seed setting (step 20).

## Capabilities

### New Capabilities

- `simulation-runs`: starting, pacing, stopping, watching and storing simulation runs.

### Modified Capabilities

- `twin-persistence`: its rule that the database holds only machine data now names the simulation runs too. It still holds no personal data.

The model of `simulation-model` behaves as before.

## Impact

- Backend: new package `simulation/run`, a run repository, new tables in `schema.sql`, a REST controller, and cheap progress counts in the engine.
- API: three new endpoints under `/api/simulation`.
- Deployment: `compose.yaml` gives the backend time to store its data when stopped.
- Database: four new tables, added at start without touching stored data.
- Tests: new JUnit tests, among them AC-7 and AC-8. No new dependency.
- Documentation: `README.md`.
