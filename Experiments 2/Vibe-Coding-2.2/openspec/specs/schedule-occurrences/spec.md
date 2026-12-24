# schedule-occurrences Specification

## Purpose
Defines how the occurrences of a schedule are calculated in the backend (start plus k times the interval, up to a two-year horizon) and the endpoint that serves them for a date range.

## Requirements

### Requirement: Occurrence rule
The occurrences of a schedule SHALL be calculated only in the backend as the start plus k times the interval for k = 0, 1, 2, ..., always from the original start, from the start up to and including the start plus 2 years.

#### Scenario: Weekly
- **WHEN** a schedule repeats every 1 week from its start
- **THEN** it has 105 occurrences, the first at its start

#### Scenario: Month end
- **WHEN** a schedule repeats every 1 month from 31 January
- **THEN** the next occurrences are on 28 or 29 February and on 31 March

#### Scenario: Horizon is inclusive
- **WHEN** an occurrence falls exactly on the start plus 2 years
- **THEN** it is included and none after it

### Requirement: Occurrence endpoint
`GET /api/schedules/occurrences?from=&to=` with inclusive dates `yyyy-MM-dd` SHALL return the occurrences of all schedules within that range, each with `scheduleId`, `description`, `machine`, `startTime` and `exactTimeSpecified`, ordered by time and then by schedule id. A missing or invalid date SHALL answer 400.

#### Scenario: A month
- **WHEN** one weekly schedule starts on 2027-03-01 and March 2027 is requested
- **THEN** the occurrences are on 1, 8, 15, 22 and 29 March

#### Scenario: Invalid range
- **WHEN** `from` is not a date or is after `to`
- **THEN** the answer is 400
