# Proposal

## Why

SCH-9 asks for a time-planning prototype: an hourly view of a machine's month that points to the hours where maintenance would cost least. The view `/scheduling/time-planning` still shows only a title.

## What Changes

- New `GET /api/schedules/timeline?machine=` returning an hourly timeline of the current month (throughput and error rate, reproducible) and its best and second-best hour.
- The time-planning view lets the user pick a machine, shows the timeline as a chart, the two suggested hours and all schedules read-only.
- Applying a suggested hour records a draft that exists only in the open view; nothing is stored.

## Capabilities

### New Capabilities
- `time-planning`: the hourly timeline, the suggested hours and drafts.

### Modified Capabilities
<!-- none -->

## Impact

- Backend: `scheduling` (timeline, endpoint).
- Frontend: the time-planning view and its chart, reusing the Plotly loader.
- Tests and README. The values are generated, not measured: this is a prototype.
