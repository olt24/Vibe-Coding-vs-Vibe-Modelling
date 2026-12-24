# maintenance-transfer Specification

## Purpose

Carries the dates of maintenance schedules that are applied to monitoring over to the monitored machines.

## Requirements

### Requirement: When dates are transferred
The backend SHALL transfer maintenance dates after every save of an edited schedule, after creating a schedule that is applied to monitoring, and every 30 minutes (`MAINTENANCE_APPLY_INTERVAL`). Deleting a schedule SHALL NOT transfer (SCH-8, I-18).

#### Scenario: Saving an edit
- **WHEN** a schedule is saved with "apply to monitoring"
- **THEN** its machine shows the dates at once

#### Scenario: Creating an applied schedule
- **WHEN** a schedule that is applied to monitoring is created
- **THEN** its machine shows the dates at once

#### Scenario: Time passes
- **WHEN** an occurrence of an applied schedule passes
- **THEN** the next 30-minute transfer moves the dates on

#### Scenario: Deleting
- **WHEN** an applied schedule is deleted
- **THEN** no dates change

### Requirement: Dates of a machine
For each machine with applied schedules, confirmed or not, `lastMaintenance` SHALL be the date (`yyyy-MM-dd`) of their latest occurrence at or before now, else "Never", and `maintenanceDue` the date of their earliest occurrence after now, else "Unknown". The calendar horizon SHALL NOT limit them (SCH-8, I-17).

#### Scenario: Several schedules
- **WHEN** two applied schedules name one machine
- **THEN** the later of the past dates and the earlier of the coming dates are taken

#### Scenario: Only in the future
- **WHEN** the only applied schedule of a machine has not started yet
- **THEN** the machine shows "Never" and its start date as due

#### Scenario: Occurring now
- **WHEN** an occurrence is at this very time
- **THEN** it is the last maintenance and the one after it is due

#### Scenario: Beyond the horizon
- **WHEN** a schedule started more than two years ago
- **THEN** both dates still follow its interval

### Requirement: Other machines
A machine without an applied schedule SHALL keep its values, also after its schedule was deleted or is no longer applied. Schedule keys SHALL name machines by SRS Table 1.2; a schedule whose machine is not configured SHALL be ignored.

#### Scenario: Not applied
- **WHEN** a schedule that is not applied is saved
- **THEN** its machine keeps its values

#### Scenario: No longer applied
- **WHEN** the only applied schedule of a machine is saved without "apply to monitoring"
- **THEN** the machine keeps the dates it had

#### Scenario: Keys
- **WHEN** schedules for `vacuumGripper2` and `highBay` are applied
- **THEN** the dates appear on `VacuumGripper02` and `HighBay01`

#### Scenario: Not configured
- **WHEN** an applied schedule names a machine the configuration does not have
- **THEN** the other machines still get their dates

### Requirement: Effect on monitoring
After each transfer the health score SHALL be recomputed, and changed machines and statistics SHALL be pushed, so open dashboard and details views follow without reload (MON-6, GEN-2, AC-15).

#### Scenario: Applied schedule
- **WHEN** a `conveyorBelt` schedule from 10 days ago, every 30 days, is applied
- **THEN** ConveyorBelt #1 shows last maintenance today − 10 and due today + 20 and the health score is 67

#### Scenario: Error afterwards
- **WHEN** that machine then enters ERROR
- **THEN** the health score is 25

#### Scenario: Nothing changed
- **WHEN** a transfer finds the dates the machines already have
- **THEN** no machine is pushed
