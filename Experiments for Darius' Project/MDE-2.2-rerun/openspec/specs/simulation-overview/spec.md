# simulation-overview Specification

## Purpose

Defines how the user configures and starts simulation runs on the simulation overview and how the runs are listed, filtered and sorted there.

## Requirements

### Requirement: Form for a new run
The simulation overview SHALL offer every parameter of Table 3.3 and start with these values: name `Simulation n` with n the number of runs plus 1, speed 1 chosen from 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000 and 10000, mode partial with no machine selected, machines chosen by slot key, error chance 0, non-recoverable share 0, retries 2, recovery 10 s, 1 red and 1 blue workpiece, COLOR_SORTED, seed 0 and verbose log off.

#### Scenario: Opening the view
- **WHEN** the user opens the simulation overview while two runs exist
- **THEN** the form shows the defaults with the name `Simulation 3`

#### Scenario: Choosing machines
- **WHEN** the mode is partial
- **THEN** the six slot keys can be selected, and in full mode they are not asked for

### Requirement: Refused configurations are explained
Before creating a run the view SHALL refuse a blank name, no workpiece, an error chance above 100 % and a partial run without machines, and any other value outside the ranges of Table 3.3, each with a message naming the problem, and create nothing.

#### Scenario: Four refusals
- **WHEN** the user starts with a blank name, with no workpiece, with an error chance of 101 or with a partial run without machines
- **THEN** a message names that problem and the number of runs stays the same

#### Scenario: Value outside its range
- **WHEN** a number field holds a negative or non-whole value, or the seed exceeds 2^31 - 1
- **THEN** a message names the field and no run is created

### Requirement: Starting from the form
Starting a valid configuration SHALL start a run with exactly the chosen parameters, and the form SHALL then propose the next default name.

#### Scenario: Full run
- **WHEN** the user starts a full run of 1 red and 1 blue workpiece at speed 100
- **THEN** it appears in the list as running and becomes finished with 6 machines and 144 Wh without reload

#### Scenario: Partial run
- **WHEN** the user starts a partial run of sortingLine and highBay with 2 red and 3 blue workpieces at speed 10
- **THEN** after about 6 s it is finished with 2 machines and 120 Wh

### Requirement: List of runs
The overview SHALL list all runs, each with its `simulationId`, status (running, finished or failed), name, duration in s, number of machines, total consumption in Wh and mode (full or partial), updating without reload.

#### Scenario: A run progresses
- **WHEN** a listed run is running
- **THEN** its duration and consumption change in place and a new run appears in the list by itself

### Requirement: Filtering and sorting
The list SHALL be filterable by status and sortable by start time, status or name, ascending or descending, newest first by default. Sorted by status, ascending order is running, finished, failed. Runs equal in the sorted value SHALL be listed newest first.

#### Scenario: Filter
- **WHEN** the user filters by finished
- **THEN** only finished runs are listed, and a run that finishes while the filter is set joins them

#### Scenario: Sort by status
- **WHEN** the user sorts by status descending
- **THEN** failed runs come first, then finished, then running, newest first within each
