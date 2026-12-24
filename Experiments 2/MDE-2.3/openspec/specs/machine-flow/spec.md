# machine-flow Specification

## Purpose

Defines how DTPS draws the production line as a connected flow of its machines, what colour tells about a machine's state and how a machine's details are reached from the drawing.

## Requirements

### Requirement: Connected flow of the line
The machine flow SHALL draw the six machines of the line connected as SortingLine #1 to VacuumGripper #1 to ConveyorBelt #1 to VacuumGripper #2 to MultiProcessingwithOven #1 to VacuumGripper #2 to HighBay #1, with each machine drawn exactly once and each connector showing its direction.

#### Scenario: Nodes and connectors
- **WHEN** the machine flow is shown
- **THEN** it has six machines and six directed connectors

#### Scenario: Second gripper
- **WHEN** the machine flow is shown
- **THEN** VacuumGripper #2 appears once, with inputs from ConveyorBelt #1 and MultiProcessingwithOven #1 and outputs to MultiProcessingwithOven #1 and HighBay #1

### Requirement: State colours
The machine flow SHALL colour each machine by its state, with a different colour for each of the seven state values in light mode and in dark mode, and SHALL name the state on the machine.

#### Scenario: Seven states
- **WHEN** machines are in different states
- **THEN** no two of the states share a colour, in light mode and in dark mode

#### Scenario: Error
- **WHEN** a machine goes to ERROR
- **THEN** it takes the ERROR colour and reads ERROR

### Requirement: Details from the flow
Selecting a machine of the flow SHALL open that machine's details.

#### Scenario: Selecting a machine
- **WHEN** the user selects any of the six machines
- **THEN** the details of exactly that machine are shown

### Requirement: Flow follows changes
States on the machine flow SHALL update without reload when they change in the backend.

#### Scenario: Live states
- **WHEN** a machine's state changes while the flow is open
- **THEN** its colour and state name change without reload
