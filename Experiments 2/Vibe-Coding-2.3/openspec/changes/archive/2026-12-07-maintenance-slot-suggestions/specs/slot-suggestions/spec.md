# slot-suggestions Specification

## Purpose
Defines how maintenance time slots are suggested from a daily throughput profile around a peak window, and how the user picks one while editing a schedule.

## ADDED Requirements

### Requirement: Throughput profile
For each minute of the day the throughput p SHALL be 100 % inside the peak window [start, end), which may wrap past midnight and covers the whole day when start equals end. Outside it p = 100 x |2u - L| / L, with L the minutes outside the window and u the minutes since its end.

#### Scenario: Default window
- **WHEN** the window is 08:00-16:00
- **THEN** p is 100 % from 08:00 up to 16:00 and 0 % at 00:00

### Requirement: Candidate slots
Slots SHALL start every 15 minutes from 00:00 to 23:45, last the duration in minutes (at most 1440; 60 if the duration is invalid) and may run past midnight. A slot's depletion is the mean of p over its minutes.

#### Scenario: Invalid or long duration
- **WHEN** the duration is missing, 0 or not a number, or is 30 hours
- **THEN** slots of 60 minutes, respectively 1440 minutes, are used

### Requirement: Best and alternative slot
The best slot SHALL have the least depletion, ties going to the slot closest to the window and then the earlier start. The alternative is the slot closest to the window, ties to the earlier start, among those at most 10 percentage points above the best; it is shown only if it differs. Distance is the smaller of the minutes forward from the slot's end to the window start and from the window end to the slot start.

#### Scenario: 120 minutes
- **WHEN** the window is 08:00-16:00 and the duration 120 minutes
- **THEN** the best slot is 23:00-01:00 at 6 % and the alternative 00:15-02:15 at 16 %

#### Scenario: 60 minutes
- **WHEN** the duration is 60 minutes
- **THEN** the best slot is 23:30-00:30 at 3 % and the alternative 00:30-01:30 at 12 %

### Requirement: Suggestion query
`GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=` SHALL answer the profile (one value per minute), the duration in minutes used and one or two slots with start, end and depletion rounded to whole percent. A missing window time means 08:00 or 16:00; a malformed one answers 400.

#### Scenario: Hours
- **WHEN** duration is 2 and unit hours
- **THEN** the answer is that of 120 minutes

### Requirement: Suggestions while editing
The edit dialog SHALL offer a peak window, initially 08:00-16:00 and not stored with the schedule, a chart of the daily profile showing the window, and the suggested slots for the duration currently in the form, each with time range and depletion in %. They SHALL follow changes of duration and window.

#### Scenario: Duration changed
- **WHEN** the user changes the duration from 120 to 60 minutes
- **THEN** the suggestions change to those of 60 minutes

### Requirement: Picking a slot
Picking a suggested slot SHALL set only the time of day of the start, leaving the date, and mark the edit as time picked, so that saving confirms the schedule even if the time is unchanged.

#### Scenario: Pick and save
- **WHEN** the user picks 23:30-00:30 and saves
- **THEN** the schedule is confirmed and starts on the same date at 23:30
