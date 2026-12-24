# schedule-editing Specification

## Purpose

Defines the details of a schedule's occurrence, editing it with the same checks as its creation, the rule that decides when a schedule counts as confirmed, and deleting it, by the commands that save and delete a schedule by identifier.

## Requirements
### Requirement: Occurrence details
Selecting an occurrence in the calendar SHALL show the details of its schedule: description, machine, start, duration with unit, interval with unit and whether it is applied to monitoring. While the schedule is unconfirmed the details SHALL carry a hint to fix its time. They SHALL offer actions to edit and to delete the schedule and a way to close them.

#### Scenario: A confirmed schedule
- **WHEN** an occurrence of a confirmed schedule is selected
- **THEN** its details are shown without the hint

#### Scenario: An unconfirmed schedule
- **WHEN** an occurrence of an unconfirmed schedule is selected
- **THEN** its details show the hint to fix its time

#### Scenario: Live
- **WHEN** the schedule is saved while its details are open
- **THEN** the details show the saved values

### Requirement: Editing a schedule
Editing SHALL change the description, the machine, the start date, the time of day of the start (entered freely as HH:mm), the duration with its unit, the interval with its unit and whether the schedule is applied to monitoring, with the checks of the create form applied to every field and the time of day as a real time of day. A save that fails a check SHALL change nothing and name the problem.

#### Scenario: A valid save
- **WHEN** the time is changed to 08:30 and the schedule is saved
- **THEN** the start of the schedule reads its date at 08:30 and the details show it

#### Scenario: An invalid save
- **WHEN** the description is blank, or the time is `25:00`, and the schedule is saved
- **THEN** the schedule is unchanged and the message names the problem

#### Scenario: Applying to monitoring
- **WHEN** the apply flag is switched on and saved
- **THEN** the schedule is marked as applied to monitoring

### Requirement: Confirmation
A save SHALL confirm the schedule if it already was confirmed, if the time of day differs from the time of day stored before the save, or if the save states that a time was picked. Otherwise an unconfirmed schedule SHALL stay unconfirmed, also when its date or any other field changed. A confirmed schedule SHALL never become unconfirmed.

#### Scenario: A new time of day
- **WHEN** an unconfirmed schedule stored at 00:00 is saved with the time 08:30
- **THEN** it is confirmed and its warning marks disappear

#### Scenario: A date only
- **WHEN** an unconfirmed schedule is saved with another date and the same time of day
- **THEN** it stays unconfirmed

#### Scenario: The same time entered again
- **WHEN** an unconfirmed schedule stored at 00:00 is saved with the time 00:00
- **THEN** it stays unconfirmed

#### Scenario: A time that was picked
- **WHEN** an unconfirmed schedule is saved with the same time of day and the flag that a time was picked
- **THEN** it is confirmed

#### Scenario: Confirmed stays confirmed
- **WHEN** a confirmed schedule is saved with any values that pass the checks
- **THEN** it is still confirmed

### Requirement: Saving and deleting by identifier
The commands to save and to delete a schedule SHALL address it by its identifier. A save or a delete for an identifier that no schedule has SHALL change nothing.

#### Scenario: Deleting
- **WHEN** a schedule is deleted
- **THEN** it is gone from the calendar and from both lists and the other schedules are unchanged

#### Scenario: An unknown identifier
- **WHEN** a save or a delete names an identifier that no schedule has
- **THEN** nothing changes

#### Scenario: A command that fails its checks
- **WHEN** the command is sent a duration of 0 or an unknown unit
- **THEN** the schedule is unchanged

### Requirement: Live views
The calendar, the lists and the open details SHALL update without reloading the page when a schedule is saved, confirmed or deleted; the details of a schedule that has been deleted SHALL close.

#### Scenario: Deleted while open
- **WHEN** the schedule whose details are open is deleted
- **THEN** the details close and its occurrences leave the calendar
