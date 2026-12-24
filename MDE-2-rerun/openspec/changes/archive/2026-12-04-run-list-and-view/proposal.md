# Proposal

## Why

Runs are stored but cannot be looked at: there is no list of runs, no view of one run, and the banner of an ended run cannot open its results (ANA-1, ANA-3, SIM-10).

## What Changes

- A page "Runs" listing stored runs newest first, 50 at a time with "Show more".
- A page per run, `gui/RunView/<id>`, with its parameters and stored results, and a "not found" message for unknown IDs.
- The banner button "Open results" is enabled, and a run that ends while the application is open is offered once in a dialog.
- The backend hands out the IDs of the newest runs, so that no view loads all runs (PER-5).
- Fix: old activity samples are dropped also when the backend has let them go from memory, which a large database causes.

## Capabilities

### New Capabilities
- `run-analysis`: listing stored runs and showing one of them.

### Modified Capabilities
- `run-progress`: the ended-run message opens the results, and they are offered when a run ends.
- `twin-persistence`: the limit of live activity samples holds with a large database too.

## Impact

`models/Ftdt.umlp` (new service method; no change of stored data), `ftdt.commands`, `ftdt.sim`, `FtdtMock`, new pages `gui.RunList` and `gui.RunView`, `RunBanner`, navigation.
