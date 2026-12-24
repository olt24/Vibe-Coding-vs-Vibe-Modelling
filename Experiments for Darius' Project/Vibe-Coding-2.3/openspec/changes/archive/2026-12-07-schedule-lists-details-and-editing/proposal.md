# Proposal

## Why

Schedules can be created and seen in the calendar, but not confirmed, changed or removed, and the user cannot see what is coming up. SCH-3 to SCH-5 ask for lists beside the calendar, occurrence details and editing.

## What Changes

- Beside the calendar: up to 3 confirmed schedules by next occurrence and up to 3 unconfirmed ones in creation order, each openable for editing.
- Selecting a calendar occurrence shows the schedule's details with Edit and Delete.
- An edit dialog changes all fields, the start date and time and "apply to monitoring"; saving confirms the schedule under the SCH-5 rule.
- New `PUT` and `DELETE /api/schedules/{id}`; the schedule list carries each schedule's next occurrence.

## Capabilities

### New Capabilities
- `schedule-editing`: the lists, occurrence details, editing and deleting in the scheduling view.

### Modified Capabilities
- `schedule-management`: next occurrence, update with the confirmation rule, delete, and `schedules` messages for every change.

## Impact

- Backend: `scheduling` (controller, service, repository, parser, occurrences).
- Frontend: `scheduling/` (lists, two dialogs, selectable calendar entries).
- Tests and README. Slot suggestions (step 18) and the transfer to monitoring (step 19) are not included.
