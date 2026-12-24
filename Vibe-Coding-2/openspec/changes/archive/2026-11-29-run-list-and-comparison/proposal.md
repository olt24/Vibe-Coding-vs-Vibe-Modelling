# Proposal

## Why

Every run is stored, but the analyst cannot see any of them in the UI. They need a list of all stored runs and a way to compare the latest ones side by side, and each run needs a page of its own to open (PLAN.md step 15; ANA-1, ANA-2).

## What Changes

- New view `/runs`, linked from the navigation: all stored runs, newest first, in pages of 50, each with name, start time, real duration and a parameter summary (s, g and the number of machines with m ≠ 1.0). Selecting a run opens `/runs/:id`.
- New view `/runs/compare`: the three most recent runs side by side, with start date, real duration, packages per hour, total energy, and expected and generated packages with their difference in %.
- New view `/runs/:id`: the run's name and stored parameters, or "Run not found". Its results follow in step 16.
- Active and interrupted runs are listed and marked, with "—" for what they do not have (PLAN.md I-13).
- The views follow runs that start and end, wherever that happens.
- New requests `GET /api/runs`, `GET /api/runs/recent` and `GET /api/runs/{id}`.

Not in this change: results of a run (step 16), the offer to open them when a run ends (17), and optimization (18 to 20).

## Capabilities

### New Capabilities
- `run-history`: finding, comparing and opening the stored runs.

### Modified Capabilities

None. Runs are stored as before.

## Impact

- Backend: reading the stored runs, and a new controller. No change to the database schema.
- Frontend: three views, a service for the requests and one for noticing that runs changed, one more navigation link.
- No new dependency. `README.md`.
