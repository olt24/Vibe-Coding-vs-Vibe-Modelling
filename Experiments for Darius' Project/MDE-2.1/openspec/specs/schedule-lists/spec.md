# schedule-lists Specification

## Purpose

Defines the two lists beside the scheduling calendar, the confirmed schedules ordered by their next occurrence and the unconfirmed ones with their warning mark, and how the next occurrence of a schedule is found.

## Requirements
### Requirement: Next occurrence
The next occurrence of a schedule SHALL be the first occurrence (its start plus k times its interval, k from 0) at or after now. Unlike the calendar it SHALL use the unlimited series: the horizon of two years does not limit it. Now is the local time of the machine running DTPS, to the minute.

#### Scenario: Before the start
- **WHEN** a schedule starts tomorrow at 08:00
- **THEN** its next occurrence is tomorrow at 08:00

#### Scenario: Weekly
- **WHEN** a schedule started on a Thursday at 00:00 with an interval of 1 week and it is the following Saturday
- **THEN** its next occurrence is the Thursday after

#### Scenario: Exactly now
- **WHEN** an occurrence falls on the minute that is now
- **THEN** it is the next occurrence

#### Scenario: Beyond the horizon
- **WHEN** a schedule started three years ago with an interval of 1 year
- **THEN** its next occurrence is found in the series although it lies beyond two years after the start

#### Scenario: Months
- **WHEN** a schedule starts on 31 January with an interval of 1 month and it is 1 March
- **THEN** its next occurrence is 31 March

### Requirement: Confirmed schedules
Beside the calendar the overview SHALL list up to 3 confirmed schedules, ordered by their next occurrence with the soonest first, each with its machine, its duration and the date and time of its next occurrence. Schedules with the same next occurrence SHALL keep the order of their creation. A schedule that is not confirmed SHALL not be in this list.

#### Scenario: Limit and order
- **WHEN** five confirmed schedules exist
- **THEN** the three with the soonest next occurrence are listed, soonest first

#### Scenario: Fewer than three
- **WHEN** one confirmed schedule exists
- **THEN** one entry is listed

#### Scenario: Entry
- **WHEN** a confirmed schedule of the machine ConveyorBelt #1 with a duration of 30 minutes has its next occurrence on 24 December at 08:00
- **THEN** its entry shows the machine, 30 minutes and 2026-12-24 08:00

### Requirement: Unconfirmed schedules
Beside the calendar the overview SHALL list up to 3 unconfirmed schedules in the order of their creation, oldest first, each with its machine, its duration, a warning mark and an action that opens the schedule for editing.

#### Scenario: AC-13
- **WHEN** the schedule "Belt check" has been created
- **THEN** it is listed as unconfirmed with its machine ConveyorBelt #1, 30 minutes and the warning mark, and it is not in the confirmed list

#### Scenario: Limit and order
- **WHEN** five unconfirmed schedules exist
- **THEN** the three created first are listed in the order of their creation

#### Scenario: Opening for editing
- **WHEN** the action of an entry is used
- **THEN** the schedule opens in the editing form

### Requirement: Lists follow the data
The two lists SHALL update without reloading the page when a schedule is created, saved, confirmed or deleted.

#### Scenario: Confirming moves a schedule
- **WHEN** an unconfirmed schedule is saved with a new time of day
- **THEN** it leaves the unconfirmed list and enters the confirmed list

#### Scenario: Deleting
- **WHEN** a listed schedule is deleted
- **THEN** it leaves its list and the next schedule takes its place if there is one
