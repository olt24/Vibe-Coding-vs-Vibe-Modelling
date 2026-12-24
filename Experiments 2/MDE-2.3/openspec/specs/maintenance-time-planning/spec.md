# maintenance-time-planning Specification

## Purpose

Lets the user explore, as a prototype with simulated data, in which hour of the current month a machine could be maintained with the least loss.

## Requirements

### Requirement: Simulated throughput timeline
The user SHALL be able to pick a machine and see its hourly throughput of the current month as a timeline, one point per hour from 00:00 on the first day to the end of the month.

#### Scenario: Thirty days
- **WHEN** the current month has 30 days
- **THEN** the timeline has 720 points

#### Scenario: Another machine
- **WHEN** the user picks another machine
- **THEN** timeline and suggested hours are those of that machine

### Requirement: Simulated values
The throughput SHALL be a base of 60 for 00-05 h, 140 for 06-11 h, 180 for 12-17 h and 100 for 18-23 h, plus a machine offset from 0 to 29, plus three times the month number, plus noise from -50 to 50, at least 0. The error rate SHALL be 2 % for 00-05 h, 1 % for 06-17 h and 1.5 % for 18-23 h, plus 0.1 % times the offset modulo 5, plus noise from -0.5 to 0.5 %, at least 0.

#### Scenario: Same machine and month
- **WHEN** the view of a machine is opened again in the same month
- **THEN** every value is the same as before

### Requirement: Reproducible random numbers
Offset and noise SHALL come from the Park-Miller generator (s times 48271 modulo 2147483647) seeded with (line position of the machine, from 0, plus 1) times 100000000, plus the year times 100, plus the month. The first draw gives the offset; then each hour draws the throughput noise and then the error noise.

#### Scenario: Different months
- **WHEN** the same machine is computed for another month or year
- **THEN** its values follow from that month's own seed

### Requirement: Best maintenance hours
The view SHALL show the best and the second-best hour, those with the lowest and next lowest score, where the score is the throughput times one plus the error rate as a fraction, and ties go to the earlier hour. Each SHALL be shown with date, one-hour range, throughput and error rate.

#### Scenario: Night hours
- **WHEN** the hours of any machine and month are ranked
- **THEN** both lie between 00:00 and 05:59 and the best one has the lower or an equal score

### Requirement: Schedules on the view
The view SHALL list all schedules with machine, description, start, duration, interval and whether the time is confirmed, without any action to change them. The list SHALL follow changes made elsewhere.

#### Scenario: Schedule created elsewhere
- **WHEN** a schedule is created in another view
- **THEN** it appears in the list without reload

### Requirement: Drafts
The user SHALL be able to apply either suggested hour, which records it as a draft with machine, date and hour on this view only. Applying MUST NOT create or change a schedule or send a command, and drafts are not stored.

#### Scenario: Apply
- **WHEN** the user applies the best hour
- **THEN** a draft is shown and schedules and their CSV export are unchanged

#### Scenario: Applied twice
- **WHEN** the same hour of the same machine is applied again
- **THEN** it is listed once

#### Scenario: Leaving the view
- **WHEN** the user opens the view anew
- **THEN** there are no drafts
