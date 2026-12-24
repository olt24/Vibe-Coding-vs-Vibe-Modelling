# schedule-calendar Specification

## Purpose

Defines the scheduling overview: creating a schedule, the month calendar of occurrences and the export.

## Requirements

### Requirement: Creation form
The overview at `/scheduling` SHALL offer a form for description, machine, start date, duration with unit and interval with unit, without any option to apply to monitoring. Invalid input SHALL create nothing and show a message naming the problem; after a creation the form SHALL be cleared (SCH-1, I-18).

#### Scenario: Created
- **WHEN** a valid schedule is created
- **THEN** the form is empty again and the schedule appears in the calendar

#### Scenario: Missing field
- **WHEN** the duration is left empty
- **THEN** a message names the duration and nothing is sent

### Requirement: Month calendar
The calendar SHALL show one month in weeks starting on Monday, with actions for the previous month, the next month and today, opening on the month of the backend's today (SCH-2, I-17).

#### Scenario: Navigation
- **WHEN** the user goes to the next month and then to today
- **THEN** the next month and then the current one are shown

### Requirement: Occurrences in the calendar
Each day SHALL show every occurrence on it, labelled with description and machine, in a colour of its own per machine (six colours). Occurrences of unconfirmed schedules SHALL carry a warning mark.

#### Scenario: AC-13 in the calendar
- **WHEN** the AC-13 schedule exists
- **THEN** its first occurrence is on D at 00:00 with a warning mark

### Requirement: Crowded days
A day with many occurrences SHALL stay usable: it shows the first three and an action that shows all of them within the day.

#### Scenario: Hourly
- **WHEN** a day has 24 occurrences
- **THEN** three and "21 more" are shown, and all 24 after using it

### Requirement: Export
The overview SHALL offer to download `schedules.csv`.

#### Scenario: Download
- **WHEN** the export is used
- **THEN** the browser downloads `schedules.csv`
