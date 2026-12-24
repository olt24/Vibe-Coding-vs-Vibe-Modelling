# message-metrics Specification

## Purpose
Defines the per-machine accepted-message counters, the invented CO2 and energy totals added at every 100th message, their persistence and API, the periodic count log, and the throughput the ingestion must sustain.

## Requirements

### Requirement: Accepted-message counters
The backend SHALL count the accepted messages of each machine. Messages with signals Table 3.1 does not list SHALL count; ignored and invalid messages SHALL NOT. Invalid `isExecuting` payloads SHALL count. Counters SHALL start at 0 when the backend starts.

#### Scenario: Counted and not counted
- **WHEN** a HighBay receives one valid message, one unlisted signal, one invalid value and one message for an unregistered machine
- **THEN** the HighBay counter is 2

### Requirement: Totals every 100th message
At every 100th accepted message of a machine (`STATS_UPDATE_INTERVAL`) the backend SHALL add 100 × `co2PerEvent` to the CO2 total (g) and 100 × `electricityKwhPerEvent` to the energy total (kWh), using the factors of the machine's type. Totals SHALL start at 0 and SHALL be accumulated without floating-point drift.

#### Scenario: One step
- **WHEN** the VacuumGripper counter reaches 100
- **THEN** the CO2 total is 120.0 g and the energy total 0.12 kWh

#### Scenario: Between steps
- **WHEN** a machine has counted 99 messages
- **THEN** the totals are unchanged

### Requirement: Persisted and served statistics
The global statistics SHALL be persisted and served by `GET /api/stats` with the fields `healthScore`, `totalCo2Emissions` and `totalEnergyConsumption`.

#### Scenario: After a step
- **WHEN** a total changes
- **THEN** `GET /api/stats` shows the new value

### Requirement: Count log
The backend SHALL log the accepted-message count of each machine at INFO level every 10 s while the counts change, and SHALL NOT log when they did not change.

#### Scenario: Quiet
- **WHEN** no message is accepted for 10 s
- **THEN** no count line is logged

### Requirement: Keeping up with the replay
The backend SHALL process the busiest second of M-1 (416 messages) within one second without losing a message, and SHALL process all of M-1 so that every accepted message is counted.

#### Scenario: Busiest second
- **WHEN** the 416 messages of the busiest second of M-1 arrive at once
- **THEN** all are processed and counted within 1 s

### Requirement: Totals after M-1
After one pass of M-1 the CO2 total SHALL be 41,000.00 g and the energy total 109.21 kWh.

#### Scenario: AC-2
- **WHEN** all of M-1 is processed
- **THEN** `GET /api/stats` shows 41000.0 g and 109.21 kWh
