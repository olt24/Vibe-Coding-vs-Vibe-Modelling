# Proposal

## Why

Schedules can be created and seen in the calendar, but not looked at in detail, corrected, confirmed or removed, and what is due next cannot be seen at a glance.

## What Changes

- The scheduling overview lists, beside the calendar, the next confirmed schedules and the unconfirmed ones.
- Selecting a calendar entry shows the schedule's details, from which it can be edited or deleted.
- `PUT` and `DELETE /api/schedules/{id}` change and remove schedules; saving may confirm a schedule's time.
- `GET /api/schedules` also gives each schedule's next occurrence.
- `README.md` documents this.

## Capabilities

### New Capabilities
- `schedule-management`: the schedule lists, details, editing and deleting in the UI.

### Modified Capabilities
- `schedules`: next occurrence, updating and deleting.

## Impact

- Backend: two endpoints and one derived field in `scheduling/`.
- Frontend: two lists and two dialogs in `scheduling/`; the creation form's fields become a component of their own.
- Covers SRS SCH-3, SCH-4, SCH-5, DAT-2, GEN-2 and the rest of AC-13. Slot suggestions follow in the next change.
