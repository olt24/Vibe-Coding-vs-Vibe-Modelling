# monitoring-overview Specification

## Purpose

Shows the monitored machines of the line at a glance and the details of each.

## Requirements

### Requirement: Machines in line order
The monitoring overview at `/monitoring` SHALL show the six machines in line order, each with display name, state and a picture of its type (MON-2).

#### Scenario: Overview
- **WHEN** the overview is opened
- **THEN** SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1 appear in that order with their states

### Requirement: Grid and list
The overview SHALL be switchable between a grid of cards and a list of rows.

#### Scenario: Switch
- **WHEN** the user selects the list and then the grid
- **THEN** the same machines are shown as rows and then as cards

### Requirement: Machine details
Selecting a machine SHALL open its details with display name, state, temperature (°C), RPM, last maintenance, maintenance due and the attributes of its type in Table 3.1 (MON-3). The details SHALL update while open.

#### Scenario: Open from either layout
- **WHEN** a machine is selected in the grid or in the list
- **THEN** its details open

#### Scenario: Live details
- **WHEN** the machine changes while its details are open
- **THEN** the details show the new values

### Requirement: Readable values
Booleans SHALL read yes or no. The ConveyorBelt's direction SHALL read forward or backward. Each gripper axis SHALL be one value: up, down or none; right, left or none; out, in or none; when both signals of an axis are true, up, right and out win. `rotation` SHALL be shown in degrees with two decimals, `height` and `forward` in mm. MultiProcessing `conveyorForward` SHALL read yes or no.

#### Scenario: Gripper
- **WHEN** a gripper has `actVerticalDown` true, `actRotRight` and `actRotLeft` true, no arm signal, rotation 296.4706 and height 54
- **THEN** its details read down, right, none, 296.47° and 54 mm, with compressor and valve as yes or no

#### Scenario: Conveyor belt
- **WHEN** a belt has `forward` false
- **THEN** its direction reads backward

### Requirement: Reusable details
The details SHALL be one component that other views can open for any machine.

#### Scenario: Opened by identifier
- **WHEN** a view asks for the details of a machine ID
- **THEN** the same dialog as in the overview opens for it
