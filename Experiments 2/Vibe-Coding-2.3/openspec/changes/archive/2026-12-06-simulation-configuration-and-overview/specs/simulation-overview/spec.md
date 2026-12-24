# simulation-overview Specification

## Purpose
Defines the list of simulation runs in the simulation overview: its columns, filtering, sorting and live updates.

## ADDED Requirements

### Requirement: Run list
The simulation overview SHALL list every run, also those started earlier, with its simulationId, status (running, finished or failed), name, duration in seconds, number of machines (`countMachines`), total consumption in Wh and mode (full or partial).

#### Scenario: Acceptance run
- **WHEN** the full run with defaults has finished with 144 Wh
- **THEN** its row shows status finished, 6 machines, 144 Wh and mode full

#### Scenario: Earlier runs
- **WHEN** the view is opened and runs already exist
- **THEN** all of them are listed

### Requirement: Status filter
The list SHALL be filterable by status: all, running, finished or failed.

#### Scenario: Only failed
- **WHEN** the user filters by failed
- **THEN** only failed runs are listed

### Requirement: Sorting
The list SHALL be sortable by start time, status (running, then finished, then failed) or name (ignoring case), ascending or descending. The default SHALL be start time, newest first.

#### Scenario: Default order
- **WHEN** the view is opened
- **THEN** the run started last is first

#### Scenario: Name ignoring case
- **WHEN** runs named "beta", "Alpha" and "gamma" exist and the user sorts by name ascending
- **THEN** the order is Alpha, beta, gamma

#### Scenario: Status order
- **WHEN** the user sorts by status ascending
- **THEN** running runs come before finished ones and these before failed ones

### Requirement: Live list
The list SHALL update without reloading the page: a started run appears at once, and status, duration, machines and consumption follow the pushed run messages. After the connection to the backend was lost and restored the list SHALL be loaded again.

#### Scenario: Run finishes
- **WHEN** a listed run changes from running to finished at the backend
- **THEN** its row shows finished and its final values without a page reload
