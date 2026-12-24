# schedule-lists Specification

## Purpose
Defines the two lists beside the calendar that show what is due next and which schedules still need a time.

## Requirements

### Requirement: Next confirmed schedules
Beside the calendar the UI SHALL list up to 3 confirmed schedules, ordered by their next occurrence, the first at or after now, each with machine, duration and that date and time. The next occurrence SHALL not be limited by the horizon of the calendar.

#### Scenario: More than three
- **WHEN** five schedules are confirmed
- **THEN** the three that occur next are listed, the earliest first

#### Scenario: Started long ago
- **WHEN** a confirmed schedule started more than two years ago
- **THEN** it is listed with its next occurrence

### Requirement: Unconfirmed schedules
Beside the calendar the UI SHALL list up to 3 unconfirmed schedules, the oldest first, each with machine, duration, a warning mark and an action that opens it for editing.

#### Scenario: AC-13 schedule
- **WHEN** the user has created the AC-13 schedule
- **THEN** it is listed as unconfirmed with a warning mark

#### Scenario: Open for editing
- **WHEN** the user chooses the action of a listed unconfirmed schedule
- **THEN** its editor opens
