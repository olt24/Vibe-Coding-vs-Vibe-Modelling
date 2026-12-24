# monitoring-views Specification

## Purpose

Defines how the monitored machines are presented to the user: the monitoring overview, the details of one machine and how both stay current.

## Requirements

### Requirement: Machines on the monitoring overview
The monitoring overview SHALL list the monitored machines in line order, each with display name and state, and SHALL be switchable between a grid of cards and a list of rows.

#### Scenario: Line order
- **WHEN** the overview is opened
- **THEN** the entries are SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1

#### Scenario: Switching the layout
- **WHEN** the user switches to the list and back to the cards
- **THEN** the same entries are shown as rows and then as cards

### Requirement: Opening the details
Selecting an entry SHALL open the details of that machine in a dialog that can be closed again.

#### Scenario: Selecting a machine
- **WHEN** the user selects VacuumGripper #1 on the overview
- **THEN** a dialog shows the details of VacuumGripper #1

### Requirement: Common details
A machine's details SHALL show display name, state, temperature in °C, RPM, last maintenance, maintenance due and every attribute of the machine's type in Table 3.1. Booleans SHALL read yes or no.

#### Scenario: Sorting line
- **WHEN** the details of SortingLine #1 are open
- **THEN** conveyor running, compressor running and red ejector each read yes or no besides the common values

#### Scenario: Multi-processing station and high bay
- **WHEN** their details are open
- **THEN** all eleven attributes of the station and all four of the high bay are shown, each as yes or no

### Requirement: Readable gripper values
A gripper's details SHALL show each axis as one value (up, down or none; right, left or none; out, in or none), `rotation` in degrees with two decimals, `height` and `forward` in mm, and compressor and valve as yes or no. If both signals of an axis are true, the first named SHALL be shown.

#### Scenario: Axes
- **WHEN** a gripper moves down and left and its arm is at rest
- **THEN** the axes read down, left and none

#### Scenario: Both directions
- **WHEN** both vertical signals are true
- **THEN** the vertical axis reads up

#### Scenario: Measures
- **WHEN** rotation is 343.5294, height 54 and forward 124
- **THEN** they read 343.53 °, 54 mm and 124 mm

### Requirement: Readable conveyor direction
The conveyor belt's details SHALL show `forward` as the direction, forward or backward, and `conveyorRunning` as yes or no.

#### Scenario: Backward
- **WHEN** the belt's `forward` is false
- **THEN** the direction reads backward

### Requirement: State colours
Every state SHALL be shown by its name in a colour of its own for each of the seven state values, readable in light and in dark mode.

#### Scenario: Dark mode
- **WHEN** the system uses a dark colour scheme
- **THEN** state names and all other text stay readable

### Requirement: Views update by themselves
Open views, including an open details dialog, SHALL show a change of a monitored machine within 1 s of the message's arrival, without reload.

#### Scenario: Two tabs
- **WHEN** two browser tabs are open and the state of ConveyorBelt #1 changes
- **THEN** both tabs show the new state within 1 s

#### Scenario: Open dialog
- **WHEN** the details of a machine are open and one of its values changes
- **THEN** the dialog shows the new value
