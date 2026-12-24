# home-dashboard Specification

## Purpose

Defines what the home dashboard of DTPS shows of the global metrics and the machines of the production line.

## Requirements

### Requirement: Health score with bands
The dashboard SHALL show the health score as a percentage, or N/A while it is unknown, and SHALL distinguish visibly the bands 80 and above, 50 to 79 and below 50.

#### Scenario: Unknown score
- **WHEN** the health score is −1
- **THEN** the dashboard shows N/A

#### Scenario: Bands
- **WHEN** the score is 80, 79, 50 or 49
- **THEN** it reads 80 %, 79 %, 50 % and 49 %, and 80 is shown in the high band, 79 and 50 in the middle band and 49 in the low band

### Requirement: CO2 and energy totals
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with two decimals.

#### Scenario: After one pass of the recording
- **WHEN** one pass of M-1 has been replayed to a fresh backend
- **THEN** the dashboard shows 41000.00 g, 109.21 kWh and N/A

### Requirement: Machine strip
The dashboard SHALL show the six machines in line order with display name and state, SHALL mark the machines in state RUNNING as active and SHALL open a machine's details when it is selected.

#### Scenario: Running machine
- **WHEN** a machine is RUNNING
- **THEN** its entry is marked as active, and no entry of a machine in another state is

#### Scenario: Selecting a machine
- **WHEN** the user selects a machine of the strip
- **THEN** its details are shown, with temperature and RPM in their ranges

### Requirement: Preview in registration order
The dashboard SHALL show the first three machines in the order of registration, not in line order, with their state, and SHALL link to the monitoring overview.

#### Scenario: Shipped configuration
- **WHEN** the backend has just started with the shipped configuration
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1

#### Scenario: Link
- **WHEN** the user follows the preview's link
- **THEN** the monitoring overview is shown without reload

### Requirement: Dashboard follows changes
All values of the dashboard SHALL update without reload when they change in the backend.

#### Scenario: Live values
- **WHEN** totals or states change while the dashboard is open
- **THEN** it shows the new values without reload
