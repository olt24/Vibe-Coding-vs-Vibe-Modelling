# maintenance-transfer Specification

## Purpose
Defines how maintenance schedules that are applied to monitoring set the maintenance dates of the monitored machines, and when that happens.

## Requirements

### Requirement: Dates from applied schedules
For every machine, found by schedule key, with at least one schedule applied to monitoring, `lastMaintenance` SHALL become the date `yyyy-MM-dd` of the latest occurrence at or before now over those schedules, "Never" if there is none, and `maintenanceDue` the date of the earliest occurrence after now, "Unknown" if there is none. Occurrences follow the date rules of the calendar and are not limited by its horizon. Machines without an applied schedule SHALL keep their values.

#### Scenario: Several schedules
- **WHEN** two applied schedules name one machine
- **THEN** it shows the later of their past occurrences and the earlier of their coming ones

#### Scenario: Not yet started
- **WHEN** the only applied schedule starts after now
- **THEN** the machine shows "Never" and the date of its start as due

#### Scenario: Month interval
- **WHEN** an applied schedule started on 31 January repeats monthly and now is 1 March
- **THEN** the machine shows the last day of February and 31 March

#### Scenario: Not applied
- **WHEN** a machine's schedules are not applied to monitoring
- **THEN** its dates stay as they are

### Requirement: Health score follows
After a transfer the health score SHALL be recomputed.

#### Scenario: AC-15
- **WHEN** a schedule for conveyorBelt starting ten days ago and repeating every 30 days is saved as applied
- **THEN** ConveyorBelt #1 shows the date ten days ago and the date in 20 days, and the health score is 67 %, or 25 % while the machine is in ERROR

### Requirement: When dates are transferred
A transfer SHALL run whenever any schedule is saved, whenever a schedule is created as applied to monitoring and every 30 minutes of real time, first 30 minutes after start. Deleting a schedule SHALL trigger none.

#### Scenario: Saving another schedule
- **WHEN** a schedule that is not applied is saved
- **THEN** the dates of machines with applied schedules are brought up to date

#### Scenario: Time passes
- **WHEN** an occurrence passes and nothing is saved
- **THEN** the next periodic transfer moves the dates on

#### Scenario: Deleting
- **WHEN** the only applied schedule of a machine is deleted
- **THEN** its dates stay, also after later transfers
