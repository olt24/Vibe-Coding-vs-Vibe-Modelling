# Spec Delta

## Purpose

Shows users the current state of the six machines, their recent activity and all their values, updating by itself.

## ADDED Requirements

### Requirement: Machine cards
The monitoring page SHALL show one card per machine in the process order of SRS Table 1.2, each with the machine name, its `state` and a short summary of its attributes.

#### Scenario: Opening the page
- **WHEN** a user opens the monitoring page
- **THEN** six cards are shown from `SortingLine01` to `HighBay01` in process order

#### Scenario: Gripper summary
- **WHEN** a vacuum gripper has `rotation` 124.7 and `height` 54
- **THEN** its card summary reads these values with their units

### Requirement: Recent activity chart
Each card SHALL show a line chart of the machine's last 60 activity samples, with the value 1 where it was `RUNNING` and 0 otherwise.

#### Scenario: Running machine
- **WHEN** the newest sample of a machine says it was running
- **THEN** the newest point of its chart is 1

#### Scenario: New samples
- **WHEN** new activity samples arrive
- **THEN** the chart moves on to the newest 60 without a reload

### Requirement: Machine details
Clicking a machine card SHALL open a dialog with the machine name, `state`, `timestamp` and every attribute of SRS Table 3.1 for its type under the names of that table, with current values.

#### Scenario: Opening details
- **WHEN** a user clicks the card of `MultiProcessing01`
- **THEN** a dialog lists `gripperPosition`, `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` with their values

#### Scenario: Values change while open
- **WHEN** a value of the shown machine changes
- **THEN** the open dialog shows the new value

#### Scenario: Timestamp in local time
- **WHEN** a browser in the server's time zone shows the details
- **THEN** the shown date and time equal the stored timestamp

### Requirement: Self-updating view
A change of a live twin SHALL appear in every open monitoring page without a reload, within 1 s of the message's arrival in at least 95 % of cases with up to 5 open pages (PER-2).

#### Scenario: Five open pages
- **WHEN** five pages are open and a message changes a machine
- **THEN** all five show the new value within 1 s

### Requirement: Data source label
The monitoring page SHALL name its data source, "Live".

#### Scenario: Looking at the page
- **WHEN** a user opens the monitoring page
- **THEN** the label "Live" is visible
