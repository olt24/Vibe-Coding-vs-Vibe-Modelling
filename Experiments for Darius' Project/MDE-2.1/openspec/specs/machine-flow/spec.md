# machine-flow Specification

## Purpose

Defines the machine flow view: how it draws the path of a workpiece through the six machines of the line, how it shows each machine's state, how the details are opened from it, and that it stays current by itself.

## Requirements

### Requirement: The six machines of the line
The machine flow SHALL draw each of the six machines of SRS Table 1.2 exactly once, as a node with its display name and its state. Each node has a fixed place, given by its machine ID. A machine that is not configured SHALL leave its place empty without moving the others, and further configured machines SHALL not be drawn.

#### Scenario: The delivered configuration
- **WHEN** the machine flow is opened
- **THEN** it shows six nodes: SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1, and VacuumGripper #2 only once

#### Scenario: Other configurations
- **WHEN** one of the six machines is not configured and a further machine is
- **THEN** the other five keep their places, the missing one's place is empty and the further machine is not drawn

### Requirement: Directed connectors
The machine flow SHALL connect the nodes with exactly six connectors, each showing its direction: SortingLine #1 to VacuumGripper #1, VacuumGripper #1 to ConveyorBelt #1, ConveyorBelt #1 to VacuumGripper #2, VacuumGripper #2 to MultiProcessingwithOven #1, MultiProcessingwithOven #1 to VacuumGripper #2, and VacuumGripper #2 to HighBay #1.

#### Scenario: Gripper 2 handles a workpiece twice
- **WHEN** the machine flow is shown
- **THEN** VacuumGripper #2 has two connectors pointing into it, from ConveyorBelt #1 and from MultiProcessingwithOven #1, and two pointing away, to MultiProcessingwithOven #1 and to HighBay #1

#### Scenario: Without internet access
- **WHEN** the browser cannot load anything from outside DTPS
- **THEN** every connector still shows its arrow

#### Scenario: Following the path
- **WHEN** the connectors are followed from SortingLine #1
- **THEN** each lies between the two machines it joins and points to the next one on the workpiece's path

### Requirement: Nodes coloured by state
Each node SHALL be coloured by its machine's state, with the colour that state has in the other monitoring views: seven different colours for the seven states, distinct in light and in dark mode, with readable text. The state's name SHALL be written on the node.

#### Scenario: Seven states
- **WHEN** nodes in all seven states are shown in light and in dark mode
- **THEN** each state fills its node with a colour of its own, with its name readable on it

#### Scenario: A faulty message
- **WHEN** `not json` is published to a machine's `isExecuting`
- **THEN** that machine's node takes the ERROR colour and shows ERROR

### Requirement: A node opens the details
Selecting a node SHALL open the details of its machine, as on the monitoring overview, in a dialog that the user can close.

#### Scenario: Every node
- **WHEN** the user selects each of the six nodes in turn and closes the dialog each time
- **THEN** each time the dialog shows the details of the selected machine and is then closed

### Requirement: The flow stays current
The machine flow, including an open details dialog, SHALL show changes of the machines' states without a reload, within 1 s (real) of the message's arrival.

#### Scenario: Running replay
- **WHEN** the replay runs while the machine flow is open
- **THEN** the colours and state names of the nodes change without a reload
