# schedule-editing Specification

## Purpose
Defines how the scheduling view lists upcoming and unconfirmed schedules and lets the user inspect, change and delete a schedule.

## ADDED Requirements

### Requirement: Confirmed list
Beside the calendar the view SHALL list up to 3 confirmed schedules ordered by next occurrence, each with machine, duration and the date and time of that occurrence.

#### Scenario: More than three
- **WHEN** five confirmed schedules exist
- **THEN** the three with the earliest next occurrences are listed, earliest first

### Requirement: Unconfirmed list
Beside the calendar the view SHALL list up to 3 unconfirmed schedules in creation order, each with machine, duration, a warning mark and an action that opens it for editing.

#### Scenario: New schedule
- **WHEN** the only schedule was just created
- **THEN** it is listed as unconfirmed with a warning mark

### Requirement: Current lists
The lists SHALL update when schedules change, after a reconnect and at least every 60 seconds.

#### Scenario: Time passes
- **WHEN** the next occurrence of a listed schedule has passed
- **THEN** within a minute the list shows the following occurrence

### Requirement: Occurrence details
Selecting an occurrence in the calendar SHALL show the schedule's description, machine, start, duration, interval and whether it is applied to monitoring, a hint to fix its time if it is unconfirmed, and actions to edit and delete it.

#### Scenario: Unconfirmed occurrence
- **WHEN** the user selects an occurrence of an unconfirmed schedule
- **THEN** its details and the hint are shown

### Requirement: Edit dialog
Editing SHALL offer description, machine, start date, start time (entered freely), duration with unit, interval with unit and "apply to monitoring", prefilled with the stored values. Invalid input SHALL be reported and save nothing.

#### Scenario: Confirm by time
- **WHEN** the user changes the time of an unconfirmed schedule and saves
- **THEN** it moves to the confirmed list and loses its warning mark

#### Scenario: Missing time
- **WHEN** the time field is empty and the user saves
- **THEN** a message names the time and no request is sent

### Requirement: Delete action
Deleting SHALL ask for a second confirmation, then remove the schedule from the calendar and lists.

#### Scenario: Delete from details
- **WHEN** the user presses Delete and confirms
- **THEN** the details close and no occurrence of the schedule remains
