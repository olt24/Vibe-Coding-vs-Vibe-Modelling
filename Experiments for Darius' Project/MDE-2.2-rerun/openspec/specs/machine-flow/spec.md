# machine-flow Specification

## Purpose

Defines how the production line is drawn as a flow of machines: its order and connectors, the colouring of each machine by state and the way to a machine's details.

## Requirements

### Requirement: Machines drawn as a connected flow
The machine flow view SHALL draw the six machines of the line as a connected flow SortingLine #1 to VacuumGripper #1 to ConveyorBelt #1 to VacuumGripper #2 to MultiProcessingwithOven #1 to VacuumGripper #2 to HighBay #1, each machine drawn exactly once with its display name and state.

#### Scenario: Shipped configuration
- **WHEN** the user opens the machine flow
- **THEN** six machines are drawn, VacuumGripper #2 among them exactly once

#### Scenario: Line machine not configured
- **WHEN** the configuration does not list one of the six line machines
- **THEN** its place in the drawing reads as not configured and the other machines are drawn in their places

### Requirement: Directed connectors
The flow SHALL show six connectors, each with its direction: SortingLine #1 to VacuumGripper #1, VacuumGripper #1 to ConveyorBelt #1, ConveyorBelt #1 to VacuumGripper #2, VacuumGripper #2 to MultiProcessingwithOven #1, MultiProcessingwithOven #1 to VacuumGripper #2 and VacuumGripper #2 to HighBay #1.

#### Scenario: Second vacuum gripper
- **WHEN** the user looks at VacuumGripper #2
- **THEN** it has two incoming connectors, from the belt and from MultiProcessing, and two outgoing connectors, to MultiProcessing and to HighBay

### Requirement: Colour by state
Each drawn machine SHALL be coloured by its state, with a different colour for each of the seven state values, in light mode and in dark mode.

#### Scenario: Seven states
- **WHEN** machines in each of the seven states are compared in either colour scheme
- **THEN** no two states share a colour

#### Scenario: Faulty signal
- **WHEN** the payload `not json` arrives on the `isExecuting` topic of a machine
- **THEN** that machine is drawn in the ERROR colour

### Requirement: Selecting a machine
Selecting a machine in the flow SHALL open the details of that machine in a dialog that can be closed again.

#### Scenario: Each machine
- **WHEN** the user selects any of the six machines
- **THEN** a dialog shows the details of that machine

### Requirement: Live states
The machine flow SHALL show a change of a machine's state within 1 s of the message's arrival, without reload, and an open details dialog SHALL stay open while it does.

#### Scenario: Running line
- **WHEN** messages change machine states while the flow is open
- **THEN** the colours and state names follow without reload

#### Scenario: Change while details are open
- **WHEN** the state of a machine changes while its details are open
- **THEN** the dialog stays open and shows the new state
