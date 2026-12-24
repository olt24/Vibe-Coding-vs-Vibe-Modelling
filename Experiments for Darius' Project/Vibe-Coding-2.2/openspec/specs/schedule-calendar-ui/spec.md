# schedule-calendar-ui Specification

## Purpose
Defines the scheduling overview: the create form, the Monday-first month calendar with per-machine colours, warning marks and busy-day handling, its live updates and the export button.

## Requirements

### Requirement: Create form
The scheduling overview SHALL offer a form with a description, a machine, a start date, a duration with unit and an interval with unit. All fields are required and duration and interval positive integers; invalid input SHALL show a message naming the problem and create nothing. After a schedule was created the form SHALL clear.

#### Scenario: Create
- **WHEN** a valid schedule is entered and created
- **THEN** it appears in the calendar and the form is empty again

#### Scenario: Missing description
- **WHEN** the description is blank
- **THEN** a message about the description is shown and no request is sent

### Requirement: Month calendar
The overview SHALL show a month calendar, weeks starting on Monday, with previous, next and today navigation. It SHALL show every occurrence of every schedule in the visible days, labelled with description and machine, coloured with one of six fixed colours per machine, and mark occurrences of unconfirmed schedules with a warning mark.

#### Scenario: Navigation
- **WHEN** next is pressed
- **THEN** the following month is shown, and today returns to the current month

#### Scenario: Unconfirmed
- **WHEN** a schedule has `exactTimeSpecified` false
- **THEN** each of its occurrences carries a warning mark

### Requirement: Busy days
A day with more than three occurrences SHALL show three and a control "+n more" that shows all of them, so that the calendar stays usable.

#### Scenario: Hourly schedule
- **WHEN** an hourly schedule has 24 occurrences on a day
- **THEN** three are shown with "+21 more", and the control shows all 24

### Requirement: Live calendar
The calendar SHALL reload after a `schedules` message and after a reconnect, without a page reload.

#### Scenario: Another client creates
- **WHEN** a `schedules` message arrives
- **THEN** the visible occurrences are fetched again

### Requirement: Export button
The overview SHALL offer an export button that downloads `schedules.csv`.

#### Scenario: Download
- **WHEN** the export button is used
- **THEN** a file named schedules.csv is downloaded
