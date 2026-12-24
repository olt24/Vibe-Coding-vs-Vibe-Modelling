# Proposal

## Why

Two actions of importance Should are missing. A user who has changed the run parameters cannot get back the defaults in one step (SRS SIM-2). When a run ends, nothing leads to its results: the user has to find the run in the list (SRS SIM-10).

## What Changes

- One button on `/simulation` restores all defaults of SRS Table 3.2: 0 days, 2 hours, 30 minutes, s 2, g 1.0 and every multiplier 1.0.
- When a run ends, at T or by a stop, every open UI shows on any route a notice that offers to open that run's results at `/runs/:id`. It follows from the `runEnded` message, stays until the user opens or dismisses it, and never navigates by itself.

No change to the backend, its API or the database.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `simulation-control`: adds restoring the defaults and the offer of a run's results when it ends.

## Impact

- Frontend: a button and a method of the simulation form service; a new component for the notices, shown by the application shell.
- Browser tests: one for the offer. The other browser tests now see notices when their runs end.
- README: describes both.
- No new dependencies.
