# timeline-rules Specification

## Purpose
The simulated hourly throughput and error-rate timeline of one machine for one month, and the best and second-best maintenance hours derived from it (SRS SCH-9 steps 5 and 6).

## Requirements

### Requirement: One point per hour of the month
For a machine and a month the timeline SHALL have one point for every hour from 00:00 on the first day to 23:00 on the last day, in order (720 points in a 30-day month, 744 in a 31-day month, 672 or 696 in February).

#### Scenario: Points of a 30-day month
- **WHEN** the timeline of any machine is computed for a 30-day month
- **THEN** it has 720 points, the first at 00:00 of day 1 and the last at 23:00 of day 30

#### Scenario: February
- **WHEN** the timeline is computed for February of a leap year and of a common year
- **THEN** it has 696 and 672 points

### Requirement: Throughput of an hour
The throughput of an hour SHALL be the base of its hour of day (60 for 00-05, 140 for 06-11, 180 for 12-17, 100 for 18-23) plus the machine offset (0 to 29) plus 3 times the calendar month number (1 to 12) plus a whole-number noise from -50 to 50, and at least 0.

#### Scenario: Never negative
- **WHEN** the sum of base, offset, month term and noise is below 0
- **THEN** the throughput of that hour is 0

### Requirement: Error rate of an hour
The error rate of an hour SHALL be in percent: the base of its hour of day (2 for 00-05, 1 for 06-17, 1.5 for 18-23) plus 0.1 times (machine offset mod 5) plus a noise from -0.5 to 0.5, and at least 0.

#### Scenario: Never negative
- **WHEN** the sum is below 0
- **THEN** the error rate of that hour is 0

### Requirement: Generator and seed
The offset and the noises SHALL come from the Park-Miller generator `s = (s × 48271) mod 2147483647` computed in `double` arithmetic, seeded with `(machine line index + 1) × 100000000 + year × 100 + month` (line index 0 to 5 in line order).

#### Scenario: Seed
- **WHEN** the timeline of the machine with line index 2 is computed for March 2026
- **THEN** the generator starts at 300202603

### Requirement: Order of draws and repeatability
The first draw SHALL give the offset as `s mod 30`. Then for each hour in order, one new draw SHALL give the throughput noise `(s mod 101) - 50` and one further draw the error noise `(s mod 1001) ÷ 1000 - 0.5` percentage points. The same machine, year and month SHALL always give the same values, in the JVM and in the browser.

#### Scenario: Recomputation
- **WHEN** the timeline of a machine and month is computed twice
- **THEN** every throughput and error rate is identical

#### Scenario: Machines differ
- **WHEN** the timelines of two machines are computed for the same month
- **THEN** their seeds differ and their values are generally different

### Requirement: Best and second-best hour
The score of an hour SHALL be throughput × (1 + error rate ÷ 100). The best hour SHALL be the hour with the lowest score and the second-best the hour with the next lowest score (a different hour); on equal scores the earlier hour comes first. For every machine and month the two hours SHALL lie between 00:00 and 05:59, and the best SHALL score no higher than the second-best.

#### Scenario: Night hours win
- **WHEN** the best hours are computed for all six machines and for several months
- **THEN** both start between 00:00 and 05:00 and the best has the lower or equal score

#### Scenario: Tie
- **WHEN** two hours have exactly the same score
- **THEN** the earlier hour ranks first
