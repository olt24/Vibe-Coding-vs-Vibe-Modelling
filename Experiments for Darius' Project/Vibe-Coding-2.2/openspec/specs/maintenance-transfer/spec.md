# maintenance-transfer Specification

## Purpose
Defines how maintenance dates of schedules applied to monitoring are transferred to the monitored machines: the rules per machine, the triggers and the effect on the health score and the live views.

## Requirements

### Requirement: Dates per machine
For each machine with at least one schedule applied to monitoring, whether confirmed or not, `lastMaintenance` SHALL become the date (`yyyy-MM-dd`) of the latest occurrence at or before now over those schedules, or "Never" if there is none, and `maintenanceDue` the date of the earliest occurrence after now, or "Unknown" if there is none. Occurrences here SHALL not be limited by the calendar horizon. The schedule keys map to machines by Table 1.2.

#### Scenario: Several schedules on one machine
- **WHEN** two applied schedules of the conveyor belt have occurrences 3 and 10 days ago and 4 and 8 days ahead
- **THEN** its last maintenance is 3 days ago and its maintenance due 4 days ahead

#### Scenario: Future schedule only
- **WHEN** the only applied schedule starts in 5 days
- **THEN** the last maintenance is "Never" and the maintenance due is that start date

#### Scenario: Old schedule
- **WHEN** an applied weekly schedule started three years ago
- **THEN** its last maintenance and its maintenance due are the dates around now

### Requirement: Machines without applied schedules
A machine without an applied schedule SHALL keep its values, also after its applied schedule was deleted or unapplied.

#### Scenario: Unapplied schedule
- **WHEN** a schedule is not applied to monitoring
- **THEN** its machine's dates do not change

#### Scenario: Deleted schedule
- **WHEN** an applied schedule is deleted
- **THEN** the machine keeps its dates and no transfer runs

### Requirement: Triggers
The transfer SHALL run after every save of an edited schedule, after the creation of a schedule that is applied, and every 30 minutes (MAINTENANCE_APPLY_INTERVAL), and not on deletion.

#### Scenario: Save
- **WHEN** a schedule is edited with apply to monitoring and saved
- **THEN** the machine's dates change at once

#### Scenario: Interval
- **WHEN** the backend has started
- **THEN** the transfer is scheduled every 30 minutes

### Requirement: Effect on monitoring
After a transfer the health score SHALL be recomputed and the changed machines and statistics pushed, so that the dashboard and the machine details update without a reload.

#### Scenario: AC-15
- **WHEN** a conveyorBelt schedule from today minus 10 days, every 30 days, is applied and saved
- **THEN** ConveyorBelt #1 shows last maintenance today minus 10 days and maintenance due today plus 20 days, and the health score is 67 %; after an ERROR message for that machine it is 25 %
