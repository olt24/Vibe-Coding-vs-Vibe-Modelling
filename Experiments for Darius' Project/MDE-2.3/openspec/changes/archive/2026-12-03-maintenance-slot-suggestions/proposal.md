# Proposal

## Why

Maintenance should disturb production as little as possible, but the schedule editor gives no hint when that is (SCH-6, AC-14 of the SRS).

## What Changes

- The schedule editor gets a peak window (default 08:00-16:00, kept only while the editor is open) and a chart of the daily throughput profile with that window.
- Up to two suggested slots for the schedule's duration, each with time range and depletion in %, computed with steps 1-4 of the SRS.
- Picking a slot sets the time of day of the start and makes the next save confirm the schedule.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `maintenance-scheduling`: adds the throughput profile, the suggested slots and picking a slot.

## Impact

New plain Java helper in `gui.logic`, new component in `gui.scheduling`, changes to the schedule editor, first use of `GemLineChart` (its serialisers are registered in the application component). No model, command or backend change: the save operation already accepts "time was picked".
