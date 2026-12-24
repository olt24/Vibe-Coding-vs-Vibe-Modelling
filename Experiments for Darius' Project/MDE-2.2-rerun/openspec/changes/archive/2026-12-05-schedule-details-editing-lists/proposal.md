# Proposal

## Why

Schedules can be created but not looked at, changed or removed, and nothing shows what is due next or which schedules still lack a time.

## What Changes

- Beside the calendar, two short lists: the next confirmed schedules and the unconfirmed ones.
- A calendar entry opens the details of its schedule, with editing and deleting.
- Editing covers every field, the start time and applying to monitoring, and confirms a schedule when its time of day changes.
- The scheduling service gets operations to save and to delete a schedule by its identifier.

## Capabilities

### New Capabilities
- `schedule-lists`: the confirmed and unconfirmed lists beside the calendar.
- `schedule-editing`: details of a schedule, saving with the confirmation rules, deleting, and views that follow.

### Modified Capabilities

## Impact

- `models/Dtps.umlp` (two service operations; backend restart), backend commands and rules, frontend GUI, logic and tests, `styles.scss`, README.
