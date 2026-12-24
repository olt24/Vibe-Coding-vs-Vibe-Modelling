## Why

After changing the simulation form there is no quick way back to the defaults (SIM-2). And when a run ends, nothing leads the analyst to its results: they have to know that the run view exists and find the run there (SIM-10).

## What Changes

- The simulation view gets a "Restore defaults" button, which sets the whole form back to the defaults of SRS Table 3.2.
- When a run ends, every open page shows, whatever view it is on, a notice with "Open results" and "Dismiss". The notice stays until one of the two is used. The page never changes view by itself.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `simulation-control`: gains requirements for restoring the defaults, and for the notice of an ended run: when and where it appears, how long it stays and what it must not do. No existing requirement changes.

## Impact

- Frontend only: the simulation view and the service that holds its form, and a new component in the app shell.
- The notice uses the existing `runEnded` WebSocket message; the backend, its API and the dependencies do not change.
- `src/testApp` gains a browser test; `README.md` describes both actions.
