# simulated-twins Specification

## Purpose

Represents the six machines of the active simulation run, so that views can show the simulated line without touching the live twins.

## Requirements

### Requirement: Six simulated twins
The system SHALL keep exactly one simulated twin per machine, from the start of the backend on, each with the machine name, `state`, the name of its state of SRS Table 4.2, its heat level, its overload as the heat level in percent of `HEAT_THRESHOLD` (rounded) and its overheating counter.

#### Scenario: Backend start
- **WHEN** the backend has started, once or repeatedly
- **THEN** there are six simulated twins in process order, `IDLE`, without heat and without overheating events

#### Scenario: Overload
- **WHEN** the simulated twin of `VacuumGripper01` is given a heat level of 21 with one overheating event
- **THEN** its overload is 105 % and its overheating counter 1

### Requirement: Simulated twins follow the run
While a run is active the simulated twins SHALL show the machines of the run, at least every 300 ms: `state` `OVERHEATED` during an overheating, `RUNNING` during an activity and `IDLE` in a wait state. They SHALL start afresh with every run.

#### Scenario: Working machine
- **WHEN** a machine of the run is in an activity
- **THEN** its simulated twin is `RUNNING` and names that state

#### Scenario: Overheating
- **WHEN** a machine of the run overheats
- **THEN** its simulated twin is `OVERHEATED`, its overheating counter has risen by one and its heat level is the machine's, which was reset to 0

#### Scenario: Next run
- **WHEN** a run is started after another one
- **THEN** the simulated twins show the new run, without counts of the earlier one

### Requirement: Simulated activity
While a run is active the system SHALL record each second of real time for each machine whether its simulated twin is `RUNNING`, keep the newest 60 such samples per machine, apart from the live ones, and remove them when a run starts and when the backend starts.

#### Scenario: Long run
- **WHEN** a run has been active for more than a minute
- **THEN** each machine has exactly 60 simulated samples

#### Scenario: Next run
- **WHEN** a run is started after another one
- **THEN** only samples of the new run are simulated samples

### Requirement: Live twins keep their own values
A run SHALL NOT change a live twin or a live activity sample; both continue to follow the received messages during a run.

#### Scenario: Message during a run
- **WHEN** a message changes a machine while a run is active
- **THEN** its live twin takes the value and its simulated twin is not affected
