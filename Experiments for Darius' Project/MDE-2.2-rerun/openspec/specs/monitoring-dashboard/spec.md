# monitoring-dashboard Specification

## Purpose

Defines the home dashboard: the health and environmental metrics of the production site and a quick view of its machines.

## Requirements

### Requirement: Health score
The dashboard SHALL show the health score as a percentage, or N/A when it is unknown, and SHALL visibly distinguish scores of 80 and above, 50 to 79 and below 50.

#### Scenario: Unknown
- **WHEN** the health score is −1
- **THEN** the dashboard shows N/A in none of the three bands

#### Scenario: Bands
- **WHEN** the score is 100, 80, 79, 50, 49 or 0
- **THEN** it reads as that percentage and appears in the upper band for 100 and 80, the middle band for 79 and 50 and the lower band for 49 and 0

### Requirement: Environmental totals
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with two decimals, also for large totals.

#### Scenario: After one pass of M-1
- **WHEN** one replay pass has been processed after backend start
- **THEN** the dashboard shows 41000.00 g, 109.21 kWh and a health score of N/A

#### Scenario: Long operation
- **WHEN** the CO2 total reaches 123456789.125 g
- **THEN** it reads 123456789.13 g

### Requirement: Machine strip
The dashboard SHALL show the six machines in line order, each with display name and state, SHALL mark RUNNING machines as active and SHALL open a machine's details when it is selected.

#### Scenario: Running machine
- **WHEN** a machine's state becomes RUNNING and later leaves it
- **THEN** it is marked active only while RUNNING, and an open details dialog of it stays open

#### Scenario: Selecting a machine
- **WHEN** the user selects a machine in the strip
- **THEN** its details are shown in a dialog

### Requirement: Machine preview
The dashboard SHALL preview the first 3 machines in registration order with their state and SHALL link to the monitoring overview.

#### Scenario: Shipped configuration
- **WHEN** the dashboard is opened after backend start
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1

#### Scenario: Link
- **WHEN** the user follows the preview's link
- **THEN** the monitoring overview opens

### Requirement: Live values
Everything on the dashboard SHALL update by itself, without reload.

#### Scenario: Replay running
- **WHEN** messages are processed while the dashboard is open
- **THEN** totals, health score and machine states change on the open page
