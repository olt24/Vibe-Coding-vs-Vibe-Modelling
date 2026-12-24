## ADDED Requirements

### Requirement: Upcoming confirmed schedules
Beside the calendar the overview SHALL list up to 3 confirmed schedules ordered by their next occurrence, which is the first at or after now without a horizon, each with machine, duration and the date and time of that occurrence.

#### Scenario: Order and limit
- **WHEN** four confirmed schedules exist
- **THEN** the three with the earliest next occurrences are listed, soonest first

#### Scenario: Beyond the calendar horizon
- **WHEN** a confirmed schedule started more than two years ago
- **THEN** it is listed with its next occurrence from now

### Requirement: Unconfirmed schedules
Beside the calendar the overview SHALL list up to 3 unconfirmed schedules in order of creation, oldest first, each with machine, duration, a warning mark and an action that opens it for editing.

#### Scenario: Oldest first
- **WHEN** four unconfirmed schedules exist
- **THEN** the three created first are listed in that order

#### Scenario: Editing from the list
- **WHEN** the user uses the edit action of a listed schedule
- **THEN** the editor opens with its values

### Requirement: Occurrence details
Selecting an occurrence in the calendar SHALL show the schedule's description, machine, start, duration and interval and whether it is applied to monitoring, with actions to edit and to delete it, and for an unconfirmed schedule a hint to fix its time.

#### Scenario: Unconfirmed occurrence
- **WHEN** the user selects an occurrence of an unconfirmed schedule
- **THEN** its details and the hint are shown

### Requirement: Editing a schedule
The editor SHALL change description, machine, start date, start time, duration with unit, interval with unit and the apply-to-monitoring flag, starting from the stored values. The same fields as at creation are required and checked, and the start time MUST be a time of day. Invalid input MUST change nothing, in the editor and in the save operation, which addresses the schedule by its identifier.

#### Scenario: Invalid save
- **WHEN** the user saves with an empty description or the save operation is called with a duration of 0 or an unknown identifier
- **THEN** a message or a failure results and no schedule changes

#### Scenario: Changed values
- **WHEN** the user changes the machine and the interval and saves
- **THEN** calendar and lists show the new values

### Requirement: Confirmation
Saving SHALL mark a schedule confirmed if it already was, if the saved time of day differs from the stored one, or if the save operation is told that a time was picked. A confirmed schedule MUST NOT become unconfirmed.

#### Scenario: New time
- **WHEN** the user saves the unconfirmed "Belt check" with the start time 08:30
- **THEN** it is confirmed, its warning marks disappear and it moves to the confirmed list

#### Scenario: Only the date changes
- **WHEN** an unconfirmed schedule is saved with another date and the same time
- **THEN** it stays unconfirmed

#### Scenario: Picked time
- **WHEN** the save operation is told that a time was picked and the time is unchanged
- **THEN** the schedule is confirmed

#### Scenario: Confirmed stays confirmed
- **WHEN** a confirmed schedule is saved without a change
- **THEN** it stays confirmed

### Requirement: Deleting a schedule
The user SHALL be able to delete a schedule from its details. The delete operation SHALL address it by its identifier and fail for an unknown one. A deleted schedule SHALL disappear from calendar, lists and export without reload, also in other open views.

#### Scenario: Delete
- **WHEN** the user deletes a schedule from its details
- **THEN** the details close and no view shows the schedule any more
