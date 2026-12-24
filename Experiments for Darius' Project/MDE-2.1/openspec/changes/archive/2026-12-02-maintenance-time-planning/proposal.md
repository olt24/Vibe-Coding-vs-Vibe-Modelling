# Proposal

## Why

Maintenance has to be planned for hours when it costs the line the least. SRS SCH-9 asks for a prototype time-planning view that, for a chosen machine, shows a simulated hourly throughput timeline of the current month and suggests the best and second-best maintenance hour (steps 5 and 6 after SCH-9). The view is a stub today (a heading only).

## What Changes

- A timeline model (plain Java in `gui/logic`) computes, for a machine and a month, one point per hour from 00:00 on the first day to the end of the month: throughput (base by hour of day + machine offset 0-29 + 3 × month number + noise -50..50, at least 0) and error rate (base + 0.1 % × (offset mod 5) + noise -0.5..0.5 %, at least 0). Offset and noise come from the Park-Miller generator seeded by machine line index, year and month, so a machine and month always give the same values.
- Score = throughput × (1 + error rate as a fraction); the lowest score is the best hour, the next lowest the second-best, ties to the earlier hour (I-27).
- The time-planning view lets the user pick a machine, shows the timeline as a `GemTimeSeriesChart` (live toggle hidden), shows the best and second-best hour with date, one-hour range, throughput and error rate, and lists all schedules read-only.
- Each suggested hour has an apply action that records a draft shown on this view only (page state, not stored). It creates or changes no schedule and sends no command.

Out of scope: any storage of drafts, any change to schedules, commands or the model; the profile chart and slot suggestions of step 17.

## Capabilities

### New Capabilities

- `timeline-rules`: the simulated hourly timeline of a machine and month and the best and second-best hours.
- `time-planning-view`: the time-planning view: machine choice, timeline chart, suggested hours, read-only schedule list and the draft.

### Modified Capabilities

None.

## Impact

- Frontend only: new helper classes in `frontend/src/main/java/gui/logic` (a random generator, the timeline and its text), `gui/scheduling/TimePlanning.gui` and a Java class, `styles.scss` if needed, tests in `frontend/src/test/java`. No model, backend or command change; README and AGENTS.md notes.
