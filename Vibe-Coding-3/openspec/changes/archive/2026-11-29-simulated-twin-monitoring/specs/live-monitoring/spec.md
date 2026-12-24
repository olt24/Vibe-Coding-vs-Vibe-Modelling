# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
