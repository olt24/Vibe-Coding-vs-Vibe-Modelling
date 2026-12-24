# machine-flow Specification

## Purpose
Defines the machine flow diagram that shows how workpieces pass through the six machines and what state each machine is in.

## Requirements

### Requirement: Flow diagram
The machine flow at `/monitoring/flow` SHALL draw the six machines as a connected flow SortingLine #1 to VacuumGripper #1 to ConveyorBelt #1 to VacuumGripper #2 to MultiProcessingwithOven #1 to VacuumGripper #2 to HighBay #1, with VacuumGripper #2 drawn once, having two inputs (from the belt and from multi-processing) and two outputs (to multi-processing and to the high bay).

#### Scenario: Nodes and edges
- **WHEN** the machine flow is open
- **THEN** it shows six machine nodes and six directed connections

#### Scenario: Second gripper
- **WHEN** the connections of VacuumGripper #2 are inspected
- **THEN** it has two incoming connections (from ConveyorBelt #1 and MultiProcessingwithOven #1) and two outgoing ones (to MultiProcessingwithOven #1 and HighBay #1)

### Requirement: State colours
Each machine node SHALL be coloured by its state, with one distinct colour for each of the seven state values, and the diagram SHALL show a legend of the states and their colours.

#### Scenario: Seven colours
- **WHEN** the colours of the seven states are compared
- **THEN** all seven are different

#### Scenario: Colour follows state
- **WHEN** a machine's state changes from INITIALIZED_IDLE to ERROR
- **THEN** its node changes to the ERROR colour without a reload

### Requirement: Select a machine
Selecting a machine node SHALL open that machine's details.

#### Scenario: Open details
- **WHEN** the user selects the node of HighBay #1
- **THEN** the details dialog of HighBay #1 opens
