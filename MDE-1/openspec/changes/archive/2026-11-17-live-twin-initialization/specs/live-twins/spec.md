## Purpose

Defines the six live twins of the production line: that they exist after every start, their initial values, their uniqueness, and their visibility on the start page.

## ADDED Requirements

### Requirement: Six live twins after every start
After every backend start exactly one live twin SHALL exist for each of the six machines of SRS Table 1.2, in process order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, and no other live twin SHALL exist.

#### Scenario: First start on an empty database
- **WHEN** the backend starts against an empty database
- **THEN** six live twins exist, one per machine name

#### Scenario: Repeated start
- **WHEN** the backend is started again on the same database
- **THEN** still exactly six live twins exist and the existing ones are kept

### Requirement: Twin type per machine
Each live twin SHALL be of the machine type of its machine: `SortingLine01` a SortingLine twin, `VacuumGripper01` and `VacuumGripper02` VacuumGripper twins, `ConveyorBelt01` a ConveyorBelt twin, `MultiProcessing01` a MultiProcessing twin, `HighBay01` a HighBay twin.

#### Scenario: Type matches machine
- **WHEN** the live twins are listed
- **THEN** each machine name appears with the twin type given above

### Requirement: Initial values
A newly created live twin SHALL have `state` IDLE, the Table 3.1 initial values for its type (booleans false, counters 0, `colorPresent`, `ejectedToBranch` and `gripperPosition` NONE) and its `machineName` set.

#### Scenario: Initial values
- **WHEN** a live twin is created at start
- **THEN** its `state` is IDLE and all its Table 3.1 attributes hold their initial values

### Requirement: No duplicates
If more than one live twin exists for a machine name, the system SHALL keep one and delete the others, so that one twin per machine remains.

#### Scenario: Duplicates are removed
- **WHEN** two live twins exist for `HighBay01` at start
- **THEN** one `HighBay01` twin remains after initialisation

### Requirement: Machine catalog
The system SHALL provide a catalog that maps each machine name to its machine type, lists the machines in process order and lists the allowed signal names per machine type according to Table 3.1.

#### Scenario: Process order
- **WHEN** the catalog lists the machines
- **THEN** the order is the process order of Table 1.2

#### Scenario: Unknown machine
- **WHEN** the catalog is asked for a machine name not in Table 1.2
- **THEN** it reports that the machine is unknown

### Requirement: Twins visible on the start page
The start page SHALL show a read-only list of the six live twins in process order with machine name, state and timestamp.

#### Scenario: Start page lists twins
- **WHEN** a user opens the start page after a start
- **THEN** six rows are shown, one per machine in process order, each with machine name and state
