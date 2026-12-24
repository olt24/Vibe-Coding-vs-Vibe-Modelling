# production-metrics Specification

## Purpose

Defines the invented metrics DTPS derives while monitoring: message counts, CO2 and energy totals and the health score.

## Requirements

### Requirement: Message counts and totals
Accepted messages SHALL be counted per machine. At every 100th message of a machine, 100 × its type's `co2PerEvent` SHALL be added to the CO2 total in g and 100 × its `electricityKwhPerEvent` to the energy total in kWh. Counts and totals SHALL start at 0 at backend start.

#### Scenario: Below the step
- **WHEN** a machine has received 99 messages
- **THEN** the totals are unchanged

#### Scenario: AC-2
- **WHEN** one pass of M-1 is processed after backend start
- **THEN** the CO2 total is 41,000.00 g, the energy total 109.21 kWh and the health score unknown

### Requirement: Health score
The health score SHALL be the rounded mean of the machine scores over machines whose last maintenance and maintenance due are dates with due after last, and −1 without such machines. A score SHALL be round(100 × (1 − d ÷ D)), clamped to 0–100, with d the days from last maintenance to today and D the days from last maintenance to due.

#### Scenario: One maintained machine
- **WHEN** one machine was maintained 10 days ago and is due in 20 days
- **THEN** the health score is 67

#### Scenario: No usable dates
- **WHEN** every machine has "Never" or "Unknown", or a due date not after the last maintenance
- **THEN** the health score is −1

#### Scenario: Overdue
- **WHEN** a machine's due date has passed
- **THEN** its score is 0

### Requirement: Error cap
While a machine is in ERROR its score SHALL be at most 25.

#### Scenario: Maintained machine in ERROR
- **WHEN** the machine with score 67 goes into ERROR
- **THEN** the health score is 25

### Requirement: Recomputation
The health score SHALL be recomputed on every state change of a machine and whenever maintenance dates have been changed and a recomputation is requested.

#### Scenario: Dates changed
- **WHEN** maintenance dates change and recomputation is requested
- **THEN** the global statistics hold the new score
