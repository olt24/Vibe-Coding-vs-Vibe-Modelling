# schedule-lists-and-editing-ui Specification

## Purpose
Defines the lists beside the calendar (confirmed by next occurrence, unconfirmed in creation order), the occurrence details dialog and the edit dialog of the scheduling overview.

## Requirements

### Requirement: Confirmed list
Beside the calendar the UI SHALL list up to 3 confirmed schedules ordered by next occurrence, each with its machine, its duration and the date and time of that occurrence.

#### Scenario: Order and limit
- **WHEN** four confirmed schedules have next occurrences on days 5, 2, 9 and 3
- **THEN** the list shows those on days 2, 3 and 5

### Requirement: Unconfirmed list
Beside the calendar the UI SHALL list up to 3 unconfirmed schedules in creation order, each with its machine, its duration, a warning mark and an action that opens it for editing.

#### Scenario: Unconfirmed schedule
- **WHEN** a schedule has just been created
- **THEN** it is listed as unconfirmed with a warning mark

### Requirement: Lists stay current
The lists SHALL be fetched again every 60 seconds, after a `schedules` message and after a reconnect.

#### Scenario: Another client edits
- **WHEN** a `schedules` message arrives
- **THEN** both lists are fetched again

### Requirement: Occurrence details
Selecting an occurrence in the calendar SHALL show the schedule's description, machine, start, duration, interval, whether it is applied to monitoring, for an unconfirmed schedule a hint to fix its time, and actions to edit and to delete it. Delete SHALL ask for a confirmation before it deletes.

#### Scenario: Details
- **WHEN** an occurrence of "Belt check" is selected
- **THEN** its description, machine, start, duration and interval are shown with Edit and Delete

#### Scenario: Unconfirmed hint
- **WHEN** the schedule is unconfirmed
- **THEN** a hint to fix its time is shown

### Requirement: Edit dialog
The edit dialog SHALL change the description, machine, start date and time, duration with unit, interval with unit and whether the schedule is applied to monitoring, with the validation of the create form; invalid input SHALL show a message and save nothing.

#### Scenario: Edit the time
- **WHEN** the time of an unconfirmed schedule is changed to 06:30 and saved
- **THEN** it moves from the unconfirmed list to the confirmed list

#### Scenario: Delete
- **WHEN** Delete is confirmed
- **THEN** the schedule disappears from the lists and the calendar
