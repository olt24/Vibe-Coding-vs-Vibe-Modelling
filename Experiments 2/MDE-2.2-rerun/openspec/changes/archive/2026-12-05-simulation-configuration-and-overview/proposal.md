# Proposal

## Why

Runs can be started and are stored, but the user has no way to do either: the simulation overview is an empty page.

## What Changes

- The simulation overview gets a form for a new run with all parameters of SRS Table 3.3 and their defaults, which refuses configurations that cannot run with a message naming the problem.
- It lists all runs with their key values, updating by itself, with a filter by status and sorting by start time, status or name.

## Capabilities

### New Capabilities
- `simulation-overview`: how the user configures and starts a run and finds runs in the list.

### Modified Capabilities

## Impact

- Frontend GUI and hand-written Java under `frontend/src/main/`; frontend tests.
- No change to the model or the backend.
