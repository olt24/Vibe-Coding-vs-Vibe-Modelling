# simulated-twins Specification

## Purpose

Defines the simulated twins that mirror the machines of the simulation engine while a run is active, and the activity samples written for them.

## Requirements

### Requirement: One simulated twin per machine
The system SHALL keep exactly one `SimulatedTwin` per machine, in process order, created at start-up if it does not exist; starting the application again SHALL NOT create a second one.

#### Scenario: First start
- **WHEN** the application starts for the first time
- **THEN** six simulated twins exist, one per machine, with state IDLE

### Requirement: Twins follow the engine
While a run is active, the run controller SHALL update every simulated twin from the engine with each progress push: the state (RUNNING during an activity, OVERHEATED during an overheating phase, IDLE in a wait state), the name of the state of Table 4.2, the heat level, the overload and the overheating counter.

#### Scenario: Machine working
- **WHEN** a machine of the engine is in an activity state during a run
- **THEN** its simulated twin has state RUNNING and the name of that state

### Requirement: Overload
The overload SHALL be the heat level divided by `HEAT_THRESHOLD` times 100, rounded to the nearest whole percent.

#### Scenario: Heat level 21
- **WHEN** the heat level is 21 and `HEAT_THRESHOLD` is 20
- **THEN** the overload is 105 %

### Requirement: Reset at each run start
At the start of a run all simulated twins SHALL be set back to state IDLE with heat level, overload and counter 0, and the simulated samples of the earlier run SHALL be deleted.

#### Scenario: Second run
- **WHEN** a run starts after an earlier run in which a machine overheated
- **THEN** every simulated twin has counter 0 and heat level 0

### Requirement: Simulated activity samples
While a run is active, about once a second a `SimulatedActivitySample` SHALL be written per machine (running or not), and at most 60 samples SHALL remain per machine, the newest ones.

#### Scenario: Long run
- **WHEN** a run has written more than 60 samples for a machine
- **THEN** exactly 60 remain for it
