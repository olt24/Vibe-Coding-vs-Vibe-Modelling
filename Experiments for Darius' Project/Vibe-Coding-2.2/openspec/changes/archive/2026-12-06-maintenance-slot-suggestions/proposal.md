# Proposal

## Why

Choosing a good maintenance time by hand is guesswork. While editing a schedule the user should see how busy the machine is over the day and get the best and an alternative slot for the schedule's duration (SCH-6, SCH-5, AC-14).

## What Changes

- Backend `GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=`: the daily throughput profile around a peak window and up to two suggested slots, each with its time range and throughput depletion, computed by steps 1 to 4 of the SRS.
- Edit dialog: a peak window (default 08:00 to 16:00, not stored), a Plotly chart of the profile with the window and the suggested slots, and the two suggestions for the duration currently in the form; picking one sets only the time of day of the start and marks the save as `timePicked`.

## Capabilities

### New Capabilities
- `slot-suggestions-api`: the profile and slot calculation and its endpoint.
- `slot-suggestions-ui`: the peak window, the chart, the suggestions and picking one.

### Modified Capabilities

## Impact

- New `SlotSuggestions` and an endpoint in the `scheduling` package; the schedule edit dialog gains a section; Plotly is loaded on demand.
- Covers SRS: SCH-5, SCH-6, AC-14.
