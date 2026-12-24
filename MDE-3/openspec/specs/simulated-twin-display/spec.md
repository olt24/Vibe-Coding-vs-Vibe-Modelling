# simulated-twin-display Specification

## Purpose
Shows the simulated line on the Monitoring page while a run is active, labels the data source, and adds the simulated overload and overheating counter to the machine details.

## Requirements

### Requirement: Simulated twins
The system SHALL keep one simulated twin per machine, in process order, created when the backend starts and reset when a run starts, and SHALL bring them up to date about every 250 ms of real time during a run with the state (RUNNING during an activity, IDLE in a wait state, OVERHEATED while overheated), the name of the machine's state in its state machine, the heat level and the number of overheating events.

#### Scenario: Overheating event
- **WHEN** a machine overheats during a run
- **THEN** its simulated twin shows state OVERHEATED and an overheating counter increased by one

#### Scenario: Reset at run start
- **WHEN** a run starts
- **THEN** all six simulated twins are in their initial state with heat level 0, overload 0 and counter 0

### Requirement: Overload
The overload of a simulated twin SHALL be its heat level divided by the overheating threshold of 20, times 100, rounded.

#### Scenario: Overload
- **WHEN** a machine has heat level 21
- **THEN** its simulated twin shows an overload of 105 %

### Requirement: Simulated activity samples
During a run the system SHALL write one activity sample per machine for each second of real time, with the time and whether the simulated machine was RUNNING, SHALL keep only the newest 60 per machine and SHALL remove all of them when a run starts.

#### Scenario: Sixty samples
- **WHEN** a run lasts more than 60 seconds
- **THEN** each machine has exactly its newest 60 simulated samples

### Requirement: Source of the Monitoring page
While a run is active the Monitoring page SHALL show the simulated twins' state in its cards and in the schematic and SHALL state "Simulation — run N" for the active run N as the data source; while no run is active it SHALL show the live twins and state "Live".

#### Scenario: Label switches
- **WHEN** a run becomes active and later ends
- **THEN** the source label reads "Source: Simulation — run N" during the run and "Source: Live" otherwise

#### Scenario: Card follows the simulation
- **WHEN** a run is active and the simulated twin of a machine is RUNNING while its live twin is IDLE
- **THEN** the card and the schematic show RUNNING for that machine

### Requirement: Cards during a run
While a run is active each card SHALL show the machine name, the simulated state, the name of the machine's state in its state machine and a chart of its recent simulated activity.

#### Scenario: State name
- **WHEN** a run is active and VacuumGripper02 is in state P2toP3
- **THEN** its card shows P2toP3 and the chart is drawn from simulated samples

### Requirement: Details during a run
While a run is active the details of a machine SHALL show the live attributes of SRS Table 3.1 labelled "live" and the simulated state, state name, overload in percent of the overheating threshold and overheating counter labelled "simulation". Without an active run the details show the live attributes only.

#### Scenario: Both sources
- **WHEN** a run is active and the details of a machine are open
- **THEN** its live attributes are labelled "live" and its overload and overheating counter are labelled "simulation"

### Requirement: Live twins keep updating
Live twins SHALL be neither changed nor shown differently by the simulation; they keep updating while a run is active and are shown again when it ends.

#### Scenario: After the run
- **WHEN** a run ends
- **THEN** the page shows the live state again
