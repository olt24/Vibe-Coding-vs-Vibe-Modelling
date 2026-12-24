# dashboard Specification

## Purpose
Defines the dashboard view: health score with its bands, the CO2 and energy totals, the strip of the six machines and the registration-order preview.

## Requirements

### Requirement: Health score display
The dashboard SHALL show the health score as a percentage, or N/A when it is unknown (-1), and SHALL visibly distinguish the bands 80 and above, 50 to 79, and below 50.

#### Scenario: Bands
- **WHEN** the health score is 85, 79, 49 or -1
- **THEN** the dashboard shows "85%" in the good band, "79%" in the middle band, "49%" in the low band and "N/A" without a band

### Requirement: Totals display
The dashboard SHALL show the CO2 total in g and the energy total in kWh, each with two decimals, and SHALL follow them live.

#### Scenario: After one replay pass
- **WHEN** the totals are 41000.0 g and 109.21 kWh
- **THEN** the dashboard shows "41000.00 g" and "109.21 kWh"

### Requirement: Machine strip
The dashboard SHALL show a strip of the six machines in line order, each with display name and state, SHALL mark RUNNING machines as active, and SHALL open the machine's details when one is selected.

#### Scenario: Active machine
- **WHEN** a machine's state becomes RUNNING
- **THEN** its strip entry is marked active at once, and unmarked when it leaves RUNNING

### Requirement: Registration-order preview
The dashboard SHALL show a preview of the first 3 machines in registration order (not line order) with their state, and a link to the monitoring overview.

#### Scenario: Preview order
- **WHEN** the dashboard is shown with the delivered configuration
- **THEN** the preview lists ConveyorBelt #1, HighBay #1 and MultiProcessingwithOven #1 in that order
