# time-planning-view Specification

## Purpose
Defines the time-planning prototype view: the machine picker, the timeline chart, the best and second-best hours, the read-only schedule list and the draft that changes no schedule.

## Requirements

### Requirement: Timeline chart
The time-planning view at `/scheduling/time-planning` SHALL let the user pick a machine and SHALL show the simulated hourly throughput timeline of the current month as a chart, with the best and second-best hour marked.

#### Scenario: Pick a machine
- **WHEN** a machine is picked
- **THEN** a chart with one point per hour of the current month is drawn

### Requirement: Best hours shown
The view SHALL show the best and second-best maintenance hour with date, one-hour range, throughput and error rate.

#### Scenario: Cards
- **WHEN** a machine is picked
- **THEN** two hours are shown, both in the time between 00:00 and 05:59

### Requirement: Schedules read-only
The view SHALL show all schedules read-only, without edit, delete or create actions.

#### Scenario: List
- **WHEN** two schedules exist
- **THEN** both are listed with machine, start, duration and interval and cannot be changed here

### Requirement: Draft
Applying a suggested hour SHALL record it as a draft shown on this view only. It SHALL create and change no schedule and call no write endpoint, and the draft SHALL be gone after leaving the view.

#### Scenario: Apply
- **WHEN** the best hour is applied
- **THEN** it appears as a draft with machine, date and range, and the schedules from the backend are unchanged

#### Scenario: Leaving
- **WHEN** the user leaves the view and returns
- **THEN** there is no draft
