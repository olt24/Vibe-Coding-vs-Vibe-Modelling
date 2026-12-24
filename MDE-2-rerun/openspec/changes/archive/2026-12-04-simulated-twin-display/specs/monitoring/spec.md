# Spec Delta

## MODIFIED Requirements

### Requirement: Machine cards
The monitoring page SHALL show one card per machine in the process order of SRS Table 1.2, each with the machine name and a `state`. Without an active run the card shows the live twin's `state` and a short summary of its attributes; while a run is active it shows the simulated twin's `state` and the name of its state of SRS Table 4.2.

#### Scenario: Opening the page
- **WHEN** a user opens the monitoring page
- **THEN** six cards are shown from `SortingLine01` to `HighBay01` in process order

#### Scenario: Gripper summary
- **WHEN** no run is active and a vacuum gripper has `rotation` 124.7 and `height` 54
- **THEN** its card summary reads these values with their units

#### Scenario: During a run
- **WHEN** the simulated twin of a machine is `RUNNING` while its live twin is `IDLE`
- **THEN** its card reads `RUNNING` and the name of the simulated state

#### Scenario: Run ends
- **WHEN** the run ends
- **THEN** the cards show the live twins again

### Requirement: Recent activity chart
Each card SHALL show a line chart of the machine's last 60 activity samples, with the value 1 where it was `RUNNING` and 0 otherwise: the live samples without an active run, the simulated samples while a run is active.

#### Scenario: Running machine
- **WHEN** the newest sample of the shown kind says the machine was running
- **THEN** the newest point of its chart is 1

#### Scenario: New samples
- **WHEN** new activity samples arrive
- **THEN** the chart moves on to the newest 60 without a reload

#### Scenario: Run starts
- **WHEN** a run becomes active
- **THEN** the chart shows the samples of the run and no live ones

### Requirement: Machine details
Clicking a machine card SHALL open a dialog with the machine name, `state`, `timestamp` and every attribute of SRS Table 3.1 for its type under the names of that table, with current values of the live twin. While a run is active these SHALL be labelled "live", and the dialog SHALL also show, labelled "simulation", the simulated twin's `state`, state name, overload in percent of `HEAT_THRESHOLD` and `overheatingCounter`.

#### Scenario: Opening details
- **WHEN** a user clicks the card of `MultiProcessing01`
- **THEN** a dialog lists `gripperPosition`, `turntablePosVacuum`, `turntablePosBelt`, `turntablePosSaw`, `sensOven`, `ovenLight` and `compressorOn` with their values

#### Scenario: Values change while open
- **WHEN** a value of the shown machine changes
- **THEN** the open dialog shows the new value

#### Scenario: Timestamp in local time
- **WHEN** a browser in the server's time zone shows the details
- **THEN** the shown date and time equal the stored timestamp

#### Scenario: Details during a run
- **WHEN** a user opens the details of a machine while a run is active
- **THEN** the live attributes appear under "live" and `state`, state name, overload and `overheatingCounter` under "simulation"

### Requirement: Self-updating view
A change of a shown value SHALL appear in every open monitoring page without a reload. A change of a live twin that is shown SHALL appear within 1 s of the message's arrival in at least 95 % of cases with up to 5 open pages (PER-2).

#### Scenario: Five open pages
- **WHEN** five pages are open, no run is active and a message changes a machine
- **THEN** all five show the new value within 1 s

### Requirement: Data source label
The monitoring page SHALL state which twins it shows: "Live" without an active run, "Simulation — run <ID>" while the run with that ID is active.

#### Scenario: Looking at the page
- **WHEN** a user opens the monitoring page while no run is active
- **THEN** the label "Live" is visible

#### Scenario: Run starts and ends
- **WHEN** a run becomes active and later ends
- **THEN** the label reads "Simulation — run <ID>" and then "Live" again, without a reload

### Requirement: Machines coloured by state
Each box of the schematic SHALL show a machine's `state` and be coloured by it: grey for `IDLE`, green for `RUNNING`, red for `OVERHEATED`. The state is that of the live twin without an active run and of the simulated twin while a run is active. The box SHALL follow a change of the state without a reload.

#### Scenario: Machine starts working
- **WHEN** no run is active and the live twin of `HighBay01` changes to `RUNNING`
- **THEN** the box of `HighBay01` turns green and reads `RUNNING`, and no other box changes

#### Scenario: Machine stops working
- **WHEN** a running machine becomes `IDLE`
- **THEN** its box turns grey

#### Scenario: Overheated machine
- **WHEN** a machine shown in the schematic is `OVERHEATED`
- **THEN** its box is red

#### Scenario: During a run
- **WHEN** a run is active and the simulated twin of a machine differs in `state` from its live twin
- **THEN** its box shows the state of the simulated twin
