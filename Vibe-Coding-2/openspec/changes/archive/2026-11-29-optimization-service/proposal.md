# Proposal

## Why

The stored runs show how the line behaves with different parameters, but nothing uses them to suggest better ones. The analyst wants suggestions for three goals, computed from those runs (PLAN.md step 17; OPT-3). This change builds the computation and its API; the panel in the UI follows in step 18.

## What Changes

- New request `POST /api/runs/{id}/optimize` with `{"fixG": ..., "fixedMachines": [...]}`. For the goals most packages per hour, least energy per hour and least energy per package it answers with a full parameter set each and its three predictions, computed together.
- The computation follows OPT-3 steps 1 to 4: 1,000 random candidates that keep the run's duration, speed and fixed values; each predicted from the 5 stored runs with the nearest parameter vectors; the best candidate for each goal.
- The candidates are drawn from the one random generator that the simulation also uses.
- A test fixture that fills a database with many synthetic complete runs.

Not in this change: the optimization panel (step 18) and fixing the random generator's seed by configuration (a later step).

## Capabilities

### New Capabilities
- `optimization`: suggesting run parameters for a goal from the stored runs.

### Modified Capabilities

None.

## Impact

- Backend: a new package for the computation, two reading queries and one controller. No change to the database schema, to how runs are stored, or to the UI.
- API: one new request. It reads only.
- Tests: a bulk fixture, and a timed test with 20,000 stored runs (PER-4).
- No new dependency. `README.md`.
