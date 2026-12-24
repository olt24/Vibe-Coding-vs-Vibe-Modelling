# Proposal

## Why

When fixing the time of a schedule the user has no help choosing one that disturbs production little. SCH-6 asks for a daily throughput profile around a peak window and up to two suggested slots.

## What Changes

- New `GET /api/schedules/suggestions` computing the daily profile and the best and alternative slot (SRS steps 1-4).
- The edit dialog gets a peak window (default 08:00-16:00, not stored), a chart of the profile with window and slots, and the suggested slots with time range and depletion.
- Picking a slot sets the start's time of day and marks the edit as "time picked", which confirms the schedule on save.

## Capabilities

### New Capabilities
- `slot-suggestions`: the profile and slot calculation, and choosing a suggested slot while editing.

### Modified Capabilities
<!-- none: the confirmation rule already covers a picked time -->

## Impact

- Backend: `scheduling` (suggestion calculation, endpoint).
- Frontend: edit dialog, a chart component using the already listed Plotly package.
- Tests and README.
