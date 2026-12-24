# Spec Delta

## ADDED Requirements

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
