# live-twins Specification

## Purpose

Keeps one live twin per machine of Island 1 in the database and shows it to the user, as the record that MQTT data later updates.

## Requirements

### Requirement: Six live twins after every start
After every backend start the system SHALL hold exactly six live twins, one per machine of SRS Table 1.2, each with its `machineName` set and of the twin type that matches the machine's type.

#### Scenario: First start
- **WHEN** the backend starts on an empty database
- **THEN** six twins exist, created in process order

#### Scenario: Surplus twins
- **WHEN** the backend starts and the database holds two twins for one machine, a twin of the wrong type or a twin for an unknown machine
- **THEN** the surplus twins are deleted and one correct twin per machine remains

### Requirement: Initial twin values
A newly created live twin SHALL have the initial values of SRS Table 3.1: `state` `IDLE`, booleans false, counters 0, `colorPresent`, `ejectedToBranch` and `gripperPosition` `NONE`, and a `timestamp` of its creation.

#### Scenario: New sorting line twin
- **WHEN** the twin of `SortingLine01` has just been created
- **THEN** its `state` is `IDLE`, `conveyorRunning` is false and `colorPresent` and `ejectedToBranch` are `NONE`

### Requirement: Existing twins are kept
Initialisation SHALL NOT replace or reset a twin that already exists for a machine.

#### Scenario: Second start
- **WHEN** the backend is restarted on a database that already holds the six twins
- **THEN** the same six twins remain with unchanged values

#### Scenario: One twin missing
- **WHEN** the backend starts and only one machine has no twin
- **THEN** only that twin is created
