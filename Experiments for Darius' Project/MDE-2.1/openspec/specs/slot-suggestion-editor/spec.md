# slot-suggestion-editor Specification

## Purpose

Defines what the schedule editor shows for slot suggestions: the peak window, the daily throughput profile and up to two suggested slots, and how picking a slot sets the time of the start and confirms the schedule.

## Requirements
### Requirement: Peak window and profile in the editor
While a schedule is edited the editor SHALL offer a peak window of two times of day, defaulting to 08:00 and 16:00 and stored nowhere, and SHALL show the daily throughput profile as a chart of 96 points, one every 15 minutes, together with the window.

#### Scenario: Defaults
- **WHEN** the editor opens
- **THEN** the window reads 08:00 and 16:00 and the chart shows the profile and the window

#### Scenario: An invalid window
- **WHEN** a window time is not a real time of day
- **THEN** no slot is suggested and the editor says that the window needs two times of day

### Requirement: Suggested slots
The editor SHALL show the best slot and, if it differs, the alternative, each with its time range and its depletion in whole percent, for the duration and unit currently in the form. They SHALL change when the duration, its unit or the window change.

#### Scenario: AC-14 with 120 minutes
- **WHEN** the duration in the form is 120 minutes
- **THEN** the suggestions read 23:00-01:00 at 6 % and 00:15-02:15 at 16 %

#### Scenario: AC-14 with 60 minutes
- **WHEN** the duration is changed to 60 minutes
- **THEN** they read 23:30-00:30 at 3 % and 00:30-01:30 at 12 %

#### Scenario: Hours
- **WHEN** the duration is 2 and the unit is hours
- **THEN** the suggestions are those of 120 minutes

### Requirement: Picking a slot
Picking a slot SHALL set only the time of day of the start in the form and SHALL make the save carry the flag that a time was picked. Changing the time by hand afterwards SHALL withdraw the flag. Nothing is stored until the schedule is saved.

#### Scenario: AC-14 pick and save
- **WHEN** the AC-13 schedule is edited to 60 minutes, the best slot is picked and the schedule is saved
- **THEN** the schedule is confirmed, starts on its date D at 23:30 and lasts 60 minutes

#### Scenario: A pick at the stored time
- **WHEN** an unconfirmed schedule stored at 00:00 is saved after a slot starting at 00:00 was picked
- **THEN** the save carries the picked flag and the schedule is confirmed

#### Scenario: A time typed after picking
- **WHEN** a slot is picked and the time is then typed by hand to another value
- **THEN** the save does not carry the picked flag

#### Scenario: Cancelling
- **WHEN** a slot is picked and the editing is cancelled
- **THEN** the schedule is unchanged
