# simulation-run-list Specification

## Purpose
Defines the live list of simulation runs in the simulation overview: its columns, the status filter, the sorting and the live updates from REST and the WebSocket.

## Requirements

### Requirement: Run list
The simulation overview SHALL list every run with its `simulationId`, status (running, finished or failed), name, duration in seconds, number of machines (`countMachines`), total consumption in Wh and mode (full or partial).

#### Scenario: Columns
- **WHEN** a finished full run with 144 Wh and 6 machines exists
- **THEN** its row shows the id, "finished", the name, the duration, 6, 144 and "full"

### Requirement: Filter and sort
The list SHALL filter by status (all, running, finished, failed) and sort by start time, status (running before finished before failed) or name (case-insensitive), ascending or descending. The default is start time, newest first.

#### Scenario: Default order
- **WHEN** three runs started one after another are shown
- **THEN** the newest is first

#### Scenario: Name sorting
- **WHEN** sorted by name ascending with the names "b", "A" and "c"
- **THEN** the order is "A", "b", "c"

#### Scenario: Filter
- **WHEN** the filter is "failed"
- **THEN** only failed runs are listed

### Requirement: Live list
The list SHALL load the runs from the REST interface and update from the `simulation` WebSocket messages without a page reload, adding new runs and refreshing known ones, and SHALL reload after every reconnect.

#### Scenario: A run finishes
- **WHEN** a `simulation` message reports a listed run as FINISHED with 144 Wh
- **THEN** its row shows "finished" and 144 without reloading the page
