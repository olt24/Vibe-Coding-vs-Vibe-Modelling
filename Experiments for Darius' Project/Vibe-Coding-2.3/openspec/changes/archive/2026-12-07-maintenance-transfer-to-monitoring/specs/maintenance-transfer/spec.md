# maintenance-transfer Specification

## Purpose
Defines how the maintenance dates of monitored machines are derived from the schedules applied to monitoring, and when that transfer happens.

## ADDED Requirements

### Requirement: Transfer times
The maintenance dates SHALL be transferred after every save of an edited schedule and every 30 minutes. Deleting a schedule SHALL not trigger a transfer.

#### Scenario: Saved edit
- **WHEN** a schedule is edited, set to apply to monitoring and saved
- **THEN** the machine's dates are updated at once

#### Scenario: Time passes
- **WHEN** an occurrence passes
- **THEN** the next transfer, at most 30 minutes later, moves the dates

### Requirement: Dates from applied schedules
For each machine with at least one applied schedule, confirmed or not, `lastMaintenance` SHALL be the date of the latest occurrence at or before now over those schedules, or "Never", and `maintenanceDue` the date of the earliest occurrence after now, or "Unknown". Occurrences SHALL not be limited by the calendar horizon. Schedule keys map to the machines of the line.

#### Scenario: Acceptance schedule
- **WHEN** an applied schedule started 10 days ago and repeats every 30 days
- **THEN** the machine shows last maintenance 10 days ago and due in 20 days

#### Scenario: Several schedules for one machine
- **WHEN** two applied schedules exist for a machine
- **THEN** the most recent past and the nearest future date of either are shown

#### Scenario: Only in the future
- **WHEN** the only applied schedule has not started
- **THEN** last maintenance is "Never" and due is its start date

### Requirement: Other machines keep their values
A machine without an applied schedule SHALL keep its current dates, also after its schedule was deleted or no longer applies.

#### Scenario: Not applied
- **WHEN** a schedule that is not applied is saved
- **THEN** its machine's dates do not change

#### Scenario: Applied schedule deleted
- **WHEN** the only applied schedule of a machine is deleted and a transfer runs
- **THEN** the machine keeps the dates it had

### Requirement: Score and live views
After a transfer the health score SHALL be recomputed, and machines whose dates changed and changed statistics SHALL be pushed, so that dashboard and machine details update without reload.

#### Scenario: Dashboard
- **WHEN** the acceptance schedule is applied while the dashboard is open
- **THEN** the health score shows 67 % without a reload
