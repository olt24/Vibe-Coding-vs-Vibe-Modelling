# Proposal

## Why

A stored run can be opened, but it shows only its parameters. The analyst cannot see what the run produced, how much energy each machine used or which machine overheated (PLAN.md step 16).

## What Changes

- The view `/runs/:id` shows every result of SRS Table 4.3 of an ended run.
- It charts overheating events per machine, packages per simulated hour, estimated against real throughput and time per package, total energy over simulated time and energy per machine.
- It lists for each machine its energy, share of the total, energy per generated package and overheating events, and names the machine or machines that overheated most, or says that none did.
- An active run says that its results appear when it ends, and shows them then by itself. An interrupted run says that it has none.
- `GET /api/runs/{id}` additionally answers with the results.

Out of scope: optimization of a run (steps 17 and 18), opening a run from a notice when it ends (step 19).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `run-analysis`: a run is read and shown with its results.

## Impact

- Code: the `analysis` package, the run view in `frontend/src/app/runs/` with the existing chart component, tests, `README.md`.
- API: `GET /api/runs/{id}` gains the field `results`. The database does not change.
- No new dependencies.
- Covers: ANA-3, ANA-4, ANA-5.
