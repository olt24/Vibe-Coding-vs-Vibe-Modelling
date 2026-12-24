# maintenance-scheduling Specification

## Purpose

Lets the user plan recurring maintenance for the machines of the line, see it in a calendar and export it.

## Requirements

### Requirement: Creating a schedule
The user SHALL be able to create a schedule from a description, a machine of the line, a start date, a duration with unit minutes or hours and an interval with unit hours, days, weeks, months or years. The schedule SHALL store the machine as its schedule key, start at 00:00 of the date, be unconfirmed and not applied to monitoring. After it is created the form SHALL be cleared.

#### Scenario: Belt check
- **WHEN** the user creates "Belt check" for ConveyorBelt #1 from date D, 30 minutes, every 1 week
- **THEN** a schedule with machine conveyorBelt and start D 00:00 exists, unconfirmed and not applied, and the form is empty again

### Requirement: Refusing invalid schedules
All fields SHALL be required, the description not blank, and duration and interval positive whole numbers. Invalid input MUST create nothing. The form SHALL name the problem, and the create action SHALL refuse such input also when it is called directly, as it does an unknown machine key or unit or a date that does not exist.

#### Scenario: Missing field
- **WHEN** the user creates a schedule without a start date
- **THEN** a message asks for the start date and no schedule is created

#### Scenario: Not a positive whole number
- **WHEN** the duration is 0, -1 or 1.5
- **THEN** a message names the duration and no schedule is created

#### Scenario: Direct call
- **WHEN** the create action is called with an interval of 0 or the date 2027-02-30
- **THEN** it fails and no schedule exists

### Requirement: Occurrences
Occurrence k of a schedule SHALL be its start plus k times its interval, for k from 0, up to and including the time two years after the start. Hours, days and weeks are wall-clock steps. Months and years MUST be counted from the start, a day that the target month lacks becoming its last day.

#### Scenario: Weekly for two years
- **WHEN** a schedule repeats every week
- **THEN** it has 105 occurrences, the first at its start

#### Scenario: Month end
- **WHEN** a schedule starting on 31 January repeats every month
- **THEN** its next occurrences are the last day of February, 31 March and 30 April

#### Scenario: Leap day
- **WHEN** a schedule starting on 29 February 2028 repeats every year
- **THEN** its occurrences are on 28 February 2029 and 28 February 2030

### Requirement: Month calendar
The scheduling overview SHALL show one month as a calendar with weeks starting on Monday, with previous, next and today navigation, the current month at first. Every occurrence of every schedule in that month SHALL be shown on its day with time, description and machine, coloured per machine. Occurrences of unconfirmed schedules SHALL carry a warning mark. The calendar SHALL change without reload when schedules are created.

#### Scenario: New schedule
- **WHEN** "Belt check" is created from today, every week
- **THEN** today shows it with a warning mark and so does the same weekday of the following weeks

#### Scenario: Navigation
- **WHEN** the user goes to the next month and then to today
- **THEN** the calendar shows the following month and then the current one

### Requirement: CSV export
The user SHALL be able to download all schedules as `schedules.csv`: the unquoted header `machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified` and one row per schedule in creation order, every field in double quotes with inner quotes doubled, the machine as schedule key, the start as local `yyyy-MM-ddTHH:mm`, units as lower-case words and booleans as true or false. Lines SHALL end with a line feed, also the last.

#### Scenario: Row of the belt check
- **WHEN** the "Belt check" schedule from date D is exported
- **THEN** its row reads "conveyorBelt","Belt check","DT00:00","30","minutes","1","weeks","false"

#### Scenario: Quotes
- **WHEN** a description holds a double quote and a comma
- **THEN** its field is quoted with the double quote doubled

### Requirement: Upcoming confirmed schedules
Beside the calendar the overview SHALL list up to 3 confirmed schedules ordered by their next occurrence, which is the first at or after now without a horizon, each with machine, duration and the date and time of that occurrence.

#### Scenario: Order and limit
- **WHEN** four confirmed schedules exist
- **THEN** the three with the earliest next occurrences are listed, soonest first

#### Scenario: Beyond the calendar horizon
- **WHEN** a confirmed schedule started more than two years ago
- **THEN** it is listed with its next occurrence from now

### Requirement: Unconfirmed schedules
Beside the calendar the overview SHALL list up to 3 unconfirmed schedules in order of creation, oldest first, each with machine, duration, a warning mark and an action that opens it for editing.

#### Scenario: Oldest first
- **WHEN** four unconfirmed schedules exist
- **THEN** the three created first are listed in that order

#### Scenario: Editing from the list
- **WHEN** the user uses the edit action of a listed schedule
- **THEN** the editor opens with its values

### Requirement: Occurrence details
Selecting an occurrence in the calendar SHALL show the schedule's description, machine, start, duration and interval and whether it is applied to monitoring, with actions to edit and to delete it, and for an unconfirmed schedule a hint to fix its time.

#### Scenario: Unconfirmed occurrence
- **WHEN** the user selects an occurrence of an unconfirmed schedule
- **THEN** its details and the hint are shown

### Requirement: Editing a schedule
The editor SHALL change description, machine, start date, start time, duration with unit, interval with unit and the apply-to-monitoring flag, starting from the stored values. The same fields as at creation are required and checked, and the start time MUST be a time of day. Invalid input MUST change nothing, in the editor and in the save operation, which addresses the schedule by its identifier.

#### Scenario: Invalid save
- **WHEN** the user saves with an empty description or the save operation is called with a duration of 0 or an unknown identifier
- **THEN** a message or a failure results and no schedule changes

#### Scenario: Changed values
- **WHEN** the user changes the machine and the interval and saves
- **THEN** calendar and lists show the new values

### Requirement: Confirmation
Saving SHALL mark a schedule confirmed if it already was, if the saved time of day differs from the stored one, or if the save operation is told that a time was picked. A confirmed schedule MUST NOT become unconfirmed.

#### Scenario: New time
- **WHEN** the user saves the unconfirmed "Belt check" with the start time 08:30
- **THEN** it is confirmed, its warning marks disappear and it moves to the confirmed list

#### Scenario: Only the date changes
- **WHEN** an unconfirmed schedule is saved with another date and the same time
- **THEN** it stays unconfirmed

#### Scenario: Picked time
- **WHEN** the save operation is told that a time was picked and the time is unchanged
- **THEN** the schedule is confirmed

#### Scenario: Confirmed stays confirmed
- **WHEN** a confirmed schedule is saved without a change
- **THEN** it stays confirmed

### Requirement: Deleting a schedule
The user SHALL be able to delete a schedule from its details. The delete operation SHALL address it by its identifier and fail for an unknown one. A deleted schedule SHALL disappear from calendar, lists and export without reload, also in other open views.

#### Scenario: Delete
- **WHEN** the user deletes a schedule from its details
- **THEN** the details close and no view shows the schedule any more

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

### Requirement: Maintenance dates in monitoring
A transfer SHALL give each monitored machine with at least one schedule applied to monitoring, found by the schedule key, as last maintenance the date `yyyy-MM-dd` of the latest occurrence at or before now over those schedules, "Never" if there is none, and as maintenance due the date of the earliest occurrence after now, "Unknown" if there is none. Other machines MUST keep their values.

#### Scenario: One applied schedule
- **WHEN** a schedule for conveyorBelt that starts 10 days ago and repeats every 30 days is applied to monitoring
- **THEN** ConveyorBelt #1 has as last maintenance the date 10 days ago and is due in 20 days

#### Scenario: Several applied schedules
- **WHEN** a machine has several applied schedules
- **THEN** its last maintenance is the latest of their past occurrences and its due date the earliest of their future ones

#### Scenario: Nothing past yet
- **WHEN** every applied schedule of a machine starts in the future
- **THEN** its last maintenance is "Never" and it is due on the date of the earliest start

#### Scenario: Not applied
- **WHEN** a machine has only schedules that are not applied to monitoring, or none
- **THEN** its maintenance values stay as they are

### Requirement: Occurrences used by the transfer
The transfer SHALL use the occurrences of the calendar without its two-year limit. A date for which no occurrence exists up to the year 9999 counts as none.

#### Scenario: Long ago
- **WHEN** an applied schedule started more than two years ago
- **THEN** its latest and next occurrences are still found

#### Scenario: Month interval
- **WHEN** an applied schedule starts on 31 January and repeats monthly, and now is in March after the 1st
- **THEN** the last maintenance is the last day of February and the next one is 31 March

### Requirement: When dates are transferred
A transfer SHALL run when a schedule is created with apply to monitoring, after every successful save of any schedule, and every 30 minutes of real time, first 30 minutes after the start of the backend. Deleting a schedule MUST NOT run one at once, and a refused save runs none.

#### Scenario: Saving
- **WHEN** a schedule is saved with apply to monitoring set
- **THEN** the machine shows its dates without further action

#### Scenario: Time passes
- **WHEN** 30 minutes pass after an applied schedule was deleted or an occurrence went by
- **THEN** the machines that still have applied schedules show the current dates

#### Scenario: Deleting
- **WHEN** an applied schedule is deleted
- **THEN** the machine keeps its dates until a later transfer, and keeps them for good if it has no applied schedule left

### Requirement: Health score after a transfer
After every transfer the health score SHALL be recomputed.

#### Scenario: Dashboard
- **WHEN** only ConveyorBelt #1 has dates, last maintenance 10 days ago and due in 20 days
- **THEN** the dashboard shows 67 %, and 25 % after an unreadable `isExecuting` message sets the belt into ERROR
