# health-score Specification

## Purpose
Defines the health score derived from the machines' maintenance dates and states, shown on the dashboard.

## Requirements

### Requirement: Machine score
A machine SHALL take part in the health score only if its `lastMaintenance` and `maintenanceDue` are both dates and the due date is after the last maintenance date. Its score SHALL be round(100 × (1 − d ÷ D)) clamped to 0 to 100, where d is the number of days from last maintenance to today and D the number of days from last maintenance to due, and halves SHALL round up.

#### Scenario: Halfway
- **WHEN** a machine was maintained 10 days ago and is due in 10 days
- **THEN** its score is 50

#### Scenario: Maintained today
- **WHEN** last maintenance is today and due is in 30 days
- **THEN** its score is 100

#### Scenario: Due today
- **WHEN** today is the due date
- **THEN** its score is 0

#### Scenario: Overdue
- **WHEN** today is after the due date
- **THEN** its score is 0

#### Scenario: Maintenance in the future
- **WHEN** the last maintenance date is after today
- **THEN** its score is 100

#### Scenario: Never maintained
- **WHEN** a machine's `lastMaintenance` is "Never" or its `maintenanceDue` is "Unknown", or the due date is not after the last date
- **THEN** it takes no part in the score

### Requirement: Error cap
While a machine is in state ERROR its score SHALL be at most 25.

#### Scenario: Fresh machine in error
- **WHEN** a machine with score 100 is in ERROR
- **THEN** its score is 25

#### Scenario: Low score in error
- **WHEN** a machine with score 10 is in ERROR
- **THEN** its score is 10

### Requirement: Health score
The health score SHALL be the mean of the scores of the participating machines, rounded half up, and SHALL be -1 (unknown) if no machine participates.

#### Scenario: Mean
- **WHEN** two machines have scores 50 and 75
- **THEN** the health score is 63

#### Scenario: Nobody participates
- **WHEN** no machine has maintenance dates
- **THEN** the health score is -1

### Requirement: Recompute events
The health score SHALL be recomputed on every state change of a machine and whenever maintenance dates are applied to a machine, and at no other time; in particular the passing of midnight alone SHALL NOT change it.

#### Scenario: State change
- **WHEN** a participating machine goes to ERROR
- **THEN** the health score is recomputed with the cap

#### Scenario: Dates applied
- **WHEN** maintenance dates are applied to a machine
- **THEN** its attributes show the dates and the health score is recomputed

#### Scenario: No change of state
- **WHEN** a message changes an attribute but not the state
- **THEN** the health score is not recomputed

### Requirement: Apply maintenance dates
The backend SHALL provide an operation that sets a machine's `lastMaintenance` and `maintenanceDue` from dates (a missing date meaning "Never" or "Unknown"), stores the machine and recomputes the health score.

#### Scenario: Dates written
- **WHEN** the dates 2026-01-01 and 2026-02-01 are applied to a machine
- **THEN** `lastMaintenance` is "2026-01-01" and `maintenanceDue` is "2026-02-01"
