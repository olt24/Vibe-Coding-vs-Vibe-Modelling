# Proposal

## Why

The simulation model exists but nothing can run it: there are no runs, nothing is stored and no request reaches it.

## What Changes

- `POST /api/simulations` creates a run from the parameters of Table 3.3 and starts it at once; `GET /api/simulations` and `GET /api/simulations/{id}` read runs.
- Full runs work slot after slot, partial runs in parallel; each slot paced at plant time divided by the speed.
- Runs, configurations, slots and results are stored in H2 and kept.
- Run and slot results of Table 4.3 including real durations.
- Large batches no longer hold an object per workpiece; one that still cannot be held is refused with a message.
- `README.md` documents the endpoints.

## Capabilities

### New Capabilities
- `simulation-runs`: creating, executing, storing and reading simulation runs.

### Modified Capabilities

None. The behaviour required of `simulation-model` is unchanged.

## Impact

- Backend: new classes in `simulation/` and `config/`; four new tables; `Batch` computes workpieces on demand.
- API: new endpoints under `/api/simulations`.
- Covers SRS SIM-3, MOD-2, MOD-3, MOD-4, MOD-8, PER-3, PER-4, ING-7, DAT-1 to DAT-3 and AC-5 to AC-8. Action logs and stopping follow in the next change.
