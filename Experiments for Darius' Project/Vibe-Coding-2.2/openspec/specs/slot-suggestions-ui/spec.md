# slot-suggestions-ui Specification

## Purpose
Defines the maintenance planning section of the schedule edit dialog: the peak window, the throughput chart, the suggested slots and picking one.

## Requirements

### Requirement: Peak window
The edit dialog SHALL offer a peak window with a start and an end time, default 08:00 to 16:00, which is not stored with the schedule.

#### Scenario: Default
- **WHEN** the edit dialog opens
- **THEN** the window reads 08:00 and 16:00

### Requirement: Throughput chart
The edit dialog SHALL show a chart of the daily throughput profile with the peak window and the suggested slots marked.

#### Scenario: Chart
- **WHEN** the edit dialog is open
- **THEN** a chart of 1,440 profile values is drawn, and drawn again when the window changes

### Requirement: Suggested slots
The edit dialog SHALL show up to two suggested slots for the duration currently in the form, each with its time range and its depletion in whole percent, and fetch them again when the duration, its unit or the window changes.

#### Scenario: AC-14 values
- **WHEN** the duration is 120 minutes, then 60 minutes
- **THEN** the dialog shows 23:00-01:00 at 6 % with 00:15-02:15 at 16 %, then 23:30-00:30 at 3 % with 00:30-01:30 at 12 %

### Requirement: Picking a slot
Picking a suggested slot SHALL set only the time of day of the start, leaving its date, and SHALL make the save confirm the schedule (`timePicked`), also if the time is edited afterwards.

#### Scenario: AC-14
- **WHEN** the best slot for 60 minutes is picked and the schedule saved
- **THEN** it starts on its date at 23:30, lasts 60 minutes and is confirmed
