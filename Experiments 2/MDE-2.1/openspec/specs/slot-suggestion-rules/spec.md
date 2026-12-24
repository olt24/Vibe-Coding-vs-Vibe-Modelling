# slot-suggestion-rules Specification

## Purpose

Defines how the daily throughput profile is derived from a peak window and how the best and the alternative maintenance slot are chosen for a given duration, following SRS SCH-6 steps 1 to 4.

## Requirements
### Requirement: Throughput profile
For each minute of the day the profile p SHALL be 100 % inside the peak window [start, end), which may wrap past midnight, and a window with start = end SHALL cover the whole day. Outside the window p SHALL be 100 × |2u − L| ÷ L, where L is the number of minutes outside the window and u the minutes since the window's end. p is evaluated at the start of each minute.

#### Scenario: The default window
- **WHEN** the window is 08:00 to 16:00
- **THEN** p is 100 % at 08:00 and at 15:59, 100 % at 16:00, 0 % at 00:00 and 50 % at 20:00

#### Scenario: A wrapping window
- **WHEN** the window is 22:00 to 06:00
- **THEN** p is 100 % at 23:00 and at 05:59 and 0 % at 14:00

#### Scenario: Start equals end
- **WHEN** the window start equals its end
- **THEN** p is 100 % at every minute

### Requirement: Candidate slots
Candidate slots SHALL start at 00:00, 00:15, ... 23:45 and last as many minutes as the schedule's duration, at most 1,440, or 60 if the duration is invalid. A slot MAY run past midnight. The depletion of a slot SHALL be the mean of p over its minutes, ranked unrounded.

#### Scenario: Length of a slot
- **WHEN** the duration is 2 hours
- **THEN** every slot lasts 120 minutes

#### Scenario: An invalid duration
- **WHEN** the duration is blank, zero, negative or not a whole number
- **THEN** every slot lasts 60 minutes

#### Scenario: A long duration
- **WHEN** the duration is 3000 minutes
- **THEN** every slot lasts 1,440 minutes

### Requirement: Best slot
The best slot SHALL be the candidate with the least depletion. Ties SHALL go to the slot closest to the peak window, then to the earlier start. The distance of a slot SHALL be the smaller of the minutes from its end to the window's start and from the window's end to its start, both counted forward around the clock.

#### Scenario: AC-14 with 120 minutes
- **WHEN** the window is 08:00 to 16:00 and the duration 120 minutes
- **THEN** the best slot is 23:00 to 01:00 with 6 % depletion

#### Scenario: AC-14 with 60 minutes
- **WHEN** the window is 08:00 to 16:00 and the duration 60 minutes
- **THEN** the best slot is 23:30 to 00:30 with 3 % depletion

#### Scenario: A tie on depletion
- **WHEN** two candidates have the same depletion
- **THEN** the one with the smaller distance to the window wins, and on a further tie the earlier start

### Requirement: Alternative slot
The alternative SHALL be, among the candidates whose depletion is at most 10 percentage points above the best slot's, the one closest to the peak window, ties to the earlier start. It SHALL be offered only if it differs from the best slot.

#### Scenario: AC-14 alternatives
- **WHEN** the window is 08:00 to 16:00
- **THEN** the alternative is 00:15 to 02:15 at 16 % for 120 minutes and 00:30 to 01:30 at 12 % for 60 minutes

#### Scenario: No different alternative
- **WHEN** the closest candidate within the gap is the best slot itself
- **THEN** only the best slot is offered

### Requirement: Shown depletion
The depletion shown SHALL be a whole percent, rounded half up from the unrounded mean.

#### Scenario: Rounding
- **WHEN** the mean depletion is 3.125 %
- **THEN** 3 % is shown, and 12.5 % is shown as 13 %
