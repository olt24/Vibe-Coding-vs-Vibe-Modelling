# line-schematic Specification

## Purpose
Defines the schematic of the production line: the six machines as boxes along the package path, each coloured by its state, shown on the monitoring page and reusable with any six states.

## Requirements

### Requirement: Six machines in process order
The schematic SHALL show one box for each of the six machines of SRS Table 1.2, left to right in process order `SortingLine01`, `VacuumGripper02`, `ConveyorBelt01`, `VacuumGripper01`, `MultiProcessing01`, `HighBay01`, each labelled with its machine name, with an arrow from each box to the next.

#### Scenario: Boxes and arrows
- **WHEN** the schematic is shown
- **THEN** six boxes appear in process order, each with its machine name, and five arrows connect consecutive boxes

### Requirement: Second link of the package path
The schematic SHALL show a second link from `VacuumGripper01` to `HighBay01`, labelled to say that the package is carried twice by `VacuumGripper01` (SRS Figure 2).

#### Scenario: Link shown
- **WHEN** the schematic is shown
- **THEN** a link from `VacuumGripper01` to `HighBay01` is visible in addition to the arrows between consecutive boxes

### Requirement: Box colour by state
Each box SHALL be coloured by the state of its machine: IDLE grey, RUNNING green, OVERHEATED red. A machine whose state is not known SHALL be shown as IDLE. The colours SHALL be taken from the theme's colour settings where the theme defines them, with defaults for light and dark mode otherwise, so that they follow light and dark mode.

#### Scenario: Running machine
- **WHEN** the state of `HighBay01` is RUNNING
- **THEN** the box of `HighBay01` is green and the other boxes keep their own colours

#### Scenario: Overheated machine
- **WHEN** the state of a machine is OVERHEATED
- **THEN** its box is red

#### Scenario: Idle machine
- **WHEN** the state of a machine is IDLE
- **THEN** its box is grey

#### Scenario: Unknown state
- **WHEN** no state is available for a machine
- **THEN** its box is grey, as for IDLE

### Requirement: States given as parameters
The schematic SHALL take the six machine states as parameters and SHALL colour its boxes only from them, so that states of simulated twins can be shown the same way as states of live twins.

#### Scenario: Colours follow the parameters
- **WHEN** the six states given to the schematic change
- **THEN** the box colours change accordingly, without reloading the page

### Requirement: Live schematic on the monitoring page
The monitoring page SHALL show the schematic above the machine cards, coloured by the states of the live twins, and a state change of a live twin SHALL change the colour of its box without reloading the page.

#### Scenario: Twin state change
- **WHEN** a live twin changes to RUNNING while the monitoring page is open
- **THEN** the box of that machine turns green without a reload

### Requirement: Package markers while a run is active
While a run is active, the schematic SHALL draw a marker for each package in the line, in the box of the machine holding it and in the colour of the package; completed packages are not in the line and get no marker. Without an active run no marker is drawn.

#### Scenario: Package in a machine
- **WHEN** a run is active and a red package is held by VacuumGripper02
- **THEN** the box of VacuumGripper02 contains a red marker

#### Scenario: No run
- **WHEN** no run is active
- **THEN** no box contains a marker

### Requirement: Legend beside the schematic
While a run is active, a legend beside the schematic SHALL name each package in the line by ID and colour together with the machine holding it.

#### Scenario: Legend entry
- **WHEN** package 12 (RED) is held by ConveyorBelt01
- **THEN** the legend contains an entry naming package 12, RED and ConveyorBelt01

### Requirement: Simulated states on the monitoring page during a run
While a run is active, the schematic on the monitoring page SHALL colour the boxes by the states of the simulated twins instead of the live twins; when no run is active it SHALL show the live states again.

#### Scenario: Run active
- **WHEN** a run is active and the simulated twin of a machine is OVERHEATED while its live twin is IDLE
- **THEN** the box of the machine has the colour of OVERHEATED
