# Spec Delta

## ADDED Requirements

### Requirement: Line schematic
The monitoring view SHALL show a schematic of the line along the package path (MON-2): each of the six machines once, connected by the six transfers of SRS Figure 2, each marked with its direction and its place in the path SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, VacuumGripper01, HighBay01. For live twins it SHALL draw no packages.

#### Scenario: Open the view
- **WHEN** the view shows the live twins
- **THEN** the schematic names the six machines, with `VacuumGripper01` once, and shows six directed connections: from the sorting line over `VacuumGripper02` and the conveyor belt to `VacuumGripper01`, from there to the processing station and back, and from there to the high-bay warehouse

#### Scenario: Live packages
- **WHEN** the line reports colours or moves packages
- **THEN** the schematic draws no package

#### Scenario: No data yet
- **WHEN** no twin has arrived
- **THEN** no schematic with made-up states is shown

### Requirement: Schematic shows machine states
Each machine in the schematic SHALL be coloured by its current state, grey for IDLE, green for RUNNING and red for OVERHEATED, with the state also written as text. It SHALL agree with the machine's card and update by itself.

#### Scenario: A machine starts
- **WHEN** a message sets `isExecuting` of a machine to true while the view is open
- **THEN** its node turns green and reads RUNNING without a reload, and the other nodes keep their colour

#### Scenario: A machine stops
- **WHEN** `isExecuting` becomes false
- **THEN** its node turns grey and reads IDLE

#### Scenario: Overheated
- **WHEN** a twin's state is OVERHEATED
- **THEN** its node is red and reads OVERHEATED

### Requirement: Machine details
Clicking a machine's card SHALL open a dialog with the machine name, its state and every Table 3.1 attribute of its type, under the attribute's name, with its current value (MON-3). No attribute SHALL be left out because of its value: false, 0 and "none" are shown. Booleans read true or false, an unset enumeration "none", a rotation has one decimal and degrees, gripper height and forward are in mm, and high-bay positions are counts. The dialog SHALL be labelled as showing the live twin.

#### Scenario: Initial values
- **WHEN** a user opens the details of any machine whose twin has its initial values
- **THEN** every attribute of its type is listed, with false, 0 or "none"

#### Scenario: Current values
- **WHEN** a user opens the details of a gripper with rotation 124.70588, height 54 and forward 124
- **THEN** `rotation` reads 124.7°, `height` 54 mm and `forward` 124 mm

#### Scenario: Close
- **WHEN** the user closes the dialog with its button or the Escape key
- **THEN** the monitoring view is shown as before

#### Scenario: Keyboard
- **WHEN** a user reaches a card with the keyboard and presses Enter or space
- **THEN** its details open

### Requirement: Details update while open
An open details dialog SHALL show changes of its machine's state and attributes by itself.

#### Scenario: A value changes
- **WHEN** a message changes the shown machine while its dialog is open
- **THEN** the dialog shows the new values without being reopened

## MODIFIED Requirements

### Requirement: Recent activity chart
Each card SHALL show a Plotly chart of whether the machine was RUNNING over the last samples it received, oldest first, up to 60 (MON-1).

#### Scenario: Activity
- **WHEN** the samples of a machine change
- **THEN** its chart shows the new samples, and other cards' charts keep theirs

#### Scenario: Resized window
- **WHEN** the window is resized while the view is open, and later samples arrive
- **THEN** every chart stays whole inside its card

### Requirement: Lost connection
While the UI has no connection to the backend, the view SHALL say so, and SHALL mark what it still shows as possibly out of date; an open details dialog SHALL say the same. The UI SHALL try to connect again every second and, once connected, show the current data.

#### Scenario: Backend lost
- **WHEN** the connection to the backend is lost
- **THEN** the view shows that the connection is lost and that the values may be out of date

#### Scenario: Backend lost with details open
- **WHEN** the connection is lost while a details dialog is open
- **THEN** the dialog says that the connection is lost and its values may be out of date, until current values are there again

#### Scenario: Backend back
- **WHEN** the backend can be reached again
- **THEN** the view reconnects by itself, shows current values and removes the notice

#### Scenario: Silent connection
- **WHEN** no message arrives for 5 seconds on a connection that was not closed
- **THEN** the UI treats the connection as lost and connects again

#### Scenario: Before the first data
- **WHEN** the view is open and no data has arrived yet
- **THEN** it says that it is connecting instead of showing empty or made-up values
