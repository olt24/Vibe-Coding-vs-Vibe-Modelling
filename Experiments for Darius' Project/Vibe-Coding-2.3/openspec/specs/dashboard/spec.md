# dashboard Specification

## Purpose
Defines the home dashboard: the line's health score, CO2 and energy totals, a strip of the six machines and a short machine preview, all live.

## Requirements

### Requirement: Health score display
The dashboard SHALL show the health score as a percentage, or "N/A" when it is unknown (-1), and SHALL visibly distinguish the bands 80 and above, 50 to 79, and below 50.

#### Scenario: Known score
- **WHEN** the health score is 63
- **THEN** the dashboard shows "63 %" in the band for 50 to 79

#### Scenario: Band boundaries
- **WHEN** the health score is 80, 79, 50 or 49
- **THEN** it is in the bands 80 and above, 50 to 79, 50 to 79 and below 50 respectively

#### Scenario: Unknown score
- **WHEN** the health score is -1
- **THEN** the dashboard shows "N/A" and no percentage band

### Requirement: Totals display
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with two decimals, and SHALL update them when they change.

#### Scenario: After a recorded pass
- **WHEN** the totals are 41000 g and 109.21 kWh
- **THEN** the dashboard shows "41000.00 g" and "109.21 kWh"

#### Scenario: Before data arrives
- **WHEN** no statistics have been received yet
- **THEN** the dashboard shows "0.00 g" and "0.00 kWh"

### Requirement: Machine strip
The dashboard SHALL show a strip of the six machines in line order, each with display name and state, SHALL mark machines in state RUNNING as active, and SHALL open the machine's details when an entry is selected.

#### Scenario: Six entries
- **WHEN** the dashboard is open
- **THEN** the strip shows SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1 in that order

#### Scenario: Running machine
- **WHEN** a machine's state is RUNNING
- **THEN** its entry is marked active, and entries in other states are not

#### Scenario: Open details
- **WHEN** the user selects a strip entry
- **THEN** the details dialog of that machine opens

### Requirement: Machine preview
The dashboard SHALL show a preview of the first 3 machines in registration order, not line order, each with its state, and a link to the monitoring overview.

#### Scenario: Registration order
- **WHEN** the dashboard is open with the delivered configuration
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1 with their states

#### Scenario: Link
- **WHEN** the user follows the preview's link
- **THEN** the monitoring overview opens

### Requirement: Live dashboard
The dashboard SHALL update by itself, without reloading, when machine states or statistics change.

#### Scenario: Stats push
- **WHEN** the backend pushes new statistics
- **THEN** the health score and totals change on screen
