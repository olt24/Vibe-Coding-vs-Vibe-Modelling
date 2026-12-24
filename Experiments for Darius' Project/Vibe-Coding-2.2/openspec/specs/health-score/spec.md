# health-score Specification

## Purpose
Defines the machine scores and the global health score computed from maintenance dates, the ERROR cap, and the events that recompute it.

## Requirements

### Requirement: Machine scores
Only machines whose `lastMaintenance` and `maintenanceDue` are both dates (`yyyy-MM-dd`) with due after last SHALL take part. A machine's score SHALL be round(100 × (1 − d ÷ D)) clamped to 0 to 100, where d is the number of days from last maintenance to today and D the number of days from last maintenance to due. While the machine is in ERROR its score SHALL be at most 25 (`ERROR_STATE_SCORE_CAP`).

#### Scenario: Halfway
- **WHEN** last maintenance was 10 days ago and due is in 10 days
- **THEN** the machine's score is 50

#### Scenario: Overdue
- **WHEN** today is after the due date
- **THEN** the machine's score is 0

#### Scenario: Error cap
- **WHEN** a machine with score 90 is in ERROR
- **THEN** its score is 25

### Requirement: Global health score
The health score SHALL be the rounded mean of the machine scores of the participating machines, or -1 (unknown) when no machine takes part.

#### Scenario: No maintenance data
- **WHEN** all machines have last maintenance "Never"
- **THEN** the health score is -1

### Requirement: Recompute events
The health score SHALL be recomputed on every state change of a machine and whenever maintenance dates are applied through the provided method, which sets a machine's dates, persists the machine and recomputes. It SHALL NOT be recomputed otherwise, in particular not at midnight by itself.

#### Scenario: State change
- **WHEN** a participating machine goes into ERROR
- **THEN** the health score reflects the capped score at once

#### Scenario: Dates applied
- **WHEN** maintenance dates are applied to a machine
- **THEN** the health score includes that machine at once
