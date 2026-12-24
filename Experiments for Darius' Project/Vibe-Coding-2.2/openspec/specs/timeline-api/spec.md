# timeline-api Specification

## Purpose
Defines the simulated hourly throughput timeline of a machine for the current month: the point count, the seeded throughput and error-rate values, the best and second-best hour and the endpoint that serves them.

## Requirements

### Requirement: Hourly timeline
The timeline SHALL have one point per hour from 00:00 on the first day of the current month to the end of the month, without daylight-saving adjustment: 720 points in a 30-day month. The current month is that of the backend clock.

#### Scenario: Point counts
- **WHEN** the timeline of a 30-day, a 31-day, a 28-day and a 29-day month is requested
- **THEN** it has 720, 744, 672 and 696 points

### Requirement: Throughput values
The throughput SHALL be the base for the hour (60 for 00 to 05 h, 140 for 06 to 11 h, 180 for 12 to 17 h, 100 for 18 to 23 h) plus a machine offset from 0 to 29, plus 3 times the month number, plus an integer noise from -50 to 50, at least 0.

#### Scenario: Throughput range
- **WHEN** a timeline is generated
- **THEN** every throughput is an integer from 0 to 180 + 29 + 36 + 50

### Requirement: Error rate values
The error rate in percent SHALL be the base (2 for 00 to 05 h, 1 for 06 to 17 h, 1.5 for 18 to 23 h) plus 0.1 times the offset modulo 5 plus a noise from -0.5 to 0.5, at least 0.

#### Scenario: Error rate range
- **WHEN** a timeline is generated
- **THEN** every error rate is from 0 to 2.9 %

### Requirement: Repeatable values
Offset and noise SHALL come from a pseudo-random generator seeded by machine, year and month, so a machine's timeline for a month never changes.

#### Scenario: Repeatable
- **WHEN** the timeline of a machine is requested twice for the same month
- **THEN** both answers are equal

#### Scenario: Machines differ
- **WHEN** two machines are compared for the same month
- **THEN** their values differ

### Requirement: Best hours
The score of an hour SHALL be the throughput times one plus the error rate as a fraction. The best hour SHALL be the one with the lowest score and the second-best the one with the next lowest, equal scores going to the earlier hour. Each SHALL be given with its date, one-hour range, throughput and error rate.

#### Scenario: Early hours
- **WHEN** the timelines of all six machines are generated
- **THEN** the best and second-best hours lie between 00:00 and 05:59, the best with the lower score

### Requirement: Timeline endpoint
`GET /api/schedules/timeline?machine=<scheduleKey>` SHALL answer the machine, year, month, the points and the best and second-best hour; a missing or unknown machine SHALL answer 400. It SHALL change nothing.

#### Scenario: Unknown machine
- **WHEN** the machine is "toaster"
- **THEN** the answer is 400
