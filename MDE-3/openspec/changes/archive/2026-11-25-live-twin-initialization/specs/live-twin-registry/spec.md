# Spec Delta

## Purpose

Guarantees that the digital twin always has exactly one live twin per machine of the production line, with the documented initial values, and identifies machines, their types and their allowed signals from one catalog.

## ADDED Requirements

### Requirement: One live twin per machine
After every backend start the system SHALL hold exactly one live twin for each of the six machines `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01` and `HighBay01`, and no other live twins.

#### Scenario: First start on an empty database
- **WHEN** the backend starts on an empty database
- **THEN** six live twins exist, one per machine name

#### Scenario: Restart on the same database
- **WHEN** the backend is started again on a database that already holds the six twins
- **THEN** there are still exactly six twins and the existing ones are kept

### Requirement: Twin type per machine
The system SHALL create the live twin of a machine with the type of that machine: `SortingLine01` a sorting-line twin, `VacuumGripper01` and `VacuumGripper02` vacuum-gripper twins, `ConveyorBelt01` a conveyor-belt twin, `MultiProcessing01` a multi-processing twin and `HighBay01` a high-bay twin.

#### Scenario: Types of the created twins
- **WHEN** the six twins have been created
- **THEN** each twin is of the type listed for its machine

### Requirement: Initial twin values
A newly created live twin SHALL have its `machineName` set and the initial values of SRS Table 3.1: `state` IDLE, booleans false, counters 0, and `colorPresent`, `ejectedToBranch` and `gripperPosition` NONE.

#### Scenario: Initial values
- **WHEN** a twin is created by the initialisation
- **THEN** its attributes hold the Table 3.1 initial values

### Requirement: Duplicate cleanup
The initialisation SHALL delete surplus live twins of a machine name so that exactly one remains, and SHALL delete live twins whose machine name is not one of the six machines.

#### Scenario: Duplicate twin present
- **WHEN** the initialisation runs while two twins carry the same machine name
- **THEN** exactly one twin with that name remains

### Requirement: Machine catalog
The system SHALL provide a catalog that maps each machine name to its machine type, lists the machines in process order of SRS Table 1.2, and lists the signal names allowed for each machine type according to SRS Table 3.1.

#### Scenario: Process order
- **WHEN** the catalog lists the machines
- **THEN** the order is the process order of Table 1.2

#### Scenario: Signals of a type
- **WHEN** the allowed signals of the vacuum-gripper type are requested
- **THEN** they contain `vacuumSensRotEncoderCounter`, `vacuumSensVerticalEncoderCounter` and `vacuumSensArmEncoderCounter`

#### Scenario: Unknown machine
- **WHEN** the type of a name that is not one of the six machines is requested
- **THEN** the catalog reports that the machine is unknown

### Requirement: Twin overview on the start page
The start page SHALL show a read-only list of the live twins with machine name, state and timestamp, in process order.

#### Scenario: Start page after start
- **WHEN** a user opens the start page after the backend has started
- **THEN** six rows are shown, one per machine in process order, each with its state
