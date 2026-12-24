# schedule-creation Specification

## Purpose

Defines schedules as data and how one is created: the attributes of a schedule, the machine keys, the checks that refuse invalid input in the form and in the command, and what a created schedule starts with.

## Requirements

### Requirement: A schedule is data
A schedule SHALL be held as a `Schedule` with a description, the machine as its schedule key, a duration with its unit, an interval (`repeatEvery`) with its unit, a start time, whether its time is confirmed (`exactTimeSpecified`) and whether it is applied to monitoring (`applyToMonitoring`), with the attributes of SRS Table 5.1.

#### Scenario: Attributes
- **WHEN** a schedule is read by a client
- **THEN** it holds these attributes and its unit values are among the allowed ones

### Requirement: Values of a schedule
The start time of a schedule SHALL be text of the form `yyyy-MM-ddTHH:mm` in local time. The duration unit SHALL be minutes or hours, and the interval unit hours, days, weeks, months or years.

#### Scenario: Allowed units
- **WHEN** the units of a schedule are read
- **THEN** the duration unit is minutes or hours and the interval unit is hours, days, weeks, months or years

### Requirement: Machine keys
A schedule SHALL name its machine by the schedule key of SRS Table 1.2: `sortingLine`, `vacuumGripper1`, `conveyorBelt`, `vacuumGripper2`, `multiProcessing` or `highBay`. The form SHALL offer the six machines by their display names and store the key.

#### Scenario: Keys and names
- **WHEN** the machine choices are read
- **THEN** they are the six machines of Table 1.2 in line order, each with its display name and its schedule key

### Requirement: Creating a schedule
Creating a schedule SHALL take a description, a machine key, a start date, a duration with unit and an interval with unit, and create a `Schedule` that starts at 00:00 of its date, is unconfirmed and is not applied to monitoring. All fields are required.

#### Scenario: AC-13 schedule
- **WHEN** the schedule "Belt check" is created for `conveyorBelt` from a date D, 30 minutes, every 1 week
- **THEN** a schedule exists with start time `D` followed by `T00:00`, duration 30 minutes, repeat 1 week, unconfirmed and not applied to monitoring

#### Scenario: Several schedules
- **WHEN** two schedules are created
- **THEN** both exist and are kept in the order of their creation

### Requirement: Invalid input creates nothing
The form SHALL check its input before sending it, and the command SHALL check it again: a blank description, a machine that is none of the six keys, a start date that is empty or not a real calendar date, a duration or an interval that is not a positive whole number, and a unit that is not an allowed one SHALL create nothing and SHALL name the problem.

#### Scenario: Refused in the form
- **WHEN** the description is blank and the form is submitted
- **THEN** a message says the description is blank, nothing is sent and the number of schedules is unchanged

#### Scenario: Refused by the command
- **WHEN** the command is sent a duration of 0, a start date of 31 February, an unknown machine key or a unit `years` for the duration
- **THEN** no schedule is created

#### Scenario: Numbers
- **WHEN** the duration or the interval is empty, negative, 0, written with a decimal point or text
- **THEN** the form names the field and creates nothing

### Requirement: The form clears
After a schedule has been created, the form SHALL clear to its empty state, ready for the next one; after a refusal it SHALL keep what was entered and show the messages.

#### Scenario: Cleared
- **WHEN** a schedule was created from the form
- **THEN** all fields are empty again and no message is shown

#### Scenario: Kept after a refusal
- **WHEN** the form is refused
- **THEN** the entered values are still there
