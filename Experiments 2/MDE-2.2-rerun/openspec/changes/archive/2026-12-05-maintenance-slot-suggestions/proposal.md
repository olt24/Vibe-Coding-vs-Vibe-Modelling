# Proposal

## Why

When fixing the time of a maintenance, nothing tells the user when it would hurt production least.

## What Changes

- The schedule editor takes a peak window and shows the daily throughput profile with that window.
- It suggests up to two slots for the maintenance's duration, with the throughput each would cost.
- Picking a slot sets the time of day of the start and confirms the schedule on saving.

## Capabilities

### New Capabilities
- `maintenance-slot-suggestions`: the profile of a day, the slots suggested from it and picking one in the editor.

### Modified Capabilities

## Impact

- Frontend GUI, logic and tests; the first chart, with its serialisers registered in `frontend/config`; README.
- No change to the model or the backend.
