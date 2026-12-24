## ADDED Requirements

### Requirement: Line schematic
The monitoring page SHALL show a schematic of the line with one box per machine, labelled with the machine name, arranged along the package path of SRS Figure 2: `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, then to `MultiProcessing01` and back, then from `VacuumGripper01` to `HighBay01`.

#### Scenario: Opening the page
- **WHEN** a user opens the monitoring page
- **THEN** the schematic shows six boxes, joined by arrows in the direction packages move

#### Scenario: Gripper that carries twice
- **WHEN** a user looks at the schematic
- **THEN** `VacuumGripper01` appears once, linked with arrows both ways to `MultiProcessing01` and with an arrow towards `HighBay01`

### Requirement: Machines coloured by state
Each box of the schematic SHALL show its machine's `state` and be coloured by it: grey for `IDLE`, green for `RUNNING`, red for `OVERHEATED`. The box SHALL follow a change of the state without a reload.

#### Scenario: Machine starts working
- **WHEN** the live twin of `HighBay01` changes to `RUNNING`
- **THEN** the box of `HighBay01` turns green and reads `RUNNING`, and no other box changes

#### Scenario: Machine stops working
- **WHEN** a running machine becomes `IDLE`
- **THEN** its box turns grey

#### Scenario: Overheated machine
- **WHEN** a machine shown in the schematic is `OVERHEATED`
- **THEN** its box is red
