# machine-flow Specification

## Purpose
Defines the machine flow view: the connected drawing of the six machines, their state colours with a legend, and opening a machine's details.

## Requirements

### Requirement: Flow drawing
The machine flow at `/monitoring/flow` SHALL draw the six machines as a connected flow SortingLine #1 to VacuumGripper #1 to ConveyorBelt #1 to VacuumGripper #2 to MultiProcessingwithOven #1 to VacuumGripper #2 to HighBay #1, with VacuumGripper #2 drawn once with two inputs (from the belt and from multi-processing) and two outputs (to multi-processing and to the high bay).

#### Scenario: Nodes and edges
- **WHEN** the flow is shown
- **THEN** it has six machine nodes and six connections

### Requirement: State colours
Each machine in the flow SHALL be coloured by its state, with one distinct colour per state value, and a legend SHALL list the seven states with their colours.

#### Scenario: Colour follows state
- **WHEN** a machine's state changes to ERROR
- **THEN** its node takes the ERROR colour at once

#### Scenario: Seven colours
- **WHEN** the colours of the seven state values are compared
- **THEN** all seven are different

### Requirement: Selecting a machine
Selecting a machine in the flow, by pointer or keyboard, SHALL open its details.

#### Scenario: Open details
- **WHEN** the user selects the high bay node
- **THEN** the details of HighBay #1 are shown
