# Proposal

## Why

Every run is stored, but once it has ended nobody can find it again in the UI. An analyst needs a list of the stored runs, a way into each one, and a side-by-side comparison of the latest ones (PLAN.md step 15).

## What Changes

- Add the view `/runs`: all stored runs newest first, in pages of 50, with name, start time, real duration and the parameters s, g and the number of machines whose multiplier is not 1.0. Selecting a run opens it.
- Add the view `/runs/compare`: the three most recent runs side by side with start date, real duration, packages per hour, total energy, expected and generated packages and their difference in percent.
- Add the view `/runs/:id` with the run's name and stored parameters; its results follow in the next step. An unknown run gives "Run not found".
- Mark runs that are active or were interrupted, and show "—" for values they do not have.
- Add `GET /api/runs`, `GET /api/runs/recent` and `GET /api/runs/{id}`.

Out of scope: a run's results and charts (step 16), optimization.

## Capabilities

### New Capabilities

- `run-analysis`: finding, opening and comparing stored runs, and the API for it.

### Modified Capabilities

None.

## Impact

- Code: a new backend package `analysis` that reads the run tables; `RunService` learns to tell which runs it started; three new lazily loaded views, routes and a navigation link in `frontend/`; tests; `README.md`. Two tests that used `/runs/42` as an address of no view use another.
- API: three new `GET` endpoints. The database schema does not change.
- No new dependencies.
- Covers: ANA-1, ANA-2.
