# monitoring-dashboard Specification

## Purpose

Defines the home dashboard: how it shows the health of the line and its CO2 and energy totals, the strip and the preview of the monitored machines, and that it stays current by itself.

## Requirements

### Requirement: Health score of the line
The dashboard SHALL show the line's health score as a percentage, or `N/A` while the score is unknown (-1).

#### Scenario: Unknown score
- **WHEN** the health score is -1, as after a start
- **THEN** the dashboard shows `N/A`

#### Scenario: Known score
- **WHEN** the health score is 67
- **THEN** the dashboard shows `67 %`

### Requirement: Health bands
The dashboard SHALL visibly distinguish the bands 80 and above, 50 to 79, and below 50, each with its own colour in light and in dark mode and with a word for the band, so that colour is not the only sign. An unknown score SHALL look like none of the three.

#### Scenario: Band limits
- **WHEN** the score is 100, 80, 79, 50, 49 and 0
- **THEN** it is shown as `Good`, `Good`, `Fair`, `Fair`, `Poor` and `Poor`, each band in its own colour

#### Scenario: Unknown has no band
- **WHEN** the score is -1
- **THEN** no band word is shown and the colour is none of the three band colours

### Requirement: Totals with two decimals
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with exactly two decimals, correctly for every size the totals can reach while DTPS runs.

#### Scenario: One pass of the recording
- **WHEN** one pass of the recorded line has been processed after a start
- **THEN** the dashboard shows `41000.00 g`, `109.21 kWh` and `N/A`

#### Scenario: After a start
- **WHEN** no message has been counted
- **THEN** the dashboard shows `0.00 g` and `0.00 kWh`

#### Scenario: Large totals
- **WHEN** the CO2 total is 123456789012.345 g
- **THEN** the dashboard shows `123456789012.35 g`

### Requirement: Strip of the machines
The dashboard SHALL show a strip of all monitored machines in line order, each with display name and state. It SHALL mark a machine in RUNNING as active, by a visible word and not by colour alone, and no machine in another state.

#### Scenario: Order
- **WHEN** the dashboard is opened
- **THEN** the strip lists SortingLine #1, VacuumGripper #1, ConveyorBelt #1, VacuumGripper #2, MultiProcessingwithOven #1 and HighBay #1, in this order

#### Scenario: Active mark follows the state
- **WHEN** a machine changes to RUNNING, and then to another state
- **THEN** its entry is marked active, and then no longer

### Requirement: A strip entry opens the details
Selecting a machine of the strip SHALL open its details, as on the monitoring overview, in a dialog that the user can close.

#### Scenario: Opening and closing
- **WHEN** the user selects HighBay #1 in the strip and closes the dialog
- **THEN** the dialog shows the details of HighBay #1 and is then closed

### Requirement: Preview in registration order
The dashboard SHALL show a preview of the first 3 machines in registration order, which is the order of the machine configuration, not line order, each with display name and state, and a link to the monitoring overview.

#### Scenario: The delivered configuration
- **WHEN** the dashboard is opened after a fresh start
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1, in this order

#### Scenario: Fewer machines
- **WHEN** fewer than 3 machines are configured
- **THEN** the preview lists all of them

#### Scenario: Link to the overview
- **WHEN** the user follows the link of the preview
- **THEN** the monitoring overview opens without reloading the page

### Requirement: The dashboard stays current
The dashboard, including an open details dialog, SHALL show changes of the totals, the health score and the machines without a reload, within 1 s (real) of the message's arrival.

#### Scenario: Running replay
- **WHEN** the replay runs while the dashboard is open
- **THEN** the totals, the machine states and the active marks change without a reload
