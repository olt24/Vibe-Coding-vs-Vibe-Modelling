# Proposal

## Why

The time-planning view is the last scheduling view and still empty. As a prototype it lets the user pick a machine, see a simulated hourly throughput timeline of the current month, see the best and second-best maintenance hours, review all schedules read-only and try a suggested hour as a draft, without changing any schedule (SCH-9, AC-16).

## What Changes

- Backend `GET /api/schedules/timeline?machine=<scheduleKey>`: a deterministic simulated timeline of the current month (one point per hour), with throughput, error rate and score per hour, and the best and second-best hour (steps 5 and 6 of the SRS).
- UI at `/scheduling/time-planning`: a machine picker, a Plotly timeline with the best hours marked, cards for the best and second-best hour with date, one-hour range, throughput and error rate, a read-only list of all schedules, and an Apply action that records a draft shown only on this view.
- Applying creates and changes no schedule and calls no write endpoint.

## Capabilities

### New Capabilities
- `timeline-api`: the generator and its endpoint.
- `time-planning-view`: the view, the best hours, the read-only schedules and the draft.

### Modified Capabilities

## Impact

- New `TimelineGenerator` and an endpoint in the `scheduling` package; `TimePlanningComponent`, a chart helper, tests; README. Covers SRS: SCH-9, AC-16.
