# live-monitoring Specification

## Purpose
Lets production analysts watch the six machines of the line live: a card per machine with its state, a short summary and recent activity, and a details view with every twin attribute, updating by itself.

## Requirements

### Requirement: Monitoring page as home
The application SHALL open on the monitoring page, which SHALL be reachable through the navigation entry "Monitoring" and SHALL be shown inside the navigation container.

#### Scenario: Open the application
- **WHEN** a user opens the application root
- **THEN** the monitoring page is shown and the navigation contains the entry "Monitoring"

### Requirement: One card per machine in process order
The monitoring page SHALL show one card for each of the six machines, in the process order of SRS Table 1.2, headed by the machine name.

#### Scenario: Six cards
- **WHEN** the monitoring page is open
- **THEN** six cards are shown in the order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`

### Requirement: Card state and summary
Each card SHALL show the `state` of the machine (IDLE, RUNNING or OVERHEATED) and a short summary of the attributes of its machine type.

#### Scenario: State on the card
- **WHEN** the live twin of a machine has the state RUNNING
- **THEN** its card shows RUNNING

#### Scenario: Gripper summary
- **WHEN** a vacuum gripper has rotation 124.7, height 54 and forward 124
- **THEN** its card summary shows the rotation to one decimal, the height in mm and the forward in mm

### Requirement: Recent activity chart
Each card SHALL show a small chart of the machine's last 60 activity samples as a step series with value 1 while the machine was RUNNING and 0 otherwise, in time order.

#### Scenario: Samples become a series
- **WHEN** a machine has samples that were running, running and idle
- **THEN** the chart series has the values 1, 1 and 0 in time order

#### Scenario: Only the newest samples
- **WHEN** more than 60 samples exist for a machine
- **THEN** the chart shows at most the 60 newest

#### Scenario: Other machines' samples
- **WHEN** samples of several machines exist
- **THEN** each card's chart uses only the samples of its own machine

### Requirement: Machine details
Clicking a card SHALL open a dialog showing the machine name, its `state` and every attribute of SRS Table 3.1 for its machine type with the current value.

#### Scenario: Gripper details
- **WHEN** the card of a vacuum gripper is clicked
- **THEN** the dialog shows `rotation`, `height` and `forward`

#### Scenario: High bay details
- **WHEN** the card of `HighBay01` is clicked
- **THEN** the dialog shows `cantileverForward`, `cantileverBackward`, `cantileverUp`, `cantileverDown`, `conveyorForward`, `conveyorBackward`, `horizontal` and `height`

#### Scenario: Other types
- **WHEN** the card of a sorting line, conveyor belt or multi-processing machine is clicked
- **THEN** the dialog shows all attributes of Table 3.1 for that type: `conveyorRunning`, `colorPresent`, `ejectedToBranch`; `forward`, `conveyorRunning`; or `gripperPosition`, `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight`, `compressorOn`

### Requirement: Updates without reload
Open monitoring pages SHALL update cards and the open details by themselves when a twin changes, without reloading the page, and a live twin change SHALL be visible within 1 second; the charts SHALL follow new activity samples at least every 5 seconds.

#### Scenario: Twin change appears
- **WHEN** a live twin changes while the page is open
- **THEN** the card and an open details dialog show the new value without a page reload

#### Scenario: Chart follows the samples
- **WHEN** new activity samples arrive while the page is open
- **THEN** the chart of the machine shows them within 5 seconds, without reloading the page

#### Scenario: Several open pages
- **WHEN** five browser tabs show the monitoring page and a twin changes
- **THEN** the change is visible in every tab within 1 second in at least 95 percent of cases

### Requirement: Data source label
The monitoring page SHALL show the data source "Live".

#### Scenario: Label shown
- **WHEN** the monitoring page is open
- **THEN** the label "Live" is shown

### Requirement: Line schematic
The monitoring page SHALL show a schematic of the line with one box per machine, named with the machine name, arranged along the package path of SRS Figure 2 and connected by arrows labelled with the transfer edges E1 to E6.

#### Scenario: Six boxes
- **WHEN** the monitoring page is open
- **THEN** the schematic shows six boxes, one for each of `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01` and `HighBay01`

#### Scenario: Path of the package
- **WHEN** the schematic is shown
- **THEN** arrows E1, E2, E3, E4, E5 and E6 connect SortingLine01 to VacuumGripper02, VacuumGripper02 to ConveyorBelt01, ConveyorBelt01 to VacuumGripper01, VacuumGripper01 to MultiProcessing01, MultiProcessing01 back to VacuumGripper01 and VacuumGripper01 to HighBay01

#### Scenario: Gripper used twice
- **WHEN** the schematic is shown
- **THEN** `VacuumGripper01` appears as one box that has the incoming arrows E3 and E5 and the outgoing arrows E4 and E6

### Requirement: State colours in the schematic
Each box of the schematic SHALL be drawn in a colour that depends on the state of its machine: grey for IDLE, green for RUNNING and red for OVERHEATED, and SHALL show the state as text as well.

#### Scenario: Running machine
- **WHEN** the state of a machine is RUNNING
- **THEN** its box is drawn in the green variant and shows RUNNING

#### Scenario: Idle machine
- **WHEN** the state of a machine is IDLE
- **THEN** its box is drawn in the grey variant

#### Scenario: Overheated machine
- **WHEN** the state of a machine is OVERHEATED
- **THEN** its box is drawn in the red variant

#### Scenario: Exactly one variant
- **WHEN** the schematic is shown
- **THEN** each box is drawn in exactly one of the three variants

### Requirement: Schematic follows the shown states
The schematic SHALL draw the machine states it is given, so that the live states and, in later versions, the simulated states can be shown, and on the monitoring page it SHALL follow the live twins by itself within 1 second of a change.

#### Scenario: Live change
- **WHEN** a live twin changes its state to RUNNING while the page is open
- **THEN** the box of that machine changes to the green variant within 1 second without a reload

#### Scenario: States passed in
- **WHEN** the schematic is given the states IDLE, RUNNING and OVERHEATED for three machines
- **THEN** those boxes show the grey, green and red variants respectively
