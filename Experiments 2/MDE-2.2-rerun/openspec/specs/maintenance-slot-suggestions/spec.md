# maintenance-slot-suggestions Specification

## Purpose
Defines how DTPS rates the minutes of a day around a peak window, which maintenance slots it suggests from that and how the user takes one over.

## Requirements

### Requirement: Profile of a day
For a peak window [start, end), which may wrap past midnight and covers the whole day if start equals end, each minute SHALL have a value p evaluated at its start: 100 % inside the window, and outside it 100 × |2u − L| ÷ L, where L is the time outside the window and u the minutes since the window's end.

#### Scenario: Default window
- **WHEN** the window is 08:00 to 16:00
- **THEN** p is 100 % at 08:00 and at 16:00 and 0 % at 00:00

#### Scenario: Wrapping window
- **WHEN** the window is 22:00 to 06:00
- **THEN** p is 100 % at 23:00 and at 05:59 and 0 % at 14:00

#### Scenario: Whole day
- **WHEN** start equals end
- **THEN** p is 100 % at every minute

### Requirement: Candidate slots
Slots SHALL start every 15 minutes and last the duration entered in the editor in minutes, at most 1,440, and 60 if that is invalid; they may run past midnight. A slot's depletion SHALL be the mean of p over its minutes.

#### Scenario: Long duration
- **WHEN** the duration entered is 30 hours
- **THEN** slots of 1,440 minutes are rated

### Requirement: Suggested slots
The best slot SHALL be the one with the least depletion, ties to the one closer to the window, then to the earlier start. The alternative SHALL be the one closest to the window, then the earlier start, among those at most 10 percentage points above the best, and SHALL be shown only if it differs from the best. A slot's distance is the smaller of the minutes forward from its end to the window's start and from the window's end to its start.

#### Scenario: 120 minutes
- **WHEN** the window is the default and the duration 120 minutes
- **THEN** the best slot is 23:00–01:00 at 6 % and the alternative 00:15–02:15 at 16 %

#### Scenario: 60 minutes
- **WHEN** the window is the default and the duration 60 minutes
- **THEN** the best slot is 23:30–00:30 at 3 % and the alternative 00:30–01:30 at 12 %

#### Scenario: Invalid duration
- **WHEN** the duration field is empty or 0
- **THEN** the slots of 60 minutes are shown

### Requirement: Suggestions in the editor
While editing, the user SHALL be able to set the peak window, by default 08:00 to 16:00 and not stored, and SHALL see the profile of the day with the window and the suggested slots, each with its time range and depletion in whole percent, rounded half up. They SHALL follow the window and the duration as entered.

#### Scenario: Duration changed
- **WHEN** the user changes the duration in the editor
- **THEN** the suggested slots change without saving

#### Scenario: No window
- **WHEN** a time of the window is missing
- **THEN** the editor asks for it and suggests nothing

### Requirement: Picking a slot
Picking a suggested slot SHALL set only the time of day of the start, and saving afterwards SHALL state that a time was picked.

#### Scenario: AC-14
- **WHEN** the user edits the AC-13 schedule, enters 60 minutes, picks the best slot and saves
- **THEN** the schedule is confirmed, starts on its date at 23:30 and lasts 60 minutes
