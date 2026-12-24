# monitoring-overview Specification

## Purpose
Defines the live data the UI keeps, the monitoring overview with grid and list views, and the reusable machine details dialog with its attribute formatting.

## Requirements

### Requirement: Live data in the UI
The UI SHALL load the machines and the global statistics from the REST API, then follow the WebSocket push without a page reload. After a lost connection it SHALL retry every 2 s and refetch both REST snapshots after each connect. Malformed push messages SHALL be ignored.

#### Scenario: Update by push
- **WHEN** a `machine` message arrives for a known machine
- **THEN** the UI shows the new values and keeps the line order

#### Scenario: Reconnect
- **WHEN** the connection is lost
- **THEN** the UI shows that it is reconnecting, retries after 2 s and reloads the snapshots when connected

### Requirement: Monitoring overview
The route `/monitoring` SHALL show the six machines in line order, switchable between a grid of cards and a list of rows, each with its display name, state and a Font Awesome icon for its type. Selecting a machine SHALL open its details dialog. A connection indicator SHALL show whether the live connection is up.

#### Scenario: Grid and list
- **WHEN** the user switches from grid to list
- **THEN** the same six machines are shown as rows in the same order

### Requirement: Machine details dialog
The machine details dialog SHALL show display name, state, temperature in °C with two decimals, RPM, last maintenance, maintenance due and all attributes of the machine's type, SHALL update live while open, and SHALL be a reusable component. Booleans SHALL read yes or no.

#### Scenario: Live update
- **WHEN** a machine changes while its dialog is open
- **THEN** the dialog shows the new values without being reopened

### Requirement: Attribute formatting
The ConveyorBelt direction SHALL read forward or backward. Each gripper axis SHALL read as one value: up, down or none; right, left or none; out, in or none, the first named winning if both signals are true. Gripper compressor and valve SHALL read yes or no, `rotation` degrees with two decimals, and `height` and `forward` in mm.

#### Scenario: Gripper values
- **WHEN** a gripper has `actVerticalUp` true, `rotation` 296.4715, `height` 54 and `forward` 124
- **THEN** the dialog shows "up", "296.47°", "54 mm" and "124 mm"

#### Scenario: Both signals true
- **WHEN** a gripper has `actArmOut` and `actArmIn` both true
- **THEN** its arm axis reads "out"
