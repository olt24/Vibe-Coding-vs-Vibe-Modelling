# Spec Delta

## MODIFIED Requirements

### Requirement: Data source label
The monitoring page SHALL state which source it displays: the label "Live" while no run is active, and the label "Simulation — run <ID>" with the identifier of the active run while a run is active.

#### Scenario: Label shown
- **WHEN** the monitoring page is shown and no run is active
- **THEN** the text "Live" is visible on it

#### Scenario: Run active
- **WHEN** run 42 is active
- **THEN** the text "Simulation — run 42" is visible on the monitoring page and "Live" is not

## ADDED Requirements

### Requirement: Cards show the simulated twins during a run
While a run is active, the card of each machine SHALL show the state of its simulated twin and its state name instead of the live state, and its chart SHALL show the simulated activity samples; when no run is active the cards SHALL show the live twins again.

#### Scenario: Simulated state on the card
- **WHEN** a run is active and the simulated twin of a machine is RUNNING while the live twin is IDLE
- **THEN** the card of the machine shows RUNNING

### Requirement: Details during a run
While a run is active, the detail view of a machine SHALL show the live attributes of Table 3.1 labelled "live" and the simulated state, state name, overload in percent of `HEAT_THRESHOLD` and overheating counter labelled "simulation".

#### Scenario: Details of an overheated machine
- **WHEN** a run is active and the user opens the details of a machine with overheating counter 1
- **THEN** the rows labelled "simulation" show the state, the state name, the overload and the counter 1, and the live attributes are labelled "live"
