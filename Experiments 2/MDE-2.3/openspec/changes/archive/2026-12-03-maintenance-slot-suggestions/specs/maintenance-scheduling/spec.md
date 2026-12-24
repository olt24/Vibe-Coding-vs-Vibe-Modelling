# Spec Delta

## ADDED Requirements

### Requirement: Peak window
While editing a schedule the user SHALL be able to set a peak window, 08:00 to 16:00 at first and never stored, and see the throughput profile of a day, every 15 minutes, together with the window. Without a time of day in both fields the editor SHALL ask for the window and show neither profile nor slots.

#### Scenario: Default window
- **WHEN** the user opens the editor of a schedule
- **THEN** the window is 08:00 to 16:00 and the profile is shown with it

### Requirement: Throughput profile
In the window [start, end), which may wrap past midnight and covers the whole day if start equals end, the throughput p SHALL be 100 %. Outside it p SHALL be 100 × |2u − L| ÷ L, where L is the time outside the window and u the minutes since its end.

#### Scenario: Default window
- **WHEN** the window is 08:00 to 16:00
- **THEN** p is 100 % from 08:00 until 16:00 and 0 % at 00:00

#### Scenario: Window past midnight
- **WHEN** the window is 22:00 to 06:00
- **THEN** p is 100 % at 23:00 and at 05:59 and 0 % at 14:00

#### Scenario: Start equals end
- **WHEN** start and end of the window are the same time
- **THEN** p is 100 % all day

### Requirement: Candidate slots
Slots SHALL start every 15 minutes from 00:00 to 23:45, may run past midnight and last as long as the duration entered in the editor, at most 1,440 minutes, and 60 minutes if that duration is invalid. The depletion of a slot is the mean of p at the start of each of its minutes.

#### Scenario: Invalid duration
- **WHEN** the duration is empty, zero or not a whole number
- **THEN** the slots last 60 minutes

#### Scenario: Long duration
- **WHEN** the duration is 100 hours
- **THEN** the slots last 1,440 minutes

### Requirement: Best and alternative slot
The best slot SHALL be the one with the least depletion, then the smallest distance to the window, then the earliest start. The distance is the smaller of the minutes from the slot's end to the window's start and from the window's end to its start, both counted forward around the clock. The alternative SHALL be, among the slots at most 10 percentage points above the best, the one with the smallest distance, then the earliest start. Ranking SHALL use unrounded values.

#### Scenario: Two hours
- **WHEN** the window is the default one and the duration 120 minutes
- **THEN** the best slot is 23:00-01:00 at 6 % and the alternative 00:15-02:15 at 16 %

#### Scenario: One hour
- **WHEN** the duration is then 60 minutes
- **THEN** the best slot is 23:30-00:30 at 3 % and the alternative 00:30-01:30 at 12 %

#### Scenario: Whole day window
- **WHEN** start and end of the window are the same time
- **THEN** every slot has 100 % depletion and the best one is the earliest of those closest to the window

### Requirement: Showing the suggestions
The editor SHALL show the best slot and, only if it differs from it, the alternative, each with its time range and its depletion in whole percent, rounded half up. Both SHALL follow changes of window and duration at once.

#### Scenario: No separate alternative
- **WHEN** the alternative is the best slot itself
- **THEN** only one slot is shown

#### Scenario: Changed duration
- **WHEN** the user changes the duration in the editor
- **THEN** the shown slots change without saving

### Requirement: Picking a slot
Picking a suggested slot SHALL set the time of day of the start in the editor to the slot's start and change no other field. The next save from this editor SHALL tell the save operation that a time was picked, also when the time did not change. Nothing SHALL be stored before the save.

#### Scenario: Pick and save
- **WHEN** the user edits the unconfirmed schedule starting on D at 00:00, enters 60 minutes, picks the best slot and saves
- **THEN** the schedule is confirmed, starts on D at 23:30 and lasts 60 minutes

#### Scenario: Pick the unchanged time
- **WHEN** the picked slot starts at the time the unconfirmed schedule already has and the user saves
- **THEN** the schedule is confirmed

#### Scenario: Pick and cancel
- **WHEN** the user picks a slot and cancels
- **THEN** the schedule is unchanged
