# schedule-calendar Specification

## Purpose
Defines the month calendar of the scheduling overview: the occurrences of the schedules, the navigation between months and the marks on the entries.

## Requirements

### Requirement: Occurrences of a schedule
A schedule SHALL occur at its start plus k times its interval, for every k from 0, up to and including two years after its start. Hours, days and weeks SHALL be added to the wall-clock time without daylight-saving shifts; occurrence k of a month or year interval SHALL be counted from the start and fall on the last day of its month where that month is shorter.

#### Scenario: Weekly for two years
- **WHEN** a schedule repeats every week
- **THEN** it has 105 occurrences, the first at its start

#### Scenario: Month end
- **WHEN** a monthly schedule starts on 31 January 2027
- **THEN** it occurs on 28 February, 31 March and 30 April 2027

#### Scenario: Leap day
- **WHEN** a yearly schedule starts on 29 February 2028
- **THEN** it occurs on 28 February 2029 and 28 February 2030, the last one

### Requirement: Month calendar
The scheduling overview SHALL show one month in weeks starting on Monday, with controls for the previous month, the next month and the month of today, which it shows first. Each day of the month SHALL show every occurrence on it with its time, description and machine, coloured by machine; several occurrences of one schedule on a day SHALL share one entry that lists their times.

#### Scenario: Navigation
- **WHEN** the user moves to the next month and then chooses today
- **THEN** the next month and then the current month are shown

#### Scenario: Hourly schedule
- **WHEN** a schedule repeats every 6 hours from 00:00
- **THEN** each following day shows it once with 00:00, 06:00, 12:00 and 18:00

#### Scenario: New schedule
- **WHEN** a schedule is created while the calendar is shown
- **THEN** its occurrences appear without reloading

### Requirement: Warning on unconfirmed schedules
Occurrences of a schedule that is not confirmed SHALL carry a warning mark.

#### Scenario: AC-13 in the calendar
- **WHEN** the user has created "Belt check" from date D every week
- **THEN** D and the same weekday of each following week show it with a warning mark
