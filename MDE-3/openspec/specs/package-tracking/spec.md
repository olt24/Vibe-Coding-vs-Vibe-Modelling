# package-tracking Specification

## Purpose
Lets users follow the packages of an active simulation run: as a bounded set of package objects, as a list on a tracking page, and as markers and a legend in the line schematic.

## Requirements

### Requirement: Package objects of a run
While a run is active the system SHALL keep a synchronised object for each package of the run that is among the most recent ones, with its ID, colour, the machine holding it, its progress in percent and whether it is completed, and SHALL bring them up to date about every 250 ms of real time.

#### Scenario: New package
- **WHEN** a package is created in an active run
- **THEN** within about 250 ms an object with its ID and colour exists, held by SortingLine01 with progress 0

### Requirement: At most 100 packages
At most 100 package objects SHALL exist, always those with the highest IDs; older ones SHALL be removed.

#### Scenario: Many packages
- **WHEN** a run has generated 150 packages
- **THEN** exactly 100 package objects exist and their IDs are the 100 highest

### Requirement: Package progress and position
The progress of a package SHALL be the number of its completed transfers divided by 6, in percent and rounded; a completed package SHALL show 100 % and the machine HighBay01, any other package the machine that holds it.

#### Scenario: After two transfers
- **WHEN** a package has been transferred twice and is not completed
- **THEN** its progress is 33 % and its machine is the one holding it

#### Scenario: Completed
- **WHEN** a package is completed
- **THEN** it shows 100 %, completed and HighBay01

### Requirement: Clean start
All package objects SHALL be removed when a run starts and when the backend starts, so that a run never shows packages of an earlier run.

#### Scenario: New run
- **WHEN** a run starts while package objects of an earlier run exist
- **THEN** none of the earlier objects remains

### Requirement: Package tracking page
The application SHALL have a page "Package tracking", reachable from the navigation, that while a run is active lists the last 100 packages with ID, colour, current machine and progress, and shows the packages per colour, the average lead time and the real throughput of the run; while no run is active it SHALL show the hint "No run active" instead.

#### Scenario: Active run
- **WHEN** a run is active and a package exists
- **THEN** the page shows a row with its ID, colour, machine and progress, and the run's statistics

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the page shows "No run active" and no package rows

### Requirement: Packages in the schematic
While a run is active the line schematic SHALL show a marker for each package that is in the line, inside the box of the machine that holds it and in the package's colour, and a legend beside the schematic that names each such package by ID and colour and the machine holding it. Completed packages are not shown in the line.

#### Scenario: Marker and legend
- **WHEN** package 12 (red) is held by VacuumGripper02
- **THEN** the box of VacuumGripper02 shows a red marker for package 12 and the legend has an entry for package 12, red, VacuumGripper02

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the schematic shows no markers and no legend entries
