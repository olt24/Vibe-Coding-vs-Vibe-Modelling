# health-score Specification

## Purpose

Summarises how close the machines of the line are to their next maintenance in one score.

## Requirements

### Requirement: Machine score
A machine SHALL take part only when `lastMaintenance` and `maintenanceDue` are both dates and the due date is after the last one. Its score SHALL be round(100 × (1 − d ÷ D)) limited to 0 to 100, with d the days from last maintenance to today and D the days from last maintenance to due. In ERROR it SHALL be at most 25 (`ERROR_STATE_SCORE_CAP`) (MON-6).

#### Scenario: Part way
- **WHEN** d is 10 and D is 30
- **THEN** the score is 67

#### Scenario: Error
- **WHEN** that machine is in ERROR
- **THEN** its score is 25

#### Scenario: Limits
- **WHEN** a machine is overdue, or was maintained after today
- **THEN** its score is 0, or 100

### Requirement: Health score of the line
`healthScore` SHALL be the rounded mean of the scores of the participating machines, or -1 when none takes part, stored and served by `GET /api/stats`.

#### Scenario: No dates
- **WHEN** no machine has maintenance dates
- **THEN** the health score is -1

#### Scenario: Mean
- **WHEN** two machines take part with scores 67 and 100
- **THEN** the health score is 84

### Requirement: Recomputation
The score SHALL be recomputed on every state change of a machine, whenever maintenance dates are set and after every transfer from the schedules, and at no other time (MON-6, I-21).

#### Scenario: State change
- **WHEN** a participating machine with score 67 enters ERROR and later leaves it
- **THEN** its share becomes 25 and then 67 again

#### Scenario: Dates set
- **WHEN** maintenance dates of a machine are set
- **THEN** the machine shows them and the health score is updated at once

#### Scenario: Dates removed
- **WHEN** the dates of the only participating machine are cleared
- **THEN** it shows "Never" and "Unknown" and the health score is -1

#### Scenario: Another day
- **WHEN** a day has passed and a transfer runs without changing any date
- **THEN** the health score counts the new day
