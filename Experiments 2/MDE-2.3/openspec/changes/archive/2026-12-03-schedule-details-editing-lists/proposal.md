## Why

Schedules can be created and seen in the calendar, but there is no overview of what comes next or what still needs a time, and a schedule can be neither looked into, changed nor removed (SRS SCH-3 to SCH-5).

## What Changes

- Beside the calendar: up to three confirmed schedules by next occurrence and up to three unconfirmed ones, oldest first, the latter with an action that opens them for editing.
- Selecting an occurrence in the calendar shows the schedule's details with edit and delete.
- An editor changes every field, the start date and time and whether the schedule is applied to monitoring; saving confirms the schedule under the rules of SCH-5.
- `SchedulingService` gains `saveSchedule` and `deleteSchedule`, which address a schedule by its identifier.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `maintenance-scheduling`: adds the lists, the details, editing with confirmation, and deletion.

## Impact

- `models/Dtps.umlp` (two service operations), `dtps.schedules`, two commands and the bridge.
- The scheduling overview gets side lists and a dialog with details and editor; calendar occurrences become selectable.
- New tests on both sides.
