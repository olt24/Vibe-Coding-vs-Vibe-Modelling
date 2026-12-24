# monitoring-overview Specification

## Purpose
Defines the live monitoring overview, the way UI views stay up to date without reloading, and the machine details dialog that other views reuse.

## Requirements

### Requirement: Live views without reload
Open views SHALL update by themselves: the UI SHALL load the current machines and statistics when it starts, apply every pushed change at once, and need no page reload. After the connection to the backend is lost it SHALL try to reconnect every 2 seconds and, after each successful connection, load the current machines and statistics again.

#### Scenario: Pushed change
- **WHEN** the backend pushes a machine change while the overview is open
- **THEN** the shown state or value changes without a reload

#### Scenario: Reconnect
- **WHEN** the connection to the backend is lost and later comes back
- **THEN** the UI reconnects within 2 seconds of the backend being reachable and shows the current values, including changes made while it was disconnected

### Requirement: Overview of the six machines
The monitoring overview at `/monitoring` SHALL show the six machines in line order (SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1, HighBay #1), each with its display name, its state as text and an icon for its machine type.

#### Scenario: Six entries in order
- **WHEN** a user opens `/monitoring`
- **THEN** six entries appear in the line order above, each with name, state and an icon

#### Scenario: State change
- **WHEN** a machine's state changes in the backend
- **THEN** its entry shows the new state within 1 second without a reload

### Requirement: Grid and list display
The overview SHALL be switchable between a grid of cards and a list of rows, showing the same six entries in both.

#### Scenario: Switch
- **WHEN** the user switches from grid to list
- **THEN** the six machines are shown as rows, and switching back shows cards again

### Requirement: Open details
Selecting a machine entry SHALL open the machine details dialog for that machine.

#### Scenario: Open and close
- **WHEN** the user selects the entry of VacuumGripper #1 and then closes the dialog
- **THEN** the dialog showed that machine's details and is gone after closing

### Requirement: Details content
The machine details dialog SHALL show the machine's display name, state, temperature in °C, RPM, last maintenance, maintenance due and all attributes of its type, and SHALL keep showing the latest values while it is open.

#### Scenario: Common values
- **WHEN** the dialog of any machine is open
- **THEN** it shows display name, state, temperature with unit °C, RPM, last maintenance and maintenance due

#### Scenario: Live update in an open dialog
- **WHEN** an attribute of the shown machine changes while the dialog is open
- **THEN** the dialog shows the new value without being reopened

### Requirement: Readable attribute form
Attributes SHALL be shown in readable form: booleans as yes or no; the conveyor belt direction as forward or backward; each vacuum gripper axis as one value (up, down or none; right, left or none; out, in or none); rotation in degrees with two decimals; height and forward in mm.

#### Scenario: Booleans
- **WHEN** the sorting line's `compressorRunning` is true and `actRedEjector` is false
- **THEN** they are shown as yes and no

#### Scenario: Gripper axes
- **WHEN** `actVerticalDown`, `actRotLeft` and none of the arm signals are true
- **THEN** the axes are shown as down, left and none

#### Scenario: Both signals of an axis true
- **WHEN** `actVerticalUp` and `actVerticalDown` are both true
- **THEN** the vertical axis is shown as up, the first named

#### Scenario: Conveyor direction
- **WHEN** the conveyor belt's `forward` is false
- **THEN** its direction is shown as backward

#### Scenario: Numbers with units
- **WHEN** a gripper has rotation 296.4705882 and height 54
- **THEN** rotation is shown as 296.47 and height as 54 mm
