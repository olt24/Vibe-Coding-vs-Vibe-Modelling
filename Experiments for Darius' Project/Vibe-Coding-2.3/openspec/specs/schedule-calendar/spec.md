# schedule-calendar Specification

## Purpose
Defines the scheduling view: creating schedules, the month calendar of their occurrences and the export button.

## Requirements

### Requirement: Create form
The scheduling view SHALL offer a form with description, machine, start date, duration with unit and interval with unit, and no apply option. Missing or invalid input SHALL be reported with a message and create nothing. After a schedule is created the form SHALL be cleared.

#### Scenario: Valid input
- **WHEN** the user fills all fields and creates
- **THEN** the schedule is created and the form is empty again

#### Scenario: Invalid input
- **WHEN** the description is blank or the duration is 0
- **THEN** a message names the problem and no request is sent

### Requirement: Month calendar
The view SHALL show a month calendar with weeks starting on Monday and previous, next and today navigation, listing every occurrence of every schedule on its day.

#### Scenario: Navigation
- **WHEN** the user goes to the next month and then selects today
- **THEN** the next month is shown and then the current month again

### Requirement: Occurrence labels
Each occurrence SHALL be labelled with description and machine, coloured by its machine with one of six distinct colours, and carry a warning mark while its schedule is unconfirmed.

#### Scenario: New schedule in the calendar
- **WHEN** a schedule was just created for a day of the shown month
- **THEN** that day shows its description and machine with a warning mark

### Requirement: Busy days
A day with many occurrences SHALL keep the calendar usable: all its occurrences remain reachable without the day growing without limit.

#### Scenario: Hourly schedule
- **WHEN** a schedule repeats every hour
- **THEN** each day cell stays bounded and scrolls to all 24 occurrences

### Requirement: Live calendar
The calendar SHALL load again when schedules change and after a lost connection is restored.

#### Scenario: Created elsewhere
- **WHEN** a schedule is created by another client
- **THEN** the open calendar shows it without a page reload

### Requirement: Export button
The view SHALL offer a button that downloads `schedules.csv`.

#### Scenario: Download
- **WHEN** the user presses export
- **THEN** a file named schedules.csv is downloaded

### Requirement: Unambiguous start dates
The start-date fields for creating and editing a schedule SHALL show dates as yyyy-MM-dd and accept typed dates only in that form. Any other text, or a date that does not exist, SHALL be reported and save nothing.

#### Scenario: Typed date
- **WHEN** the user types 2027-03-05
- **THEN** the schedule starts on 5 March 2027

#### Scenario: Ambiguous text
- **WHEN** the user types 05.03.2027, 3/5/2027 or 2027-02-30
- **THEN** a message asks for a date as yyyy-MM-dd and nothing is created
