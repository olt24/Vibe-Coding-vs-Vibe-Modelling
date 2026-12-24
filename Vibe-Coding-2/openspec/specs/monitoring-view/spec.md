# monitoring-view Specification

## Purpose

Shows the production analyst the current state of the six machines of the line and their recent activity, updating by itself.

## Requirements

### Requirement: One card per machine
The monitoring view SHALL show one card per machine, in process order, with the machine name, its state written as text, a short summary and a chart of its recent activity (MON-1). All of a card SHALL be of the live twin, or all of the simulated twin. The view SHALL clearly say which of the two it shows (MON-5).

#### Scenario: Open the view
- **WHEN** a user opens the monitoring view while the backend is reachable and no run is active
- **THEN** six cards in process order show the current twins, and the view is labelled as showing live twins

#### Scenario: Open the view during a run
- **WHEN** a user opens the view while a run is active
- **THEN** the cards show the simulated twins, and the view is labelled as showing the simulated twins of that run

### Requirement: Attribute summary
Each card of a live twin SHALL summarise its twin's attributes with their current values: a rotation with one decimal and the unit degrees, heights and forward positions of grippers with the unit mm, the raw high-bay positions as counts, booleans as yes or no (related ones may instead be summarized as the names of those that are true, or "none"), and an unset enumeration as "none".

#### Scenario: Vacuum gripper
- **WHEN** a gripper has rotation 124.70588, height 54 and forward 124
- **THEN** its card shows 124.7°, 54 mm and 124 mm

#### Scenario: Unset values
- **WHEN** the sorting line has no colour and no branch, or the processing station no gripper position
- **THEN** the card shows "none" for each

#### Scenario: Every type
- **WHEN** the cards of the five machine types are shown
- **THEN** each summary shows values of its own type's attributes

### Requirement: Recent activity chart
Each card SHALL show a Plotly chart of whether the shown twin was RUNNING over the last samples received for it, oldest first, up to 60 (MON-1). It SHALL NOT show live samples for a simulated twin, samples of another run, or simulated samples for a live twin.

#### Scenario: Activity
- **WHEN** the samples of a machine change
- **THEN** its chart shows the new samples, and other cards' charts keep theirs

#### Scenario: Resized window
- **WHEN** the window is resized while the view is open, and later samples arrive
- **THEN** every chart stays whole inside its card

#### Scenario: Switching
- **WHEN** a run starts or ends
- **THEN** each chart shows only samples of the twins now shown, or none until they arrive

### Requirement: Self-updating view
The view SHALL show changes pushed by the backend without a reload and without any button to fetch them (MON-4). It SHALL update the cards that exist instead of creating them anew.

#### Scenario: A twin changes
- **WHEN** a message changes a twin while the view is open
- **THEN** its card shows the new values without a reload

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

### Requirement: Line schematic
The monitoring view SHALL show a schematic of the line along the package path (MON-2): each of the six machines once, connected by the six transfers of SRS Figure 2, each marked with its direction and its place in the path SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, VacuumGripper01, HighBay01. For live twins it SHALL draw no packages and no package legend.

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
Clicking a machine's card SHALL open a dialog with the machine name, its state and every Table 3.1 attribute of its type, under the attribute's name, with its current value (MON-3). No attribute SHALL be left out because of its value: false, 0 and "none" are shown. Booleans read true or false, an unset enumeration "none", a rotation has one decimal and degrees, gripper height and forward are in mm, and high-bay positions are counts. Without a run, it SHALL say it shows the live twin.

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

### Requirement: Keeps up with frequent updates
The view SHALL keep up with twin updates every 200 ms and new activity every second: it SHALL show them by changing the cards, charts and schematic it has, without creating them anew, and handling an update SHALL take well under the 200 ms until the next.

#### Scenario: Many updates
- **WHEN** the view receives many successive updates of all six twins and their activity
- **THEN** the same cards, charts and schematic show the latest values

#### Scenario: Five tabs under load
- **WHEN** 5 tabs are open while 500 messages per second arrive
- **THEN** all five keep updating for as long as the load lasts

### Requirement: Simulated twins during a run
While a run is active, the cards and the schematic SHALL show only simulated twins: states, summaries and activity (MON-5). A card SHALL summarise the simulated state name and the held package as "none" or its ID and colour (PLAN.md I-8). When the run ends, everything SHALL show the live twins again with their current values. Both changes SHALL happen without a reload.

#### Scenario: Run starts
- **WHEN** a run starts while the view is open and the live line keeps sending messages
- **THEN** cards and schematic show the simulated states and not the live values, and the label says simulated

#### Scenario: Run ends
- **WHEN** the run ends
- **THEN** cards and schematic show the live twins with the values of the messages received during the run too, and the label says live

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost while simulated twins are shown
- **THEN** they stay, labelled as simulated and marked as possibly out of date, until the current state arrives

### Requirement: Packages in the schematic
While simulated twins are shown, the schematic SHALL draw each package in the line at the machine that holds it, in the package's colour and with its ID, and SHALL show beside it a legend naming every drawn package by ID and colour with that machine (MON-2). A completed package SHALL be in neither. Without a package in the line the legend SHALL say so.

#### Scenario: Package in the line
- **WHEN** VacuumGripper02 holds the blue package 3
- **THEN** a blue marker labelled 3 is drawn at its node, and the legend names package 3, BLUE and VacuumGripper02

#### Scenario: Package moves
- **WHEN** a package is handed to the next machine
- **THEN** its marker and legend entry are at that machine, and at no other

#### Scenario: Package completed
- **WHEN** a package is completed
- **THEN** it is neither drawn nor listed

#### Scenario: Readable on every state
- **WHEN** a red, blue or white package is on a grey, green or red node
- **THEN** its marker and ID can be told apart from the node, and it covers neither the name nor the state text

### Requirement: Details during a run
While a run is active, the details dialog SHALL be labelled as showing the simulated twin and SHALL show its state, state name, held package, overload as a percentage and overheating counter, and below them, under a heading saying that these are live values, every Table 3.1 attribute with its live value (MON-3, PLAN.md I-8). An open dialog SHALL follow the run and SHALL change over when a run starts or ends.

#### Scenario: Open during a run
- **WHEN** a user opens a machine's details during a run
- **THEN** the dialog shows the simulated values with overload and counter, and the live attributes under the live heading

#### Scenario: Live values during a run
- **WHEN** a message changes an attribute while the dialog is open during a run
- **THEN** the live value changes and the simulated values do not change because of it

#### Scenario: Run ends with the dialog open
- **WHEN** the run ends while the dialog is open
- **THEN** it shows the live twin, labelled as live, without overload or counter
