# schedule-calendar Specification

## Purpose

Defines the month calendar of the scheduling overview, which occurrences it shows and how they are marked and coloured, and the export of all schedules as a CSV file.

## Requirements

### Requirement: Occurrences of a schedule
The occurrences of a schedule SHALL be its start plus k times its interval for k = 0, 1, 2, ... with the time of day of its start, from the start up to and including the start plus two years. The occurrence k is computed from the start, not from occurrence k - 1. Intervals in hours, days and weeks are wall-clock arithmetic without a daylight-saving shift. Intervals in months and years keep the day of the month of the start and, where the target month is shorter, use its last day.

#### Scenario: Weekly for two years
- **WHEN** a schedule starts on a date D at 00:00 with an interval of 1 week
- **THEN** it has 105 occurrences, the first at D 00:00 and the last at D plus 728 days

#### Scenario: Month end
- **WHEN** a schedule starts on 31 January with an interval of 1 month
- **THEN** its occurrences fall on 31 Jan, 28 Feb (29 Feb in a leap year), 31 Mar, 30 Apr, 31 May and 30 Jun

#### Scenario: From the start, not from the last occurrence
- **WHEN** a schedule starts on 31 January with an interval of 1 month
- **THEN** the occurrence in March is on the 31st, not the 28th

#### Scenario: Leap day
- **WHEN** a schedule starts on 29 February of a leap year with an interval of 1 year
- **THEN** its occurrences are on 29 February of the next leap year in range and on 28 February of the other years, and the last one is no later than the start plus two years

#### Scenario: Horizon end is included
- **WHEN** an occurrence falls exactly on the start plus two years
- **THEN** it is shown; the next one is not

#### Scenario: Each unit
- **WHEN** a schedule has an interval of 6 hours, 2 days, 3 weeks, 2 months or 1 year
- **THEN** its occurrences are 6 hours, 2 days, 21 days, 2 months and 1 year apart from the start

### Requirement: Month calendar
The scheduling overview SHALL show a month calendar with weeks starting on Monday, with previous, next and today navigation. It SHALL show the month of today when opened, and every occurrence of every schedule in the shown month on its day, labelled with the schedule's description and machine and its time. The calendar SHALL follow schedules that are created while it is open.

#### Scenario: Navigation
- **WHEN** next, previous and today are used
- **THEN** the month moves forward, backward and back to the month of today, across year ends

#### Scenario: A new schedule
- **WHEN** a schedule is created while the calendar is open
- **THEN** its occurrences appear in the shown month without reloading the page

#### Scenario: AC-13 on the calendar
- **WHEN** the schedule "Belt check" from a date D is created and the month of D is shown
- **THEN** an occurrence labelled "Belt check" and the machine ConveyorBelt #1 appears on D at 00:00 and on every seventh day after it

### Requirement: Machine colours and warning marks
Each occurrence SHALL be coloured by the machine of its schedule, one colour for each of the six machines, and an occurrence of an unconfirmed schedule SHALL carry a warning mark; occurrences of a confirmed schedule SHALL not.

#### Scenario: Colours
- **WHEN** schedules of different machines are shown
- **THEN** their occurrences have different colours and all occurrences of one machine have the same colour

#### Scenario: A new schedule is marked
- **WHEN** a schedule has just been created
- **THEN** it is unconfirmed and all its occurrences carry the warning mark

### Requirement: CSV export
The scheduling overview SHALL export all schedules as `schedules.csv`. The first line SHALL be the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified`, followed by one line for each schedule in the order of their creation, each line ending with a line feed.

#### Scenario: Header and order
- **WHEN** three schedules were created
- **THEN** the file holds the header and then three lines in the order of their creation

### Requirement: CSV fields
In a line of the CSV every field SHALL be in double quotes and a double quote inside a field SHALL be doubled. The machine is its schedule key, `startTime` is local time `yyyy-MM-ddTHH:mm`, the units are the lower-case words `minutes`, `hours`, `days`, `weeks`, `months` or `years`, and the boolean is `true` or `false`.

#### Scenario: AC-13 row
- **WHEN** the schedule "Belt check" for `conveyorBelt` from D, 30 minutes, every 1 week is exported
- **THEN** the file holds the header and the line `"conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"` with D as `yyyy-MM-dd`

#### Scenario: Quotes
- **WHEN** a description is `say "hi", ok`
- **THEN** its field reads `"say ""hi"", ok"`

#### Scenario: No schedules
- **WHEN** there is no schedule
- **THEN** the file holds only the header line
