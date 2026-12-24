# Proposal

## Why

A stored run's page shows only its parameters, so the results that were simulated and stored cannot be seen. SRS ANA-3 asks for them, ANA-4 for charts of them and ANA-5 for an analysis per machine. This is step 16 of PLAN.md.

## What Changes

- `GET /api/runs/{id}` adds `results`: every result of SRS Table 4.3. Completed packages, packages per colour, average lead time and energy per package are computed from the stored packages and totals on each request. It also adds, per machine, the share of total energy and the energy per generated package, and names the machine or machines with the most overheating events.
- The page at `/runs/:id` shows all results, six charts and a table per machine.
- For an active run it says that results appear when the run ends, and shows them then by itself; for an interrupted run it says there are none.

Not in this step: optimization from a run's page (steps 17 and 18) and the timed test with 20,000 runs (PER-5, step 21).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `run-history`: the single-run request and view gain the results, their charts and the analysis per machine.

## Impact

- Backend: the run reader computes the results. No change to the schema, to what is stored or to the other requests.
- Frontend: the run view grows by the results, using the existing chart component. The chart library is still loaded only when a chart is first needed.
- Tests and README.
