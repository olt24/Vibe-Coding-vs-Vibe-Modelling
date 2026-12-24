# dashboard Specification

## Purpose

Gives an at-a-glance view of the production line: its health, its totals and its machines.

## Requirements

### Requirement: Health score
The dashboard SHALL show the health score as a percentage, or `N/A` when it is unknown (-1), and SHALL visibly distinguish the bands 80 and above, 50 to 79 and below 50 (MON-1, MON-6).

#### Scenario: Bands
- **WHEN** the score is 80, 79, 50 or 49
- **THEN** it is shown as 80 % in the top band, 79 % and 50 % in the middle band and 49 % in the bottom band

#### Scenario: Unknown
- **WHEN** the score is -1
- **THEN** the dashboard shows `N/A`, distinct from the three bands

### Requirement: Totals
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with two decimals.

#### Scenario: One pass of M-1
- **WHEN** one pass of M-1 has been processed from the start (AC-2)
- **THEN** the dashboard shows 41000.00 g, 109.21 kWh and N/A

### Requirement: Machine strip
The dashboard SHALL show the six machines in line order, each with display name and state, SHALL mark RUNNING machines as active, and SHALL open a machine's details when it is selected.

#### Scenario: Active machine
- **WHEN** a machine is RUNNING
- **THEN** its entry is marked as active, and the others are not

#### Scenario: Open details
- **WHEN** an entry is selected
- **THEN** the details of that machine open

### Requirement: Preview in registration order
The dashboard SHALL show the first 3 machines (`PREVIEW_COUNT`) in registration order with their state, and a link to the monitoring overview.

#### Scenario: Delivered configuration
- **WHEN** the backend runs with the delivered configuration (AC-4)
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1

#### Scenario: Link
- **WHEN** the link is followed
- **THEN** the monitoring overview opens

### Requirement: Live dashboard
The dashboard SHALL update by itself when the statistics or a machine change.

#### Scenario: Change
- **WHEN** new statistics or a new machine state arrive
- **THEN** the dashboard shows them without a reload
