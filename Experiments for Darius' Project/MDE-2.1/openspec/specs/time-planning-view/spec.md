# time-planning-view Specification

## Purpose
The prototype time-planning view that lets the user pick a machine, see its simulated monthly timeline and the suggested maintenance hours, and record a draft without changing any schedule.

## Requirements

### Requirement: Machine choice and timeline
The time-planning view SHALL offer the six machines of the line in line order, with one chosen at first, and SHALL show the simulated hourly throughput timeline of the chosen machine for the current month as a time-series chart. Choosing another machine SHALL replace the timeline and the suggestions.

#### Scenario: Timeline of the current month
- **WHEN** the view is opened
- **THEN** a chart of one point per hour of the current month is shown for the first machine

#### Scenario: Another machine
- **WHEN** the user chooses another machine
- **THEN** the chart and the suggested hours change to that machine's

### Requirement: Suggested hours
The view SHALL show the best and the second-best maintenance hour of the chosen machine, each with its date, its one-hour range (for example 03:00-04:00), its throughput and its error rate in percent.

#### Scenario: Both hours shown
- **WHEN** a machine is chosen
- **THEN** two suggestions are listed, best first, each with date, range, throughput and error rate

### Requirement: Schedules shown read-only
The view SHALL list all schedules (machine, description, start, duration, repeat interval) without any means to change or delete them, and the list SHALL follow schedules created or deleted elsewhere.

#### Scenario: Read only
- **WHEN** the view shows a schedule
- **THEN** it offers no edit, save or delete action for it

### Requirement: Applying a suggestion records a draft
Applying a suggested hour SHALL record it as a draft shown on this view only, with machine, date and range. The draft SHALL be page state: it is not stored, it creates and changes no schedule, and it sends no command. The draft SHALL be shown until another hour is applied or it is cleared.

#### Scenario: Draft shown
- **WHEN** the user applies the best hour
- **THEN** a draft with that machine, date and range is shown

#### Scenario: Schedules unchanged
- **WHEN** a draft has been applied
- **THEN** the schedules in the calendar, the lists and the exported CSV are unchanged and no command was sent
