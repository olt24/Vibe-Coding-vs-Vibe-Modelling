# message-metrics Specification

## Purpose
Defines the per-machine message counters and the invented CO2 and energy totals that grow with them.

## Requirements

### Requirement: Count accepted messages
The backend SHALL count the accepted messages of each machine. Messages with signals that no rule lists SHALL count; ignored and invalid messages SHALL NOT. Counters SHALL start at 0 when the backend starts.

#### Scenario: Only accepted messages count
- **WHEN** a valid message, an invalid message and a message for an unregistered machine arrive for one machine
- **THEN** that machine's counter is 1

#### Scenario: Unlisted signal counts
- **WHEN** a message with signal `command` arrives for a machine
- **THEN** its counter increases by 1

### Requirement: Totals at every hundredth message
At every 100th accepted message of a machine the backend SHALL add 100 × the machine type's `co2PerEvent` to the CO2 total (g) and 100 × its `electricityKwhPerEvent` to the energy total (kWh). Totals SHALL start at 0 when the backend starts.

#### Scenario: Before the step
- **WHEN** 99 messages of a machine have been accepted
- **THEN** both totals are unchanged

#### Scenario: At the step
- **WHEN** the 100th message of a vacuum gripper is accepted
- **THEN** the CO2 total grows by 120 g and the energy total by 0.12 kWh

#### Scenario: Several machines
- **WHEN** machines of different types each reach 100 messages
- **THEN** each adds its own type's factors

### Requirement: Recorded data totals
After one pass of the recorded line data (31,911 messages, 31,884 of them accepted) the CO2 total SHALL be 41,000.00 g and the energy total 109.21 kWh.

#### Scenario: One recorded pass
- **WHEN** all recorded messages are processed into freshly started machines
- **THEN** the counters are ConveyorBelt 117, HighBay 13,407, MultiProcessing 538, SortingLine 374, VacuumGripper #1 11,368 and VacuumGripper #2 6,080, and the totals are 41,000.00 g and 109.21 kWh

### Requirement: Periodic count log
While the counts change, the backend SHALL log the accepted-message count of each machine at INFO level every 10 seconds.

#### Scenario: Counts changing
- **WHEN** messages were accepted during the last 10 seconds
- **THEN** one log line per machine with its count is written

#### Scenario: Quiet
- **WHEN** no message was accepted since the last log
- **THEN** nothing is logged
