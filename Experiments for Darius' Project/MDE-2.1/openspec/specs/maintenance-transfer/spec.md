# maintenance-transfer Specification

## Purpose

Defines when DTPS transfers maintenance dates from the schedules applied to monitoring to the monitored machines, what the transfer writes, and that the health score is recomputed afterwards (SRS SCH-8, MON-6).

## Requirements
### Requirement: Dates written to a machine
For each machine, found by the schedule key of its schedules, that has at least one schedule applied to monitoring, the transfer SHALL set `lastMaintenance` to the date (`yyyy-MM-dd`) of the latest occurrence at or before now over its applied schedules, or `Never` if there is none, and `maintenanceDue` to the date of the earliest occurrence after now, or `Unknown` if there is none. Schedules that are not applied SHALL be ignored.

#### Scenario: AC-15
- **WHEN** an applied schedule for conveyorBelt starts today minus 10 days with an interval of 30 days
- **THEN** ConveyorBelt #1 has lastMaintenance today minus 10 days and maintenanceDue today plus 20 days

#### Scenario: Several applied schedules on one machine
- **WHEN** a machine has two applied schedules
- **THEN** lastMaintenance is the latest of their latest occurrences and maintenanceDue the earliest of their earliest occurrences

#### Scenario: No occurrence yet
- **WHEN** all applied schedules of a machine start in the future
- **THEN** lastMaintenance is `Never` and maintenanceDue is the earliest start

#### Scenario: Not applied
- **WHEN** a schedule is not applied to monitoring
- **THEN** it changes no date

### Requirement: Other machines keep their values
A machine without an applied schedule SHALL keep its maintenance values, also one that had applied schedules before and has none now.

#### Scenario: A machine without schedules
- **WHEN** the transfer runs
- **THEN** a machine that no applied schedule names keeps its lastMaintenance and maintenanceDue

#### Scenario: Unapplying
- **WHEN** the only applied schedule of a machine is saved without apply to monitoring
- **THEN** the machine keeps the dates it has

### Requirement: Triggers
The transfer SHALL run when a schedule is created with apply to monitoring, whenever any schedule is saved, and every `MAINTENANCE_APPLY_INTERVAL` of real time, 30 minutes by default, the first run one period after the start. The period SHALL be settable for tests. Deleting a schedule SHALL trigger nothing at once.

#### Scenario: A save
- **WHEN** a schedule is saved with apply to monitoring
- **THEN** its machine shows the dates at once

#### Scenario: A create with the flag
- **WHEN** a schedule is created with apply to monitoring set
- **THEN** the transfer runs; a schedule created without it does not apply

#### Scenario: Periodic
- **WHEN** the period has passed since the start and a date has become due in the meantime
- **THEN** the periodic run writes the new dates without a save

#### Scenario: Deletion
- **WHEN** an applied schedule is deleted
- **THEN** the machine keeps its dates until the next transfer, and the next transfer does not count the deleted schedule

#### Scenario: A failed save
- **WHEN** a save fails its checks
- **THEN** no transfer runs

### Requirement: Health score after the transfer
After every transfer the health score SHALL be recomputed from the machines' dates (MON-6).

#### Scenario: AC-15 score
- **WHEN** the dates of ConveyorBelt #1 are today minus 10 days and today plus 20 days
- **THEN** the health score is 67 %, and 25 % while the machine is in ERROR

#### Scenario: Dashboard and views
- **WHEN** the transfer has written the dates
- **THEN** the monitoring views and the dashboard show them without reloading
