# time-planning Specification

## Purpose

Simulates a machine's throughput and error rate for each hour of the current month and suggests the best hours for maintenance, as a prototype that changes no schedule.

## Requirements

### Requirement: Timeline of the month
`GET /api/schedules/timeline?machine=<scheduleKey>` SHALL return one point per hour from 00:00 on the first day of the current month, by the backend clock, to the end of the month: 24 per day, 720 in a 30-day month, without daylight-saving adjustment. Each point SHALL give its time, throughput and error rate in percent (SCH-9, I-17).

#### Scenario: Points of a month
- **WHEN** the timeline is asked for in a 30-day month
- **THEN** it has 720 points, the first at 00:00 on day 1 and the last at 23:00 on day 30

#### Scenario: Unknown machine
- **WHEN** the machine is missing or not a schedule key
- **THEN** the answer is 400 with a message and no timeline

### Requirement: Values of the timeline
Throughput SHALL be the base of the hour (60 for 00–05 h, 140 for 06–11 h, 180 for 12–17 h, 100 for 18–23 h) plus the machine offset 0 to 29, plus 3 × the month number, plus noise −50 to 50, at least 0. The error rate SHALL be the base (2 for 00–05 h, 1 for 06–17 h, 1.5 for 18–23 h) plus 0.1 × (offset mod 5) plus noise −0.5 to 0.5, at least 0.

#### Scenario: Ranges
- **WHEN** a month is generated for any machine
- **THEN** every throughput lies between its base plus offset plus 3 × month minus 50 and plus 50, and at least 0, and every error rate within 0.5 of its base

### Requirement: Fixed values
Offset and noise SHALL come from a `java.util.Random` seeded with machine line index × 1,000,000 + year × 100 + month, the first `nextInt(30)` giving the offset and then each hour `nextInt(101) − 50` and `nextDouble() − 0.5`, so a machine's month never changes.

#### Scenario: Reopening
- **WHEN** the timeline of a machine is asked for twice
- **THEN** both answers are equal

#### Scenario: Other machines
- **WHEN** two machines are compared
- **THEN** their values differ

### Requirement: Best hours
The score of an hour SHALL be throughput × (1 + error rate as a fraction). The answer SHALL name the best hour, the one with the lowest score, and the second-best, the next lowest, ties going to the earlier hour, each with date, one-hour range, throughput and error rate (SCH-9, I-22).

#### Scenario: Night hours
- **WHEN** the timeline is asked for each of the six machines
- **THEN** both hours lie between 00:00 and 05:59 and the best has the lower score

### Requirement: Time-planning view
`/scheduling/time-planning` SHALL let the user pick a machine and then show the hourly throughput timeline of the month with its best and second-best hour, each with date, one-hour range, throughput and error rate, and all schedules read-only (SCH-9, AC-16).

#### Scenario: Picking a machine
- **WHEN** the user picks a machine
- **THEN** the chart, the two hours and the schedules are shown

#### Scenario: Schedules read-only
- **WHEN** the schedules are shown
- **THEN** none can be edited, deleted or created there

### Requirement: Drafts
Applying a suggested hour SHALL record a draft with machine, date, range, throughput and error rate, shown on the view only and gone after leaving it. It SHALL create and change no schedule and call no write endpoint (I-22).

#### Scenario: Applying
- **WHEN** the user applies a suggested hour
- **THEN** a draft is listed and the schedules stay as they were

#### Scenario: Leaving
- **WHEN** the user leaves the view and returns
- **THEN** no draft is shown
