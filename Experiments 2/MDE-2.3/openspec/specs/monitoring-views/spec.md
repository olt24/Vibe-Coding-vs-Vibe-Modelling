# monitoring-views Specification

## Purpose

Defines what the DTPS UI shows of the monitored machines, how it presents their values and that open views follow changes by themselves.

## Requirements

### Requirement: Monitoring overview
The monitoring overview SHALL list the machines in line order, each entry with display name and state, and SHALL let the user switch between a grid of cards and a list of rows.

#### Scenario: Line order
- **WHEN** the overview is shown
- **THEN** its entries are SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1

#### Scenario: Switching the view
- **WHEN** the user switches from cards to rows and back
- **THEN** the same entries are shown in the chosen layout

### Requirement: Opening machine details
Selecting an entry SHALL open that machine's details in a dialog that the user can close.

#### Scenario: Selecting a machine
- **WHEN** the user selects VacuumGripper #2
- **THEN** a dialog shows the details of VacuumGripper #2

### Requirement: Common details
Details SHALL show display name, state, temperature in °C with two decimals, RPM, last maintenance, maintenance due and the attributes of the machine's type of SRS Table 3.1.

#### Scenario: Any machine
- **WHEN** details of a machine are shown
- **THEN** the common values and every attribute of its type are listed

### Requirement: Readable values
Booleans SHALL read yes or no, the conveyor belt's direction forward or backward, each gripper axis one of up, down or none, right, left or none, and out, in or none, the first named winning when both signals are true. Rotation SHALL read in degrees with two decimals, height and forward in mm.

#### Scenario: Gripper axes
- **WHEN** a gripper's up and down signals are both true and neither arm signal is
- **THEN** its vertical axis reads up and its arm axis none

#### Scenario: Gripper measures
- **WHEN** a gripper has rotation 124.705… degrees and height 54
- **THEN** it reads 124.71° and 54 mm

#### Scenario: Conveyor direction
- **WHEN** the belt's forward is false
- **THEN** its conveyor direction reads backward

#### Scenario: Other booleans
- **WHEN** MultiProcessing has conveyorForward true
- **THEN** it reads yes

### Requirement: State colours
Each of the seven states SHALL be shown with its name and its own colour.

#### Scenario: Distinct states
- **WHEN** machines in different states are shown
- **THEN** their states are named and coloured differently

### Requirement: Views follow changes
Open views, including an open details dialog, SHALL show changes of the monitored machines without reload, within 1 s of the arrival of the message that caused them.

#### Scenario: Change while open
- **WHEN** a message changes a machine while the overview and its details dialog are open
- **THEN** entry and dialog show the new value without reload

#### Scenario: Two browser tabs
- **WHEN** a state changes while the overview is open in two tabs
- **THEN** both show the new state within 1 s
