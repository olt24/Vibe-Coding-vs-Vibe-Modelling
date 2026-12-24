# Spec Delta

## MODIFIED Requirements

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
