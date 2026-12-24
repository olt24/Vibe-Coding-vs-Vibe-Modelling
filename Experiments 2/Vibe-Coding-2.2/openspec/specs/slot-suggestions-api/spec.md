# slot-suggestions-api Specification

## Purpose
Defines the maintenance slot suggestions computed by the backend: the daily throughput profile around a peak window, the candidate slots, the best and alternative slot, and the endpoint that serves them.

## Requirements

### Requirement: Throughput profile
For a peak window `[start, end)` that may wrap past midnight (start equal to end covering the whole day) the profile SHALL be, for every minute of the day, 100 % inside the window and, outside it, 100 x |2u - L| / L, where L is the number of minutes outside the window and u the minutes since the window's end.

#### Scenario: Default window
- **WHEN** the window is 08:00 to 16:00
- **THEN** the profile is 100 at 08:00 and at 15:59, 100 at 16:00, 0 at 00:00 and 100 at 07:59

#### Scenario: Whole-day window
- **WHEN** the window start equals its end
- **THEN** the profile is 100 for every minute

### Requirement: Candidate slots
Slots SHALL start every 15 minutes from 00:00 to 23:45 and last the schedule's duration in minutes, at most 1,440 and 60 if the duration is invalid, and MAY run past midnight. The depletion of a slot SHALL be the mean of the profile over its minutes.

#### Scenario: Invalid duration
- **WHEN** the duration is missing, 0, 2.5 or "abc"
- **THEN** the slots last 60 minutes

#### Scenario: Duration over a day
- **WHEN** the duration is 3000 minutes
- **THEN** the slots last 1440 minutes

### Requirement: Best slot
The best slot SHALL be the one with the least depletion; ties SHALL go to the slot closest to the window, then to the earlier start. The distance of a slot is the smaller of the minutes from its end to the window's start and from the window's end to its start, both counted forward around the clock.

#### Scenario: AC-14, 120 minutes
- **WHEN** the duration is 120 minutes with the default window
- **THEN** the best slot is 23:00 to 01:00 at 6 % depletion

#### Scenario: AC-14, 60 minutes
- **WHEN** the duration is 60 minutes with the default window
- **THEN** the best slot is 23:30 to 00:30 at 3 % depletion

### Requirement: Alternative slot
The alternative SHALL be, among the slots whose depletion is at most 10 percentage points above the best slot's, the one closest to the window, ties to the earlier start. It SHALL be returned only if it differs from the best slot.

#### Scenario: AC-14 alternatives
- **WHEN** the duration is 120 minutes, then 60 minutes, with the default window
- **THEN** the alternatives are 00:15 to 02:15 at 16 % and 00:30 to 01:30 at 12 %

#### Scenario: Same slot
- **WHEN** the best slot is also the closest within the gap
- **THEN** no alternative is returned

### Requirement: Suggestions endpoint
`GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=` SHALL answer the profile (1,440 values), the best slot and the alternative or null, each with start and end as `HH:mm`, the depletion in percent and its distance. The unit is minutes (default) or hours; the window defaults to 08:00 to 16:00 and a window that is not `HH:mm` SHALL answer 400.

#### Scenario: Hours
- **WHEN** the duration is 2 and the unit hours
- **THEN** the answer equals that for 120 minutes

#### Scenario: Invalid window
- **WHEN** windowStart is "25:00"
- **THEN** the answer is 400
