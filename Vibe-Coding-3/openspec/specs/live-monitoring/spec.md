# live-monitoring Specification

## Purpose

Defines the monitoring view, where a user follows the six machines of the line as they are now.

## Requirements

### Requirement: One card per machine
The monitoring view at `/` SHALL show one card for each machine, in process order, with the machine name, its state in words, a short summary and a chart of its recent activity. It MUST say whether it shows live twins or simulated twins. (MON-1, MON-5)

#### Scenario: Open the view
- **WHEN** a user opens `/` while no run is active
- **THEN** six cards appear in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, under a heading that says they are live twins

### Requirement: Attribute summary
While live twins are shown, each card SHALL summarise its machine's current attributes in words and numbers. A gripper's rotation MUST show one decimal and `°`; its height and forward values MUST show `mm`; an unset option MUST show `none`. Zero and "off" values MUST be shown, not hidden.

#### Scenario: Gripper
- **WHEN** a gripper has rotation 124.70588235294053, height 54 and forward 0
- **THEN** its card shows `124.7°`, `54 mm` and `0 mm`

#### Scenario: Unset options
- **WHEN** `SortingLine01` has no colour and no ejection branch, or the multi-processing gripper has no position
- **THEN** the card shows `none` for them

### Requirement: Activity chart
Each card SHALL show a chart of whether the machine was RUNNING in each of its recent samples, with the newest at the right and room for 60 samples. The chart MUST also be described in text.

#### Scenario: Activity
- **WHEN** a machine was RUNNING in some of its recent samples
- **THEN** its chart shows those samples as running and the others as not running

### Requirement: Updates without reload
The view SHALL show twin changes and new activity samples by itself, without a page reload and without any button to refresh. A change MUST appear within 1 s of the message's arrival in normal operation. (MON-4)

#### Scenario: Twin changes
- **WHEN** a processed message changes a twin while the view is open
- **THEN** the machine's card shows the new values without a reload

### Requirement: Connection to the backend
The view SHALL show when it is not connected to the backend, including when nothing has arrived for several seconds, and MUST say that the shown values may be out of date. It SHALL try again every second and, once connected, show current data again.

#### Scenario: Backend goes away
- **WHEN** the connection is lost
- **THEN** the view says so, and keeps the last values marked as possibly out of date

#### Scenario: Backend comes back
- **WHEN** the backend is reachable again
- **THEN** the view reconnects by itself, removes the notice and shows the current values

#### Scenario: Silent connection
- **WHEN** the connection stays open but nothing arrives for several seconds
- **THEN** the view treats it as lost and connects again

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

### Requirement: Simulated twins during a run
While a run is active, the cards and the schematic SHALL show the simulated twins instead of the live twins, and the view MUST say that they are simulated and of which run. A card shows the simulated state, its state name in SRS Table 4.2, the package held and the simulated activity. While the connection is lost, they MUST be marked as possibly out of date. (MON-5, I-7, I-8)

#### Scenario: A run starts
- **WHEN** a run starts while the view is open
- **THEN** without a reload the heading says simulated twins and names the run, and every card shows its simulated state, state name and held package ID and colour, or `none`

#### Scenario: Live messages during a run
- **WHEN** a live message changes a machine during a run
- **THEN** neither its card nor the schematic shows the change

#### Scenario: Simulated activity
- **WHEN** a run is active
- **THEN** each card's activity chart shows only samples of that run's simulated twin

#### Scenario: View opened during a run
- **WHEN** a user opens the view while a run is active
- **THEN** it shows the simulated twins

### Requirement: Return to the live twins
When a run ends, the view and the open details SHALL return to the live twins, with their current values, the live activity and the label saying live twins. (MON-5, ING-9)

#### Scenario: Run ends
- **WHEN** a run is stopped or reaches its end
- **THEN** without a reload the cards, schematic and open details show the live twins as they are now, including changes that arrived during the run, and no packages

### Requirement: Packages in the schematic
While a run is active, the schematic SHALL draw each package in the line at the machine holding it, in the package's colour and with its ID. (MON-2)

#### Scenario: Package moves
- **WHEN** a package passes from one machine to the next
- **THEN** it is drawn at the new machine and no longer at the old one

#### Scenario: Package completed
- **WHEN** a package leaves the line completed
- **THEN** it is no longer drawn

### Requirement: Package legend
While a run is active, a legend beside the schematic SHALL name every drawn package, and no other, with its ID, its colour in words and the machine holding it. (MON-2)

#### Scenario: Legend matches
- **WHEN** the schematic draws packages
- **THEN** the legend lists exactly those, in order of ID, each with ID, colour and machine

#### Scenario: No package
- **WHEN** no machine holds a package during a run
- **THEN** the legend says that no package is in the line

### Requirement: Details during a run
While a run is active, a machine's details SHALL show its simulated state, state name, held package, overload as its heat level in percent of 20, and overheating counter. Every attribute of SRS Table 3.1 MUST also be shown with its live value, under a heading that says these are live values. (MON-3, I-8)

#### Scenario: Overload and counter
- **WHEN** the details of a machine with heat level 7 that has overheated twice are open during a run
- **THEN** they show an overload of 35 % and an overheating counter of 2

#### Scenario: Live values during a run
- **WHEN** a live message changes the machine while its details are open during a run
- **THEN** the live attribute value changes and the simulated values do not

#### Scenario: No run
- **WHEN** the details are open while no run is active
- **THEN** they show no overload and no overheating counter
