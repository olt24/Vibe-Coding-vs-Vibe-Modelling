# Proposal

## Why

The backend can suggest parameters, but a user cannot ask for them, compare them with a run's values or start a run from them (OPT-1, OPT-2, OPT-4, OPT-5).

## What Changes

- A section "Suggest parameters" in the run view: what to keep fixed, a button that requests suggestions, a choice of the three goals and a table of current against suggested values.
- "Use these values" opens the simulation page filled with the suggested parameters.
- The request of a view is discarded when it is no longer looked at.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `optimization`: requesting, looking at and using suggestions in the application.

## Impact

`gui.RunView`, `gui.Simulation`, a small helper for the hand-over. No change of stored data or of the backend.
