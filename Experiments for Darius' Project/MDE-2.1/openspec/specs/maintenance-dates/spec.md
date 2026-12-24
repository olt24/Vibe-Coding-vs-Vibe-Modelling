# maintenance-dates Specification

## Purpose

Defines the occurrences of a schedule that the transfer to monitoring needs: the latest one at or before now and the earliest one after now, over the unlimited series with the date rules of the calendar.

## Requirements
### Requirement: Occurrence series
The occurrences of a schedule SHALL be its start plus k times its interval for k from 0, without the horizon of the calendar. Hours, days and weeks SHALL be wall-clock arithmetic in local time; months and years SHALL keep the day of the month of the start and use the last day of a shorter month, each occurrence computed from the start and not from the one before.

#### Scenario: Months from the 31st
- **WHEN** a schedule starts on 31 January 08:00 with an interval of 1 month
- **THEN** its occurrences are 31 January, 28 February (29 in a leap year), 31 March and 30 April, each at 08:00

#### Scenario: Beyond the calendar horizon
- **WHEN** a schedule started five years ago with an interval of 1 year
- **THEN** its latest occurrence at or before now is found although it lies more than two years after the start

### Requirement: Latest and earliest occurrence around now
The latest occurrence SHALL be the last one at or before now and the earliest SHALL be the first one after now, with now to the minute in local time. Before the start there is no latest occurrence and the earliest is the start.

#### Scenario: Between two occurrences
- **WHEN** a schedule starts 10 days ago at 00:00 with an interval of 30 days
- **THEN** its latest occurrence is that start and its earliest is 20 days from now at 00:00

#### Scenario: Exactly now
- **WHEN** an occurrence falls on the minute that is now
- **THEN** it is the latest occurrence, and the earliest is the one after it

#### Scenario: Before the start
- **WHEN** a schedule starts tomorrow
- **THEN** it has no latest occurrence and its earliest is its start

#### Scenario: A weekly series
- **WHEN** a schedule started on a Thursday at 06:00 with an interval of 1 week and now is the following Saturday
- **THEN** the latest occurrence is that Thursday and the earliest the Thursday after

#### Scenario: Equal to the calendar
- **WHEN** the same schedule is looked at in the calendar and by the transfer
- **THEN** the occurrences on the same days agree

### Requirement: Impossible series
A schedule whose interval is not positive, whose start is not a date and time, or whose occurrences leave the range of dates SHALL have no latest and no earliest occurrence and SHALL not stop the transfer.

#### Scenario: A huge interval
- **WHEN** a schedule has an interval of a billion years
- **THEN** it has no occurrence after its start and the transfer goes on with the other schedules
