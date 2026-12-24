# Proposal

## Why

Schedules can be created and seen in the calendar, but not looked at closely, changed or removed, and nothing shows which ones are due next or still need a time (SCH-3, SCH-4, SCH-5, AC-13).

## What Changes

- Backend: `PUT /api/schedules/{id}` (all SCH-1 fields, the start date and time, `applyToMonitoring`, optional `timePicked`) and `DELETE /api/schedules/{id}`, both pushing `schedules`. Saving confirms a schedule if it already was confirmed, if its time of day changed or if a time was picked; otherwise it stays unconfirmed.
- `nextOccurrence` (first occurrence at or after now, from the backend clock, not limited by the horizon) in every schedule's JSON.
- UI beside the calendar: up to 3 confirmed schedules by next occurrence and up to 3 unconfirmed ones in creation order with a warning mark and an edit action; the lists refetch every 60 s and on `schedules` messages.
- Selecting a calendar occurrence opens the schedule's details with Edit and Delete; an edit dialog changes all fields with the same validation.

## Capabilities

### New Capabilities
- `schedule-edit-api`: update, delete, the confirmation rule and the next occurrence.
- `schedule-lists-and-editing-ui`: the two lists, the details and the edit dialog.

### Modified Capabilities

## Impact

- Backend: `ScheduleRequestParser`, `OccurrenceCalculator.next`, `ScheduleRepository`, `ScheduleService`, `ScheduleController`, `Schedule.View`. Frontend: models, `ScheduleService`, pure list functions, two dialogs, the overview layout.
- Covers SRS: SCH-3, SCH-4, SCH-5, DAT-2, AC-13 (including "listed as unconfirmed").
