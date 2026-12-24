# Spec Delta

## ADDED Requirements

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
