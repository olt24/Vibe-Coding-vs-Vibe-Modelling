# schedule-editing Specification

## Purpose
Defines how the details of a schedule are shown, how it is edited and deleted, when it becomes confirmed, and that every view follows such changes.

## Requirements

### Requirement: Details of a schedule
Selecting a calendar entry SHALL show the schedule's description, machine, start, duration and interval, whether it is applied to monitoring and, if it is unconfirmed, a hint to fix its time, with actions to edit and to delete it.

#### Scenario: Unconfirmed schedule
- **WHEN** the user selects an entry of the AC-13 schedule
- **THEN** its details show the hint and the two actions

### Requirement: Editing
Editing SHALL change the description, machine, start date, start time, duration and its unit, interval and its unit and whether the schedule is applied to monitoring. Saving SHALL require what creating requires and a valid time of day; an invalid save SHALL change nothing, in the editor, which names the problem, and in the service.

#### Scenario: Invalid save
- **WHEN** the user saves with a duration of 0
- **THEN** a message names it and the schedule is unchanged

### Requirement: Confirmation
Saving SHALL mark a schedule confirmed if it already was, if the saved time of day differs from the stored one or if the save states that a time was picked. A confirmed schedule SHALL never become unconfirmed.

#### Scenario: New time
- **WHEN** the user saves the AC-13 schedule with another start time
- **THEN** it is confirmed and its warning marks are gone

#### Scenario: Date only
- **WHEN** the user changes only the start date of an unconfirmed schedule
- **THEN** it stays unconfirmed

#### Scenario: Picked time
- **WHEN** a save states that a time was picked and the time of day is unchanged
- **THEN** the schedule is confirmed

### Requirement: Deleting
Deleting SHALL remove the schedule with the given identifier and no other.

#### Scenario: Delete
- **WHEN** the user deletes a schedule in its details
- **THEN** it disappears from the calendar and the lists

#### Scenario: Deleted elsewhere
- **WHEN** the schedule of an open dialog is deleted in another window
- **THEN** the dialog says so and can be closed

### Requirement: Views follow changes
The calendar, the lists, the details and the export SHALL show a change of a schedule without reloading, also when it was made elsewhere.

#### Scenario: Edited in another window
- **WHEN** the start date of a schedule is changed in a second window
- **THEN** the calendar of the first moves its entries
