# Proposal

## Why

FT-DT stores every simulation run but offers no way to see them. SRS ANA-1 asks for a list of all stored runs from which a run can be opened, and ANA-2 for a comparison of the three most recent ones. This is step 15 of PLAN.md.

## What Changes

- New read-only API: `GET /api/runs?page=&size=` (total count and summaries, newest first), `GET /api/runs/recent` (the three most recent with the figures compared) and `GET /api/runs/{id}` (one run with its parameters).
- `/runs` lists all stored runs, 50 to a page, with name, start time, real duration, s, g and the number of machines with m ≠ 1.0. Selecting a run opens it.
- `/runs/compare` compares the three most recent runs side by side: start date, real duration, packages per hour, total energy, expected and generated packages and their difference in %.
- `/runs/:id` shows the run's name and stored parameters, or "Run not found".
- Active and interrupted runs are listed and marked. All three views reload when a run starts or ends.
- With these, no navigation entry leads to a placeholder any more, and the placeholder is removed.

Not in this step: a run's results and charts (step 16), optimization (steps 17 and 18), and the timed test with 20,000 runs (PER-5, step 21).

## Capabilities

### New Capabilities

- `run-history`: finding, comparing and opening stored runs, through the API and in the browser.

### Modified Capabilities

- `web-ui-shell`: the requirement for placeholders gives way to one for the navigation alone, as every view now exists.

## Impact

- Backend: a new package that reads runs, a new controller, and the run service telling an active run from an interrupted one. No change to the database schema or to how runs are stored.
- Frontend: three new views, their request service, new routes; the placeholder component goes.
- Tests and README.
