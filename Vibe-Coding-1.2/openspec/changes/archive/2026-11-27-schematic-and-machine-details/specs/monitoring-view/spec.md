# Spec Delta

## ADDED Requirements

### Requirement: Line schematic
The monitoring view SHALL show a schematic of the line with each of the six machines drawn once, `VacuumGripper01` included, and the six transfer edges of the package path, E1 to E6, each pointing in the direction a package moves (MON-2).

#### Scenario: Package path
- **WHEN** the view has received the twins
- **THEN** the schematic shows six named machines and the edges E1 SortingLine01 to VacuumGripper02, E2 VacuumGripper02 to ConveyorBelt01, E3 ConveyorBelt01 to VacuumGripper01, E4 VacuumGripper01 to MultiProcessing01, E5 MultiProcessing01 to VacuumGripper01 and E6 VacuumGripper01 to HighBay01

#### Scenario: Before the first data
- **WHEN** the view has not received any twin
- **THEN** it shows no schematic

### Requirement: Schematic state colours
Each machine in the schematic SHALL be coloured by its current state, grey for IDLE, green for RUNNING and red for OVERHEATED, in the same colours as the state on its card. It SHALL also write the state as text, and SHALL follow changes without a reload.

#### Scenario: A machine starts running
- **WHEN** a processed message sets a machine from IDLE to RUNNING while the view is open
- **THEN** its node in the schematic turns from grey to green and reads RUNNING, and the other nodes stay as they were

#### Scenario: Overheated
- **WHEN** a twin has the state OVERHEATED
- **THEN** its node is red and reads OVERHEATED

### Requirement: No packages for live data
While the view shows live twins, the schematic SHALL draw no packages and no package legend.

#### Scenario: Live data
- **WHEN** the view shows live twins
- **THEN** the schematic holds only machines and transfer edges

### Requirement: Machine details
Clicking a machine card, or activating it with the keyboard, SHALL open a dialog with that machine's name, its state and every attribute of SRS Table 3.1 for its type, each under its exact name with its current value (MON-3). The dialog SHALL be closable.

#### Scenario: Every attribute
- **WHEN** the details of any of the six machines are opened
- **THEN** they list exactly the attributes of Table 3.1 for that machine's type, in the order of the table

#### Scenario: False, zero and unset values
- **WHEN** an attribute is false, 0 or an unset enumeration
- **THEN** it is listed with the value "false", 0 or "none"

#### Scenario: Measured values
- **WHEN** the details of a vacuum gripper with rotation 343.529…, height 54 and forward 0 are open
- **THEN** they show 343.5°, 54 mm and 0 mm, and the high bay's horizontal and height are shown in counts

#### Scenario: Keyboard
- **WHEN** a keyboard user moves to a machine card and presses Enter or Space
- **THEN** the details of that machine open, and closing them returns the focus to where it was

### Requirement: Details stay current
While the details are open, they SHALL show changes of their machine's state and attributes without being reopened (MON-4).

#### Scenario: A change arrives
- **WHEN** a processed message changes the machine whose details are open
- **THEN** the dialog shows the new state or value while staying open

## MODIFIED Requirements

### Requirement: Connection status
While there is no connection to the backend, the view SHALL say so, and SHALL try to reconnect every second. Values shown SHALL then be marked as possibly outdated. After reconnecting it SHALL show the current values again.

#### Scenario: Before the first data
- **WHEN** the view opens and has not connected yet, also if attempts have already failed
- **THEN** it says that it is connecting, not that a connection was lost, and shows no invented values

#### Scenario: Connection lost
- **WHEN** the connection to the backend is lost
- **THEN** the view says so while keeping the last values visible, and reconnects by itself when the backend is back

#### Scenario: Schematic while the connection is lost
- **WHEN** the connection to the backend is lost
- **THEN** the schematic keeps the last states and is marked as outdated together with the cards

#### Scenario: Open details while the connection is lost
- **WHEN** the connection to the backend is lost while machine details are open
- **THEN** the dialog itself says that its values may be outdated, and stops saying so once the connection is back
