# Proposal

## Why

When a schedule is edited, nothing helps to choose a time of day that disturbs production little.

## What Changes

- `GET /api/schedules/suggestions` computes the daily throughput profile for a peak window and up to two suggested slots for a duration.
- The edit dialog gets a peak window, a chart of the profile with the window and the slots, and the suggestions, which can be picked.
- Picking a slot sets the time of day and confirms the schedule on saving.
- `README.md` documents this.

## Capabilities

### New Capabilities
- `slot-suggestions`: the throughput profile, the suggested slots and picking one while editing.

### Modified Capabilities

None. Saving already confirms a picked time.

## Impact

- Backend: one calculation and endpoint in `scheduling/`.
- Frontend: a suggestions section in the edit dialog; Plotly is used for the first time, through a small shared chart component.
- Covers SRS SCH-6, the picking part of SCH-5 and AC-14.
