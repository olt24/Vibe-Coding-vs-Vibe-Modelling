# schedule-management Specification

## Purpose

Defines how schedules are listed, looked at, edited and deleted on the scheduling overview.

## Requirements

### Requirement: Next confirmed schedules
Beside the calendar the UI SHALL list up to 3 confirmed schedules ordered by next occurrence, each with machine, duration and the date and time of that occurrence (SCH-3).

#### Scenario: More than three
- **WHEN** five confirmed schedules exist
- **THEN** the three due soonest are listed, soonest first

### Requirement: Unconfirmed schedules
Beside the calendar the UI SHALL list up to 3 unconfirmed schedules in creation order, each with machine, duration, a warning mark and an action that opens it for editing (SCH-3, I-20).

#### Scenario: AC-13
- **WHEN** the AC-13 schedule has been created
- **THEN** it is listed as unconfirmed

### Requirement: Lists stay current
The lists SHALL be loaded again every 60 s, on every `schedules` message and after a reconnect (GEN-2).

#### Scenario: Time passes
- **WHEN** a listed occurrence has passed
- **THEN** within a minute the list shows the following one

### Requirement: Details of an occurrence
Selecting a calendar entry SHALL show the schedule's description, machine, start, duration, interval, whether it is applied to monitoring and, if unconfirmed, a hint to fix its time, with actions to edit and to delete it (SCH-4).

#### Scenario: Unconfirmed
- **WHEN** an entry of an unconfirmed schedule is selected
- **THEN** the details include the hint

### Requirement: Editing
The edit dialog SHALL change every field of a new schedule, the start date and time and "apply to monitoring", with the checks of creation (SCH-5). Saving SHALL close it.

#### Scenario: Time set
- **WHEN** the time of an unconfirmed schedule is changed and saved
- **THEN** it moves to the confirmed list

#### Scenario: Invalid
- **WHEN** the duration is emptied and saved
- **THEN** a message names it and nothing is sent

### Requirement: Deleting
Delete SHALL ask once more before the schedule is removed.

#### Scenario: Deleted
- **WHEN** Delete is used and confirmed
- **THEN** the schedule disappears from calendar and lists without a reload

### Requirement: Schedules that are gone
If a shown or edited schedule no longer exists, the dialog SHALL say so, and a refused action SHALL show the backend's message.

#### Scenario: Deleted elsewhere
- **WHEN** a schedule is deleted while its details are open
- **THEN** they say that it no longer exists
