# maintenance-time-planning Specification

## Purpose
Defines the time-planning view, a prototype that suggests maintenance hours from a simulated throughput of the current month without changing any schedule.

## Requirements

### Requirement: Simulated timeline
For the machine the user picks, the view SHALL show one point per hour from 00:00 on the first day of the current month to its end. Throughput SHALL be a base by hour (60 for 00-05, 140 for 06-11, 180 for 12-17, 100 for 18-23) plus a machine offset of 0 to 29, plus 3 times the month number, plus a whole noise of -50 to 50, at least 0.

#### Scenario: Thirty days
- **WHEN** the current month has 30 days
- **THEN** the timeline has 720 points

### Requirement: Simulated error rate
Each hour SHALL have an error rate in percent: a base by hour (2 for 00-05, 1 for 06-17, 1.5 for 18-23) plus 0.1 times the offset modulo 5, plus a noise of -0.5 to 0.5, at least 0.

#### Scenario: Night hour
- **WHEN** an hour lies between 00:00 and 05:59
- **THEN** its error rate lies between 1.5 and 2.9 %

### Requirement: Same values again
The same machine and month SHALL always give the same values, from a pseudo-random generator seeded by machine, year and month.

#### Scenario: Reopening
- **WHEN** the user opens the view again in the same month
- **THEN** each machine shows the same timeline and the same hours

### Requirement: Best hours
The view SHALL name the hour with the lowest score, throughput times 1 plus the error rate as a fraction, and the hour with the next lowest, ties to the earlier hour, each with date, one-hour range, throughput and error rate.

#### Scenario: Night hours
- **WHEN** a machine is chosen
- **THEN** both hours lie between 00:00 and 05:59 and the first has the lower score

### Requirement: Draft only
Applying a suggested hour SHALL record it as a draft shown on this view only. It SHALL create and change no schedule, store nothing and send no command.

#### Scenario: Apply
- **WHEN** the user applies the best hour
- **THEN** a draft names machine, date and hour, and the schedules and their export are unchanged

#### Scenario: Leaving
- **WHEN** the user leaves the view and returns
- **THEN** there is no draft

### Requirement: Schedules read-only
The view SHALL list all schedules with description, machine, start, duration, interval and whether they are confirmed, without actions, following their changes.

#### Scenario: New schedule elsewhere
- **WHEN** a schedule is created in another window
- **THEN** it appears in the list
