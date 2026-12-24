# slot-suggestions Specification

## Purpose

Defines how DTPS suggests times of day for maintenance from a daily throughput profile, and how a suggestion is chosen while editing a schedule.

## Requirements

### Requirement: Throughput profile
For each minute of the day the throughput SHALL be 100 % inside the peak window [start, end), which may wrap past midnight and covers the whole day when start equals end. Outside it SHALL be 100 × |2u − L| ÷ L, L being the minutes outside the window and u the minutes since its end.

#### Scenario: Default window
- **WHEN** the window is 08:00 to 16:00
- **THEN** the profile is 100 at 08:00 and 16:00 and 0 at midnight

#### Scenario: Whole day
- **WHEN** start equals end
- **THEN** every minute is 100

### Requirement: Candidate slots
Candidates SHALL start every 15 minutes from 00:00 to 23:45, last the duration in minutes, at most 1440 and 60 if the duration is invalid, and may run past midnight. A slot's depletion SHALL be the mean of the profile over its minutes.

#### Scenario: Long and invalid durations
- **WHEN** the duration is 30 hours, or is missing, 0 or no number
- **THEN** the slots last 1440 minutes, or 60

### Requirement: Best slot
The best slot SHALL have the least depletion; ties SHALL go to the slot closest to the window, then to the earlier start. Distance is the smaller of the forward minutes from the slot's end to the window's start and from the window's end to the slot's start.

#### Scenario: AC-14
- **WHEN** the window is the default and the duration 120 or 60 minutes
- **THEN** the best slot is 23:00–01:00 at 6 %, or 23:30–00:30 at 3 %

### Requirement: Alternative slot
The alternative SHALL be the slot closest to the window, ties to the earlier start, among those at most 10 percentage points above the best depletion, compared exactly. It SHALL be offered only if it differs from the best.

#### Scenario: AC-14 alternative
- **WHEN** the window is the default and the duration 120 or 60 minutes
- **THEN** the alternative is 00:15–02:15 at 16 %, or 00:30–01:30 at 12 %

### Requirement: Suggestions endpoint
`GET /api/schedules/suggestions?duration=&unit=&windowStart=&windowEnd=` SHALL answer the duration used, the window, the profile of 1440 minutes and the slots, best first, with start, end and depletion rounded to whole percent. The window defaults to 08:00–16:00; a window time that is not `HH:mm` SHALL be answered with 400.

#### Scenario: Invalid window
- **WHEN** `windowStart` is `24:00`
- **THEN** the response is 400

### Requirement: Suggestions while editing
The edit dialog SHALL offer a peak window, by default 08:00–16:00 and not stored with the schedule, show a chart of the profile with the window, and list up to two slots for the duration now in the form, each with its time range and depletion (SCH-6).

#### Scenario: Duration changed
- **WHEN** the duration in the form is changed from 120 to 60 minutes
- **THEN** the slots of 60 minutes are listed

### Requirement: Picking a slot
Picking a slot SHALL set only the time of day of the start and mark the save as a picked time, so that the schedule becomes confirmed (SCH-5, I-19).

#### Scenario: AC-14 save
- **WHEN** the best 60-minute slot is picked and saved
- **THEN** the schedule is confirmed, keeps its date, starts at 23:30 and lasts 60 minutes
