# Spec Delta

## ADDED Requirements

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
