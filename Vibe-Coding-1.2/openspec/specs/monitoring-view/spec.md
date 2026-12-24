# monitoring-view Specification

## Purpose

Defines the monitoring view, where a production analyst watches the current state of the six machines.

## Requirements

### Requirement: One card per machine
The monitoring view at `/` SHALL show one card for each machine, in process order, with the machine name and its `state` written as text (MON-1).

#### Scenario: Six cards
- **WHEN** the view has received the twins
- **THEN** it shows six cards in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, each with its state

### Requirement: Attribute summary
A card showing a live twin SHALL summarise its machine's current attributes: a vacuum gripper's rotation with one decimal in degrees and its height and forward position in mm; unset enumeration values as "none"; false and zero values as such.

#### Scenario: Vacuum gripper
- **WHEN** a vacuum gripper has rotation 343.529…, height 54 and forward 0
- **THEN** its card shows 343.5°, 54 mm and 0 mm

#### Scenario: Unset values
- **WHEN** the sorting line has no detected colour and no ejection branch
- **THEN** its card shows both as "none"

#### Scenario: Each type
- **WHEN** a card shows a sorting line, conveyor belt, multi-processing station or high bay
- **THEN** it summarises that type's attributes with their current values

#### Scenario: Simulated twin
- **WHEN** a card shows a simulated twin, which has no Table 3.1 attributes
- **THEN** it summarises instead the Table 4.2 state name and the held package with ID and colour, or "none" (PLAN.md I-8)

### Requirement: Recent activity chart
Each card SHALL show a chart of whether its machine was RUNNING over the recorded samples, up to 60, with the newest on the right (MON-1).

#### Scenario: Activity shown
- **WHEN** the samples of a machine change
- **THEN** its chart shows them, and its text states how many of the samples were running

### Requirement: Self-updating view
The view SHALL show twin changes and new activity by itself, without a page reload and without a refresh or polling control (MON-4).

#### Scenario: A change arrives
- **WHEN** a processed message changes a twin while the view is open
- **THEN** its card shows the new value without a reload

### Requirement: Source of the data
The view SHALL state at all times whether it shows live twins or simulated twins (MON-5), naming the run for simulated ones, and the two statements SHALL look clearly different.

#### Scenario: Label
- **WHEN** the monitoring view is open without an active run
- **THEN** it states that the cards show live twins

#### Scenario: During a run
- **WHEN** a run is active
- **THEN** it states that simulated twins of that run are shown, and no longer that live ones are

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

### Requirement: Keeps up with a busy line
While 500 messages per second arrive and 5 monitoring views are open, each view SHALL show at least 95 % of the live twin changes within 1 s of the message's arrival (PER-2), counting a change as shown when its value or a newer one is on the page. Cards, activity charts and the schematic SHALL be updated in place, not created again.

#### Scenario: Five open views
- **WHEN** 5 views are open while messages that change twin values arrive at 500 per second
- **THEN** in every view at least 95 % of the changes are shown within 1 s, and every view ends with the latest values

#### Scenario: Updated in place
- **WHEN** twins and activity change many times
- **THEN** the cards, their charts and the schematic's nodes are the same elements as before

### Requirement: Simulated twins during a run
While a run is active, the cards and the schematic SHALL show the simulated twins only: state, summary and activity chart (MON-5). They SHALL switch by themselves when a run starts or ends anywhere, keeping the same cards. After the run they SHALL show the live twins with their current values and live activity, which went on updating throughout (ING-9).

#### Scenario: Run starts
- **WHEN** a run starts while the view is open
- **THEN** every card and the schematic show that run's simulated states, without a reload

#### Scenario: Live messages during a run
- **WHEN** messages change live twins during a run
- **THEN** cards and schematic do not change because of them

#### Scenario: Run ends
- **WHEN** the run ends or is stopped
- **THEN** they show the live twins, including the changes made during the run

#### Scenario: Connection lost during a run
- **WHEN** the connection is lost during a run
- **THEN** the simulated values stay, labelled as simulated and marked as outdated

### Requirement: Packages in the schematic
While simulated twins are shown, the schematic SHALL draw each package in the line at the machine holding it, in the package's colour and with its ID, and a legend beside it SHALL name each drawn package's ID, colour and machine (MON-2). Both SHALL follow the run. A completed package SHALL be in neither. While live twins are shown, neither packages nor a legend SHALL appear.

#### Scenario: Window width
- **WHEN** the window is 1024 px wide or wider
- **THEN** the legend stands beside the schematic; in a window too narrow for both it stands below, and the page does not scroll sideways

#### Scenario: Package and legend
- **WHEN** a simulated machine holds package 4, which is BLUE
- **THEN** a blue package marked 4 is drawn at that machine, and the legend names package 4, BLUE and the machine

#### Scenario: Package moves
- **WHEN** a package moves to the next machine
- **THEN** it is drawn there instead, and the legend names that machine

#### Scenario: White package
- **WHEN** a WHITE package is drawn
- **THEN** it has an outline that sets it off from the machine, and the legend says WHITE

#### Scenario: No package
- **WHEN** no simulated machine holds a package
- **THEN** none is drawn, and the legend says that none is in the line

#### Scenario: Run ends
- **WHEN** the run ends
- **THEN** the packages and the legend are gone

### Requirement: Machine details during a run
While a run is active, the machine details SHALL show the simulated twin's state, Table 4.2 state name, held package, overload as a percentage of `HEAT_THRESHOLD` and overheating counter, and below them every Table 3.1 attribute with its live value, `state` included, under a heading that says these are live values (MON-3, PLAN.md I-8). Open details SHALL follow the run and its start and end.

#### Scenario: Overload and counter
- **WHEN** the details are opened during a run for a machine with heat level 7 that has overheated once
- **THEN** they show an overload of 35 % and an overheating counter of 1

#### Scenario: Live values during a run
- **WHEN** a message changes a live twin while its details are open during a run
- **THEN** the live part shows the new value and the simulated part is unaffected

#### Scenario: Run ends while open
- **WHEN** the run ends while details are open
- **THEN** they show the live state and attributes only, without overload, counter or package
