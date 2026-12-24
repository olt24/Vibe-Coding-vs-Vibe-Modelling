# Proposal

## Why

Two things take more effort than they should. After changing the parameters, a user can only get the defaults back by typing them or reloading the page. And when a run ends, nothing leads to its results: the user has to notice the end and find the run in the list (SRS SIM-2, SIM-10).

## What Changes

- A button on `/simulation` restores every parameter's default.
- When a run ends, at T or by stop, every open UI shows an offer to open that run's results, on whatever view it is. The offer stays until it is opened or dismissed, and the view never changes by itself.

## Capabilities

### New Capabilities

### Modified Capabilities
- `simulation-view`: adds restoring the defaults.
- `web-ui-shell`: adds the offer at the end of a run.

## Impact

- Frontend only. The backend already sends `runEnded` once a run's results are stored, which the UI so far ignores.
- A new browser test. No change to the backend or its API.
