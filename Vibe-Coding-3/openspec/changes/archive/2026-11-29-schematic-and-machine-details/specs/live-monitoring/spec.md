# Spec Delta

## ADDED Requirements

### Requirement: Schematic of the line
The monitoring view SHALL show a schematic of the line along the package path: each of the six machines once, joined by the six transfer edges of SRS Figure 2 with their direction: `SortingLine01` → `VacuumGripper02` → `ConveyorBelt01` → `VacuumGripper01`, from there to `MultiProcessing01` and back, and `VacuumGripper01` → `HighBay01`. (MON-2)

#### Scenario: Package path
- **WHEN** the schematic is shown
- **THEN** it has six machines, with `VacuumGripper01` drawn once, and the edges E1 to E6, each pointing from its source to its target

#### Scenario: Live data has no packages
- **WHEN** the schematic shows live twins
- **THEN** it draws no packages

### Requirement: Schematic states
Each machine in the schematic SHALL be coloured by its current state, grey for IDLE, green for RUNNING and red for OVERHEATED, with the state also written as text. The schematic MUST update by itself and MUST NOT show a state before it has received one. While the connection to the backend is lost, it MUST be marked as possibly out of date. (MON-2, MON-4)

#### Scenario: State colours
- **WHEN** machines are IDLE, RUNNING and OVERHEATED
- **THEN** they are grey, green and red, each with its state written in it

#### Scenario: State changes
- **WHEN** a processed message sets a machine to RUNNING while the view is open
- **THEN** its schematic machine turns green without a reload, in step with its card

### Requirement: Machine details
Clicking a machine's card SHALL open its details: the machine name, the state and every attribute of SRS Table 3.1 for its type, under the attribute's name and with its current value. `false`, 0 and unset values MUST be shown, an unset option as `none`. Millimetre values show `mm`, rotation one decimal and `°`, and high bay positions are counts. The details MUST be reachable with the keyboard, and closable. (MON-3)

#### Scenario: Each machine type
- **WHEN** the details of a sorting line, a vacuum gripper, a conveyor belt, a multi-processing station and a high bay are opened
- **THEN** each shows all the attributes of its type: 3, 3, 2, 7 and 8

#### Scenario: Zero, false and unset
- **WHEN** a machine's attributes are false, 0 or unset
- **THEN** each is listed with `false`, 0 or `none`

#### Scenario: Keyboard
- **WHEN** a user moves to a card's details button with the keyboard and presses Enter, then Escape
- **THEN** the details open and close

### Requirement: Open details stay current
Open details SHALL show changes of the machine's state and attributes as they arrive, without being reopened. While the connection to the backend is lost, they MUST say that the values may be out of date. (MON-3, MON-4)

#### Scenario: Change while open
- **WHEN** a message changes the machine while its details are open
- **THEN** the details show the new values

#### Scenario: Connection lost while open
- **WHEN** the connection is lost while the details are open
- **THEN** the details say that their values may be out of date
