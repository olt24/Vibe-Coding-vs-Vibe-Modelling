# machine-metrics Specification

## Purpose

Counts what the machines send and derives from it the invented CO2 emissions and energy consumption of the line.

## Requirements

### Requirement: Accepted messages are counted per machine
The backend SHALL count the accepted messages of each machine, starting at 0 when it starts (MON-5, ING-6). Messages with signals that Table 3.1 does not list and unreadable `isExecuting` messages count; ignored messages do not.

#### Scenario: What counts
- **WHEN** a machine receives a listed signal, a `command` and an unreadable `isExecuting`, and an actuator signal with a wrong value type
- **THEN** its count rises by 3

### Requirement: Totals grow in blocks of 100
At every 100th accepted message of a machine (`STATS_UPDATE_INTERVAL`) the backend SHALL add 100 × `co2PerEvent` of its type to `totalCo2Emissions` (g) and 100 × `electricityKwhPerEvent` to `totalEnergyConsumption` (kWh). Both totals SHALL start at 0, be stored and be served by `GET /api/stats`.

#### Scenario: Below the interval
- **WHEN** a machine has 99 accepted messages
- **THEN** the totals are 0

#### Scenario: One block
- **WHEN** the conveyor belt reaches 100 accepted messages
- **THEN** the totals are 80 g and 0.1 kWh

#### Scenario: Separate machines
- **WHEN** two machines have 60 accepted messages each
- **THEN** the totals are 0

#### Scenario: One pass of M-1
- **WHEN** one complete pass of M-1 has been processed from the start (AC-2)
- **THEN** the counts in line order are 374, 11368, 117, 6080, 538 and 13407, the totals are 41,000.00 g and 109.21 kWh and the health score is -1

### Requirement: Counts are logged
While counts change, the backend SHALL log the accepted-message count of each machine, in line order, at INFO level every 10 s, and SHALL log nothing while they do not change.

#### Scenario: Idle line
- **WHEN** no message was accepted since the last log
- **THEN** no counts are logged

### Requirement: Processing keeps up with the replay
Processing SHALL keep up with the busiest second of M-1, 416 messages, without losing messages or falling behind (PER-1).

#### Scenario: Whole recording
- **WHEN** all 31,911 messages of M-1 are processed one after another
- **THEN** it takes less than 30 s

#### Scenario: Live pass
- **WHEN** one pass is replayed through the broker
- **THEN** every message that counts is counted
