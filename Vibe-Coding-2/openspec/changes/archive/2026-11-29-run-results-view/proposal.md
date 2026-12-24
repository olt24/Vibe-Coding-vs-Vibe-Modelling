# Proposal

## Why

A stored run shows only its parameters. What the analyst runs a simulation for, its results, can be seen nowhere in the UI. Opening a run has to show every result, chart them, and say which machine overheats most (PLAN.md step 16; ANA-3, ANA-4, ANA-5).

## What Changes

- `GET /api/runs/{id}` also gives the results of an ended run: every result of SRS Table 4.3, with completed packages, packages per colour, average lead time and energy per package computed on each request from the stored package records and totals (PLAN.md I-15), a row for each machine, and the machines with the most overheating events.
- The view `/runs/:id` shows those results, with energies, throughput and times to two decimals, six charts, and a table of the machines that names the one or the several with the most overheating events, or says that none overheated (PLAN.md I-18).
- The energy chart is per simulated minute for a duration of up to 300 minutes, and per simulated hour for a longer one.
- An active run says that its results appear when it ends, and the view then shows them by itself. An interrupted run says that it has no results.

Not in this change: the offer to open the results when a run ends (step 17 onwards), and optimization.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `run-history`: a single run now comes with its results, and its view shows them.

## Impact

- Backend: the repository reads results, machine results and totals of the package records. No change to the schema or to how runs are stored.
- API: `GET /api/runs/{id}` gains `results`, an addition.
- Frontend: a results component on the run view, using the existing chart component.
- No new dependency. `README.md`.
