## ADDED Requirements

### Requirement: Packages in the schematic
While a run is active, the line schematic SHALL mark every package that is in the line in the box of the machine holding it, in the package's colour with its ID, and show beside the schematic a legend naming each such package with ID, colour and machine. Both follow the run without a reload.

#### Scenario: A package in the line
- **WHEN** a package of the active run is held by `SortingLine01`
- **THEN** the box of `SortingLine01` shows its marker and the legend names its ID, colour and `SortingLine01`

#### Scenario: Completed package
- **WHEN** a package has been completed
- **THEN** it has neither marker nor legend entry

#### Scenario: No run
- **WHEN** no run is active
- **THEN** the schematic shows no marker and no legend
