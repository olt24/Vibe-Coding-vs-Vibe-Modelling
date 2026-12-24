## Purpose

Lets the user plan recurring maintenance for the machines of the line, see it in a calendar and export it.

## ADDED Requirements

### Requirement: Creating a schedule
The user SHALL be able to create a schedule from a description, a machine of the line, a start date, a duration with unit minutes or hours and an interval with unit hours, days, weeks, months or years. The schedule SHALL store the machine as its schedule key, start at 00:00 of the date, be unconfirmed and not applied to monitoring. After it is created the form SHALL be cleared.

#### Scenario: Belt check
- **WHEN** the user creates "Belt check" for ConveyorBelt #1 from date D, 30 minutes, every 1 week
- **THEN** a schedule with machine conveyorBelt and start D 00:00 exists, unconfirmed and not applied, and the form is empty again

### Requirement: Refusing invalid schedules
All fields SHALL be required, the description not blank, and duration and interval positive whole numbers. Invalid input MUST create nothing. The form SHALL name the problem, and the create action SHALL refuse such input also when it is called directly, as it does an unknown machine key or unit or a date that does not exist.

#### Scenario: Missing field
- **WHEN** the user creates a schedule without a start date
- **THEN** a message asks for the start date and no schedule is created

#### Scenario: Not a positive whole number
- **WHEN** the duration is 0, -1 or 1.5
- **THEN** a message names the duration and no schedule is created

#### Scenario: Direct call
- **WHEN** the create action is called with an interval of 0 or the date 2027-02-30
- **THEN** it fails and no schedule exists

### Requirement: Occurrences
Occurrence k of a schedule SHALL be its start plus k times its interval, for k from 0, up to and including the time two years after the start. Hours, days and weeks are wall-clock steps. Months and years MUST be counted from the start, a day that the target month lacks becoming its last day.

#### Scenario: Weekly for two years
- **WHEN** a schedule repeats every week
- **THEN** it has 105 occurrences, the first at its start

#### Scenario: Month end
- **WHEN** a schedule starting on 31 January repeats every month
- **THEN** its next occurrences are the last day of February, 31 March and 30 April

#### Scenario: Leap day
- **WHEN** a schedule starting on 29 February 2028 repeats every year
- **THEN** its occurrences are on 28 February 2029 and 28 February 2030

### Requirement: Month calendar
The scheduling overview SHALL show one month as a calendar with weeks starting on Monday, with previous, next and today navigation, the current month at first. Every occurrence of every schedule in that month SHALL be shown on its day with time, description and machine, coloured per machine. Occurrences of unconfirmed schedules SHALL carry a warning mark. The calendar SHALL change without reload when schedules are created.

#### Scenario: New schedule
- **WHEN** "Belt check" is created from today, every week
- **THEN** today shows it with a warning mark and so does the same weekday of the following weeks

#### Scenario: Navigation
- **WHEN** the user goes to the next month and then to today
- **THEN** the calendar shows the following month and then the current one

### Requirement: CSV export
The user SHALL be able to download all schedules as `schedules.csv`: the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified` and one row per schedule in creation order, every field in double quotes with inner quotes doubled, the machine as schedule key, the start as local `yyyy-MM-ddTHH:mm`, units as lower-case words and booleans as true or false. Lines SHALL end with a line feed, also the last.

#### Scenario: Row of the belt check
- **WHEN** the "Belt check" schedule from date D is exported
- **THEN** its row reads "conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"

#### Scenario: Quotes
- **WHEN** a description holds a double quote and a comma
- **THEN** its field is quoted with the double quote doubled
